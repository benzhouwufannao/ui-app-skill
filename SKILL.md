---
name: ui-app-skill
description: 设计、优化和评审手机 App 或移动 Web（mobile app UI, iOS, Android, mobile web, Figma, mobile report, UI review），支持参考图转译、桌面报表移动适配，以及 Figma、HTML、原生工程交付。侧重内容范围、移动端结构和可验证交付；纯桌面 BI、SaaS 后台、指标文档及普通营销网站/平面海报使用对应工作流。
---

# UI App Design

Focus on mobile information hierarchy, readable real content, and usable task flows. Create a mobile experience that people can inspect, continue editing, and operate when an interactive artifact is requested. Preserve the user's product, platform, accepted choices, and requested scope. Public references and other skills inform decisions; they do not replace the brief or require a paid service.

## Hard Rules

1. **Deliver the requested medium**: never silently substitute a flat image for an editable/interactive page, or HTML for a native app or editable Figma file.
2. **Validate one representative screen first**: before expanding multi-screen work, render and verify the primary screen at its target viewport.
3. **Assign reference roles before borrowing**: distinguish business/content source, required reproduction, selective evidence, and quality benchmark; never copy a benchmark blindly.
4. **Preserve accepted scope and identity**: for local revisions, change only the affected region and shared dependencies; do not rebuild accepted screens or invent unrequested features.
5. **Keep project values out of global templates**: derive colors, type scales, layout order, and components from the current product and content relationships, not a default AI skin.
6. **Report honest evidence levels**: strictly separate exercised behavior, visual inspection, and unverified gaps; never claim a check passed without running it.

## Route the request and deliverable

Inspect supplied screens, files, and project conventions. Choose the action first, then use the delivery table for the requested output. The numbered sections support the selected route.

| Action | Working path |
|---|---|
| New app or substantial redesign | Core journey → resolve open design decisions → render and validate a representative screen in §4 → apply the validated system to the remaining screens |
| Local revision or polish | Find the affected element and shared dependencies → make the smallest coherent change in the existing artifact → compare the affected region at the same viewport and verify affected behavior. Preserve accepted content, visual identity, business relationships, and interactions outside the change. Start here even when design documentation is absent. |
| New mobile report or desktop report adaptation | Read [mobile-reports.md](references/mobile-reports.md) → identify visible metrics, calculation grain, and comparison relationships → choose the first-view decision and any drill-down → validate the representative screen in §4 and verify the displayed data independently |
| Reference translation | Inspect supplied images → extract visual rules → original composition → compare |
| Review only | Evidence → prioritized findings and corrections; do not implement a rebuild |
| Prototype-to-code handoff | Inspect prototype source and behavior → map to existing components/state/data → implement and verify the requested scope |
| Portfolio | Improve product logic and screen selection before presentation; do not invent research or outcomes |

| Requested output | Delivery route |
|---|---|
| Editable design document | Use the specified editor or existing document. Otherwise prefer available Figma tools, then another available editable editor |
| Interactive preview in this conversation | Use the host's inline visualization capability (e.g., `generative_ui` when available) and its output contract. Do not substitute a Figma link or standalone site |
| Standalone web prototype | Runnable HTML or the requested web stack, with reachable screens and local interactions |
| Native or project implementation | Integrate with the existing framework and component system. A new runnable project is appropriate when requested |
| Exploration or review | Supply the requested directions, screen map, annotations, or findings; a full app is unnecessary |

Choose the medium by what the user needs to inspect. An existing project or design document establishes the destination. For an unspecified “optimize this page / show me a better version”, deliver an editable screen or an operable preview appropriate to the available environment; preserve any already accepted delivery format. Prefer Figma for editable design documents and HTML/the existing stack for runnable previews. Use a full-screen raster mockup when the user requests an image, visual exploration, or accepts that format; keep labels and controls editable for structured design/handoff work. Generating a picture is not completion of an editable or interactive page request.

A clear output choice needs no reconfirmation. If an output is not specified, infer it from the task and existing artifacts; use the Figma preference for editable design work, not as a reason to override code or inline requests. If a required capability is unavailable, complete independent work, explain the specific limit, and distinguish any fallback from the requested output. Do not silently call HTML a native app or an editable Figma file.

