#!/usr/bin/env node
// Playwright 由调用环境提供；此脚本不会自行安装依赖。
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

function parseArgs(argv) {
  if (!argv.length || argv[0] === '--help') return null;
  const options = { input: argv[0], widths: [320, 375, 390], height: 812, out: path.resolve('mobile-check') };
  const keys = { '--out': 'out', '--widths': 'widths', '--height': 'height', '--channel': 'channel', '--bottom-nav': 'bottomNav', '--last-content': 'lastContent', '--dialog-trigger': 'dialogTrigger', '--dialog': 'dialog' };
  for (let i = 1; i < argv.length; i += 2) {
    const key = keys[argv[i]], value = argv[i + 1];
    if (!key || !value || value.startsWith('--')) throw Error(`参数缺失或未知：${argv[i]}`);
    options[key] = value;
  }
  if (typeof options.widths === 'string') options.widths = options.widths.split(',').map(Number);
  if (options.widths.some(w => !Number.isInteger(w) || w < 200)) throw Error('--widths 需要至少 200 的整数');
  options.widths = [...new Set(options.widths)];
  options.height = Number(options.height);
  if (!Number.isInteger(options.height) || options.height < 200) throw Error('--height 需要至少 200 的整数');
  for (const [a, b] of [['bottomNav', 'lastContent'], ['dialogTrigger', 'dialog']]) {
    if (Boolean(options[a]) !== Boolean(options[b])) throw Error(`${a} 与 ${b} 必须成对提供`);
  }
  options.out = path.resolve(options.out);
  return options;
}

async function settled(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function inspectLayout(page) {
  return page.evaluate(() => {
    const visible = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0; };
    const describe = e => ({ tag: e.tagName.toLowerCase(), id: e.id || undefined, text: (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 100) });
    const all = [...document.querySelectorAll('body *')].filter(visible);
    const text = all.filter(e => [...e.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()));
    const clipped = text.filter(e => {
      const s = getComputedStyle(e);
      return (['hidden', 'clip'].includes(s.overflowX) && e.scrollWidth > e.clientWidth + 1) ||
        (['hidden', 'clip'].includes(s.overflowY) && e.scrollHeight > e.clientHeight + 1);
    });
    return {
      viewportWidth: innerWidth, documentWidth: document.documentElement.scrollWidth,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
      smallText: text.filter(e => parseFloat(getComputedStyle(e).fontSize) < 12).map(e => ({ ...describe(e), size: parseFloat(getComputedStyle(e).fontSize) })),
      smallTargets: all.filter(e => e.matches('button,a[href],input:not([type=hidden]),select,textarea,[role=button]')).filter(e => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map(e => { const r = e.getBoundingClientRect(); return { ...describe(e), width: r.width, height: r.height, inlineLink: e.tagName === 'A' && getComputedStyle(e).display === 'inline' }; }),
      clippedTextCandidates: clipped.map(describe)
    };
  });
}

async function inspectBottom(page, options) {
  if (!options.bottomNav) return { status: 'not-requested' };
  return page.evaluate(({ navSelector, contentSelector }) => {
    const navs = document.querySelectorAll(navSelector), contents = document.querySelectorAll(contentSelector);
    if (navs.length !== 1 || contents.length !== 1) return { status: 'fail', reason: '选择器必须各匹配一个元素', navMatches: navs.length, contentMatches: contents.length };
    const nav = navs[0], content = contents[0], n = nav.getBoundingClientRect(), c = content.getBoundingClientRect();
    const navVisible = n.width > 0 && n.height > 0 && getComputedStyle(nav).visibility !== 'hidden';
    const contentVisible = c.width > 0 && c.height > 0 && getComputedStyle(content).visibility !== 'hidden';
    const bottomAligned = navVisible && ['fixed', 'sticky'].includes(getComputedStyle(nav).position) && Math.abs(n.bottom - innerHeight) <= 2;
    const withinViewport = n.left >= -1 && n.right <= innerWidth + 1 && n.top >= 0;
    const clearance = n.top - c.bottom;
    const clear = contentVisible && c.bottom <= innerHeight && clearance >= 16;
    return { status: bottomAligned && withinViewport && clear ? 'pass' : 'fail', bottomAligned, withinViewport, contentVisible, clearance, requiredClearance: 16, navHeight: n.height, contentBottom: c.bottom, navTop: n.top };
  }, { navSelector: options.bottomNav, contentSelector: options.lastContent });
}

async function inspectDialog(page, options, evidencePrefix) {
  if (!options.dialog) return { status: 'not-requested' };
  const trigger = page.locator(options.dialogTrigger), dialog = page.locator(options.dialog);
  if (await trigger.count() !== 1 || await dialog.count() !== 1) return { status: 'fail', reason: '弹窗与触发器必须各匹配一个元素' };
  await trigger.scrollIntoViewIfNeeded();
  if (!await trigger.isVisible() || !await trigger.isEnabled()) return { status: 'fail', reason: '弹窗触发器不可操作' };
  await trigger.click({ timeout: 5000 });
  try { await dialog.waitFor({ state: 'visible', timeout: 3000 }); }
  catch { return { status: 'fail', reason: '点击触发器后弹窗未显示' }; }
  const bounds = await dialog.evaluate(e => {
    const r = e.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, fits: r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 };
  });
  if (evidencePrefix) await page.screenshot({ path: `${evidencePrefix}-dialog-open.png` });
  const controls = dialog.locator('button,a[href],input:not([type=hidden]),select,textarea,[role=button]');
  const unreachable = [];
  for (let i = 0; i < await controls.count(); i++) {
    const control = controls.nth(i);
    if (!await control.isVisible() || !await control.isEnabled()) continue;
    try { await control.scrollIntoViewIfNeeded({ timeout: 3000 }); }
    catch { unreachable.push({ index: i, reason: '无法滚动到控件' }); continue; }
    const result = await control.evaluate(e => {
      const r = e.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
      const hit = document.elementFromPoint(x, y);
      return { text: (e.innerText || e.getAttribute('aria-label') || '').slice(0, 80), inViewport: r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1, hit: Boolean(hit && (e === hit || e.contains(hit))) };
    });
    if (!result.inViewport || !result.hit) unreachable.push({ index: i, ...result });
  }
  if (evidencePrefix) await page.screenshot({ path: `${evidencePrefix}-dialog-scrolled.png` });
  await page.keyboard.press('Escape');
  try { await dialog.waitFor({ state: 'hidden', timeout: 1500 }); } catch { /* 在结果中报告，保留现场截图。 */ }
  const escapeClosed = !await dialog.isVisible();
  const focusReturned = escapeClosed && await trigger.evaluate(e => document.activeElement === e);
  return { status: bounds.fits && !unreachable.length && escapeClosed && focusReturned ? 'pass' : 'fail', bounds, unreachable, escapeClosed, focusReturned };
}

