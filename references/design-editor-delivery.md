# Editable Design Document Delivery

Read for Figma, Penpot, Sketch, MasterGo, or another editable visual-design tool. The selected editor changes implementation mechanics, not the product model or quality threshold.

## Choose the editor

Honor a user-specified tool and continue in an existing document when one establishes the destination. When the user requests an editable mobile design without choosing a tool, prefer Figma when its design capabilities are available. Otherwise use another available editor with an adapter, or an editable fallback the user can review.

## Build a maintainable document

- Map semantic color, typography, spacing, radius, border, elevation, and state roles to variables, styles, or tokens supported by the editor.
- Use the editor's responsive layout system for structured rows, columns, cards, lists, forms, and navigation. Reserve absolute positioning for deliberate overlays and freeform artwork.
- Turn repeated or expected-to-recur structures into components. Express meaningful size, state, theme, and content differences through named variants or properties when supported.
- Use one coherent icon family per functional level. Text characters, emoji, arbitrary dots, and improvised shapes do not count as finished functional icons unless the visual direction explicitly requires them.
- Name pages, frames, components, and important layers by product role. Avoid both meaningless defaults and excessive nesting.

## Asset completion

Image-led products such as commerce, food, fashion, travel, media, and lifestyle require credible final imagery or clearly identified provisional assets. A finished design must not use generic geometric placeholders where subject, crop, material, or product detail carries purchase or trust information.

Record image source/type and intended crop. Keep interface text, prices, labels, and controls editable rather than flattening the whole screen into an image.

## Verify

Export every changed key screen at intended size and inspect the export independently from the editor canvas. Check actual-size legibility, content cropping, icon recognition, repeated component consistency, text growth risk, and contrast. Use grayscale or slight blur when useful to diagnose hierarchy and visual weight, rather than repeating them for unrelated functional changes. A valid export, clean layer tree, or accessible file does not by itself establish visual quality.

A design-only request needs understandable navigation and state specifications, not a working backend or simulated application engine. Add prototype connections when interactive design is requested. Inspect actual connections and operate them where the editor supports it; screenshots alone cannot establish that a flow works.

Report whether layouts, tokens, components, variants, and assets were verified from document metadata or only inferred from screenshots.

---

## Figma Adapter

Apply when Figma is the selected output:

- **Prerequisite skills**: before calling Figma MCP tools, load any required host prerequisite skill for the operation (e.g., `figma-use`, `figma-generate-design`, `figma-design-to-code`, or `figma-swiftui`).
- **Discover before creating**: inspect the target file, page, variables, published libraries, and existing components before introducing new foundations.
- **Auto Layout & transparent wrappers**: use Auto Layout for structured content (`hug` for content-sized controls, `fill` for expanding regions, `fixed` only when required). **Explicitly clear `fills = []` on structural wrapper frames** — `figma.createAutoLayout()` defaults to an opaque white fill, which silently hides underlying gradients and makes light text invisible.
- **Cross-platform font availability**: verify exact available font family/style strings via `listAvailableFontsAsync()` before loading. When a local OS font (such as `PingFang SC`) is unavailable in Figma's runtime, fall back cleanly to an available CJK + Latin pair (e.g., `Noto Sans SC` + `Inter`) and note the substitution in delivery notes.
- **Tokens & components**: map semantic roles to Figma Variables or Styles, reusing existing variables and libraries before creating local duplicates. Build repeated UI as Components with properties/Variants rather than detached copies.
- **Imagery & icons**: keep image masks and crop behavior consistent across repeated cards, preserving editable copy and controls above imagery. Use a coherent component, library, or SVG icon set; verify default and selected states at actual display size.
- **Pre-delivery audit**: check frame constraints, clipping, scrolling, safe-area treatment, and prototype connections. Inspect the layer tree for unexplained absolute positioning, duplicated near-identical components, raw color drift, default layer names, detached instances, and overflowing content. Export final frames at 1:1 target width and visually compare against the visual contract and inspected references.

---

## Penpot Adapter

Apply when Penpot is the selected output:

- Inspect the target file, current page, local library, connected libraries, tokens, and existing components before adding new foundations.
- Use Flex Layout or Grid Layout for structured content. Use free positioning only for purposeful overlays, illustrations, and artwork.
- Map semantic roles to Penpot tokens or library colors and typographies. Reuse existing library assets before creating duplicates.
- Build repeated UI as library components and use variants for applicable states and sizes. Avoid independent copies that differ only by content.
- Keep image crop and fill behavior consistent across repeated cards. Preserve editable labels, prices, and controls.
- Use a coherent icon set instead of text characters, arbitrary circles, or unrelated primitive constructions.
- Name boards and important layers by product role. Check bounds, clipping, scrolling intent, and layout-child behavior.
- Export the final board at intended size and inspect it separately. MCP connectivity, successful tool execution, editable layers, or an in-bounds geometry report do not establish visual quality.