Start with the deliverable the user can review. A request to “先生成 HTML 看看” goes directly to that preview; editor discovery and design-system research are not substitute deliverables. Resolve only dependencies that affect the next useful result. After an uncertain external write, inspect the destination before resubmitting; continue independent work while a tool is unavailable.

Read only the references for the chosen route:

- Editable document (Figma / Penpot / etc.): [design-editor-delivery.md](references/design-editor-delivery.md).
- Standalone mobile HTML: [mobile-html-layout.md](references/mobile-html-layout.md). Inline previews use the host's embedding/layout rules instead; preserve the mobile usability checks that fit that surface.
- Native behavior (iOS / Android): [native-platforms.md](references/native-platforms.md).
- Engineering output or requested developer handoff: [implementation-handoff.md](references/implementation-handoff.md).

## Coordination with other skills and tools

- **Brand / project asset packs (Style Lock)**: if the workspace or user context provides a `DESIGN.md`, `tokens.json`, or `taste-bank` / lessons file for the target product or brand, read it before making visual decisions and treat its palette, typography, geometry, and prohibitions as the authoritative Style Lock.
- **`ui-ux-pro-max`** (when installed): use it first for unresolved design-system decisions (styles, palettes, font pairings, chart types); `ui-app-skill` owns mobile content structure, task flows, delivery, and verification. Keep existing brand/accepted designs intact; for local edits query only the affected gap. Run its search script from its actual install directory, generate a full design system only when a new project lacks direction, and verify product/medium fit before adopting results.
- **Sibling design skills** (when installed): hand off desktop-only SaaS/admin dashboards to `interface-design`, static posters/artwork to `canvas-design`, and layer `web-design-guidelines` when a web UI/accessibility code audit is requested alongside mobile work.
- **Tool & optional skills**: before calling Figma MCP tools, load the matching prerequisite skill (e.g., `figma-use`, `figma-generate-design`, `figma-design-to-code`, `figma-swiftui`). Use optional visual/asset skills (such as `visual-reference-craft` or an Eagle skill) only if installed in the current environment; if absent, proceed with independent work without blocking and note any material gap.
- **Unresolved layout/type/chart choices**: read [layout-decisions.md](references/layout-decisions.md). Design suggestions never override the user's delivery medium, data relationships, or requested scope.

## 1. Model the core journey

Identify the user, primary task, success moment, essential content, and platform. Map only the necessary screens, including entry, main action, result, and back/cancel behavior. Use realistic Chinese/mixed-language text and domain data. For image-led products, identify product positioning and what the imagery must communicate.

Resolve ordinary gaps with conservative, reversible defaults and record material assumptions with the artifact. Ask only when missing information would materially change the result and cannot be inferred; continue independent work. A design contract is a working decision record, not an approval gate.

Read [interaction-model.md](references/interaction-model.md) when screens share data, filters affect other views, forms save, or operations run asynchronously. Define state ownership and visible effects before implementing handlers. Include loading, empty, error, permission, offline, or destructive states only where relevant. Keep demo operations distinguishable from live integrations.

## Separate reusable method from project design

Keep task-independent decision rules in this skill; keep brand palettes, exact type scales, component geometry, page order, and accepted compositions in the current project's design system or notes. Derive project values from audience, content, platform, brand, and existing constraints. A successful case supplies evidence with a transfer boundary, not a default skin for future products.

Before using supplied references, assign their role: business/content source, required visual reproduction, selectively adopted design evidence, or quality/comparison benchmark. Infer the role from the user's request and record it briefly; ask only if ambiguity materially changes the result. For independent design or comparison requests, derive the composition from the task and project system; use benchmark screens to evaluate outcomes rather than prescribe their section order or component arrangement. If already inspected, disclose that fact instead of claiming a blind comparison. Existing project conventions remain valid; originality does not require arbitrary novelty.

## 2. Inspect references that resolve the design decision

Read [reference-research.md](references/reference-research.md). Inspect the supplied screen or current implementation first; it may already provide sufficient visual evidence for a local change. For missing decisions, use relevant Eagle assets when available, then external mobile references. Select by user task, content density, and state rather than by visual category alone. Inspect the actual screen, not just names or search summaries.