function hasFailure(c) {
  return c.horizontalOverflow || c.errors.length > 0 || c.bottomNavigation.status === 'fail' || c.dialog.status === 'fail';
}

async function inspectPage(browser, options, width, scale) {
  const page = await browser.newPage({ viewport: { width, height: options.height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    const url = /^https?:\/\//.test(options.input) ? options.input : pathToFileURL(path.resolve(options.input)).href;
    await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(async () => { await document.fonts.ready; document.documentElement.style.setProperty('scroll-behavior', 'auto', 'important'); document.body.style.setProperty('scroll-behavior', 'auto', 'important'); });
    const textScaleEvidence = await page.evaluate(scale => {
      // 先快照全部字号，再修改，避免继承导致逐层放大。
      const nodes = [...document.querySelectorAll('body *')];
      const sizes = nodes.map(e => parseFloat(getComputedStyle(e).fontSize));
      const sampleIndex = nodes.findIndex(e => e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height > 0 && [...e.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()));
      if (scale !== 1) nodes.forEach((e, i) => e.style.setProperty('font-size', `${sizes[i] * scale}px`, 'important'));
      return sampleIndex < 0 ? null : { before: sizes[sampleIndex], after: parseFloat(getComputedStyle(nodes[sampleIndex]).fontSize) };
    }, scale);
    await settled(page);
    const measurements = await inspectLayout(page);
    const name = `${width}-${scale === 1 ? 'normal' : 'text130'}`;
    await page.screenshot({ path: path.join(options.out, `${name}-top.png`) });
    await page.screenshot({ path: path.join(options.out, `${name}-full.png`), fullPage: true });
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await settled(page);
    const bottomNavigation = await inspectBottom(page, options);
    await page.screenshot({ path: path.join(options.out, `${name}-bottom.png`) });
    const dialog = await inspectDialog(page, options, path.join(options.out, name));
    if (options.dialog) await page.screenshot({ path: path.join(options.out, `${name}-dialog-result.png`) });
    // 打开弹窗可能改变页面宽度，因此保留交互后的溢出检测。
    const after = await inspectLayout(page);
    return { width, height: options.height, textScale: scale, textScaleEvidence, errors, ...measurements, horizontalOverflow: measurements.horizontalOverflow || after.horizontalOverflow, bottomNavigation, dialog, screenshotPrefix: name };
  } finally { await page.close(); }
}

async function run(options, chromium) {
  await fs.mkdir(options.out, { recursive: true });
  const browser = await chromium.launch({ headless: true, channel: options.channel });
  const report = { schemaVersion: 2, target: options.input, generatedAt: new Date().toISOString(), scope: { layout: true, bottomNavigation: Boolean(options.bottomNav), dialog: Boolean(options.dialog), business: false, visualQuality: false }, configurations: [], limits: ['启发式检查不构成审美或无障碍认证。', '只执行显式指定的弹窗流程；不验证业务接口、保存或所有交互。', '小字、触控与截断候选需要结合内容检查；未请求的检查不记为通过。'] };
  try {
    for (const width of options.widths) {
      for (const scale of (width === Math.min(...options.widths) ? [1, 1.3] : [1])) report.configurations.push(await inspectPage(browser, options, width, scale));
    }
    report.status = report.configurations.some(hasFailure) ? 'fail' : 'pass';
    await fs.writeFile(path.join(options.out, 'report.json'), JSON.stringify(report, null, 2));
    return report;
  } finally { await browser.close(); }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (!options) {
    console.log('用法: node scripts/check-mobile.cjs <file.html|http(s) URL> [--out 目录] [--widths 320,375,390] [--height 812] [--channel chrome] [--bottom-nav 选择器 --last-content 选择器] [--dialog-trigger 选择器 --dialog 选择器]');
    return;
  }
  const { chromium } = require('playwright');
  const report = await run(options, chromium);
  console.log(JSON.stringify(report.configurations.map(c => ({ width: c.width, scale: c.textScale, overflow: c.horizontalOverflow, bottomNavigation: c.bottomNavigation.status, dialog: c.dialog.status, smallText: c.smallText.length, smallTargets: c.smallTargets.length, runtimeErrors: c.errors.length })), null, 2));
  if (report.status === 'fail') process.exitCode = 1;
}
module.exports = { parseArgs, inspectLayout, inspectBottom, inspectDialog, inspectPage, run, hasFailure };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 2; });
