# Mobile reports

Recompose for the target phone width while preserving metric meanings, units, periods, comparison bases, and necessary details. Inventory the source sections and map each to the mobile view or a discoverable detail route. Unreadable source values stay explicitly unavailable; do not invent precision or replace missing data with plausible numbers.

## 设计稿、口径表与接口各自决定什么

合并多份来源时，先按用户指定的角色、周期和页面范围形成展示清单，再补充定义：

| 来源 | 用途 | 不能据此推断 |
|---|---|---|
| 设计稿及已接受界面 | 指标是否展示、标签、所在模块、对比关系和入口 | 仅凭样例数字推导计算式或真实数据 |
| 业务口径表 | 匹配已展示指标的定义、分子分母和单位 | 表中存在就自动成为新增界面需求 |
| 接口或模型文档 | 字段编码、计算实现、归期和筛选行为 | 名称相似就认定为同一指标 |

读取 Figma 时核对祖先图层的有效可见性，区分当前画板、隐藏旧稿和独立补充画板。滚动容器中的内容仍属于界面；只因初始视口看不到，不能移除。首页与下钻分别记录；没有可验证入口或周期映射时明确待确认。用户要求仅保留展示项时，移除只有口径库或历史说明支持的条目；解释公式所必需的底层量放在该指标定义中，不必单列成展示项。

中英文、设计与业务定义冲突时，标出具体差异及来源；未经确认保持为未决口径。输出指标清单时保留稳定编号或更新引用，避免删行后留下失效引用。以上仅在涉及指标映射时应用，不给普通页面强制增加表格或文档。

Choose structures from the reading task. Possible treatments include grouped summary metrics, aligned columns for multi-field comparison, ranked bars for magnitude, lines for time, and labeled part-to-whole charts for composition; select only what the actual data and task support, without prescribing a fixed page sequence or KPI grid. Cards are useful grouping tools, not the default representation of every row. Preserve meaningful comparisons when stacking; use labeled horizontal scrolling for genuinely wide detail tables rather than shrinking text.

Give overview and detail different density. Chart area must carry information: align legends and values near their marks, identify units and series, and distinguish missing values from zero. Do not add a chart merely to imitate a reference. A short page or fewer cards is not itself a quality gain.

At the requested width, inspect first viewport and all sections: headers align with values; units and deltas belong to the correct metric; chart labels and totals match data; ranks remain comparable; text remains readable; empty space has a purpose; detail controls work. Check narrow width and enlarged text using the HTML layout procedure. Record source omissions separately from runtime passes. Compare references at equal CSS width according to their assigned role; borrow structure only when the task calls for it. Evaluate readability at actual phone size, separately from overflow measurements. Define text roles from the platform and audience; for ordinary mobile Web, 14–16 CSS px body text and 12–13 px secondary labels are useful starting points, not universal requirements. Dense reports may need a different scale, but critical values, units and comparisons must remain readable without zoom. Reduce redundant content or expose secondary details before compressing text. Keep exact project values in project notes.