Keep a compact record of what each selected source contributes and its limits. Connect visible evidence to the affected design region and a comparison criterion. A strong supplied reference need not be supplemented to meet a quota. When none is accessible, proceed from the brief and established conventions, label the first direction as an assumption, and inspect the result; ask only if the missing source determines an essential fact that cannot be inferred. Never describe this fallback as reference-validated.

## Check implementation feasibility

Assess proposed components, layout, formatting, and interactions against the user's actual target platform. Prefer supported components where appropriate; distinguish native support, custom dependencies, workarounds, and uncertain capabilities. Verify version-sensitive claims in the platform's official documentation. Keep implementation mappings in project notes. Prototype rendering alone does not verify another platform's behavior, and a project-specific platform choice does not become a default for future tasks.

For a constrained editor or reporting platform, use [implementation-handoff.md § Platform capability contract](references/implementation-handoff.md#platform-capability-contract) before promising feasibility. A desktop-only BI task belongs to that platform's workflow; this skill supplies transferable reference and data principles without turning it into a mobile App task.

## 3. Make concrete visual decisions

For new designs or substantial visual changes, read [visual-craft.md](references/visual-craft.md). Record actual decisions in the artifact or existing project notes; for small changes, record only the changed decisions:

```text
Product / primary journey / platform / delivery format:
Reference roles / permitted structural borrowing:
First-view priority / distinctive product detail:
Semantic colors / text roles / spacing / component geometry:
Navigation / content structure / list-vs-card rationale:
Image and icon system / source / crop / display size:
Shared components and variants / relevant state ownership:
Applicable acceptance criteria / simulation and integration boundaries:
```

Before authoring new designs or substantial visual revisions, use the record above as a compact visual plan: actual semantic colors; named typefaces with Chinese/Latin/numeric roles and key sizes; a layout concept with a sketch when useful; and a product-specific source of identity. Review this plan against the brief before building: which decisions come from the product, which from inspected references, and which merely repeat a familiar template? Revise the generic choices and retain the final direction. For local polish, apply this check only to the affected choices. This is internal self-review, not a user approval step.

When the goal is to improve an existing design, use [the original as a visual baseline](references/visual-craft.md#use-the-original-as-a-visual-baseline) before building the representative screen. Use the [same-size comparison](references/quality-gate.md#visual-improvement-evidence) to decide whether the new composition is ready to expand.

Do not leave placeholders unresolved or generate a separate specification for every minor edit. Prefer existing design tokens and components. New work should have a small coherent system, not an oversized catalog. Map recurring visual roles to actual tokens and component properties; a styled imitation is not proof that a named component library is used.

For new screens or feedback that the result looks assembled from generic components, compose from content relationships before selecting components. Resolve content hierarchy and composition before choosing tokens and components; reuse those decisions here rather than running a second workflow. “Prefer existing components” means reuse implementation after selecting the appropriate structure, not let the available component catalog determine the page.

Build identity through content, hierarchy, typography, assets, and purposeful detail. Do not default to a hero, KPI row, rounded-card grid, or glass effect on every mobile screen. These treatments remain valid when the task supports them. Brand consistency should coexist with platform-appropriate controls and navigation.

## Preserve decisions and learn from feedback

When feedback changes the composition, use [reference-research.md § Optimization decisions](references/reference-research.md#optimization-decisions) to turn it into a specific correction. Project facts and user choices outrank reference conventions. Use [visual-craft.md § Diagnose template bias and iterate](references/visual-craft.md#diagnose-template-bias-and-iterate) when the same problem persists.

When the user supplies examples, corrects a result, or asks to improve the skill, read [case-learning.md](references/case-learning.md). Accumulate evidence during real work rather than requiring a prepared case library. Distinguish accurate reconstruction, independent design judgment, and implementation quality when diagnosing failure.

## 4. Validate one screen before expanding

For a new or substantially redesigned surface, identify one question the intended user should be able to answer from the first view, or one action they should be able to locate. Tie it to the core journey. For a decision, name the visible evidence that would support it. For example, a store manager who prioritizes follow-up by absolute sales shortfall should be able to identify the stores with the largest gap and see the gap or the actual and target amounts.

Render the representative screen with realistic content at the intended viewport. Answer the question or locate the action using the rendered view. If the evidence or action is hard to find, revise the hierarchy and inspect it again before expanding. For multi-screen work, add a structurally different screen when needed to test the system, such as a dense list alongside a form. Use the result to guide internal iteration and proceed when the layout supports the intended task.

Define acceptance criteria for the requested medium; use [mobile-html-layout.md](references/mobile-html-layout.md) for standalone HTML and the applicable platform guide for native work. After the representative screen passes, reuse its tokens, components and shared state across the remaining screens. Preserve the project's architecture; give structurally different content an appropriate layout.

## 5. Produce an operable artifact

For design/build requests, create a visible artifact and preview or render it. A description alone is insufficient. For interactive prototypes and implemented apps, make screens reachable through the real journey; a development state switcher may supplement navigation but cannot replace it. Enabled controls perform their advertised action. Local state is sufficient for a prototype; an empty handler or generic success toast is not. For design-only documents, specify navigation and relevant states without claiming runtime behavior; wire prototype connections when requested.

- **Web:** use semantic controls, tokens, responsive layout, and reachable actions during scrolling and overlays. Apply the inline host contract or standalone HTML contract as appropriate. Avoid fake phone chrome unless requested.
- **Native:** use the project's components, navigation, assets, and supported APIs. Build in the actual runtime when available; browser rendering cannot verify native behavior. Do not deliver isolated snippets in place of requested integrated code.
- **Editable design:** use responsive layout, semantic styles/variables, reusable components and relevant variants. Keep text and controls editable. Export and inspect key frames at intended size. Absolute positioning is appropriate for deliberate artwork or overlays, not every structured row.

For campaign art, prominent merchandising images, or branded illustrations, read [raster-assets.md](references/raster-assets.md). Reuse suitable supplied/project assets first. When a prominent image needs a new medium decision, inspect relevant category examples where available. Decide subject, medium, crop, material, and detail from the product purpose; no universal illustration or photography default. Keep unavailable final assets explicitly provisional.

Choose icon use and placement from the project's design system, functional semantics, and hierarchy. Reuse suitable project assets or user-specified libraries, then a coherent established SVG library. Preserve accepted icons in existing projects. When heading icons are requested or established by the project, implement them in the delivered headings; a benchmark reference alone does not require copying that treatment. Keep sizes, spacing, weight and color consistent with the project's typography, and inspect alignment at actual display size. Preserve SVG vectors and report the actual asset source; do not substitute emoji for functional icons or claim assets were retrieved when they were not.

Keep utility icons familiar and coherent. Brand-bearing category or feature icons may use a coordinated generated raster set when that visual direction is needed; preserve established assets and system-dependent vector behavior. Define a shared visual grammar and verify the set at its actual size. Do not generate decorative assets solely to fill a standard list or settings screen. Follow the available image tool's instructions and report only verifiable tool/model claims.

## 6. Verify and deliver

Read [quality-gate.md](references/quality-gate.md) and select checks for the actual artifact. Inspect the result at its intended size, compare the affected region with its reference, and exercise the requested journey. For data-driven layouts, use the relevant stress states in [layout-decisions.md](references/layout-decisions.md#动态内容与交付分层). For authored HTML, check `node` and `playwright` availability and run `<skill-dir>/scripts/check-mobile.cjs` for measurements (optional navigation/dialog checks need matching selectors and heuristic findings need visual review); if unavailable, inspect via the host's available browser/DevTools capability and record that the script did not run.

Fix introduced major defects and repeat affected checks. If the same repair fails twice, revisit the layout or state model instead of accumulating overrides. Stop when the requested scope passes its applicable checks.

Deliver the artifact, included scope, inspected source links/paths, concise evidence and material gaps. Distinguish exercised behavior, visual inspection and unverified capabilities. An editable frame, browser screenshot or successful build proves only its own surface. Use [implementation-handoff.md](references/implementation-handoff.md) for engineering-specific claims. When modifying this Skill, evaluate meaningful behavior using [evaluation-briefs.md](examples/evaluation-briefs.md); ordinary UI delivery does not require that benchmark.

## Review findings

Use P0 for blocked task completion or serious misunderstanding, P1 for major usability/accessibility/platform issues, P2 for visible consistency or craft defects, and P3 for optional refinement. Each finding includes location, evidence, impact, and a concrete correction. Separate observed defects from hypotheses. Annotate when useful; do not assign unsupported numerical quality scores.
