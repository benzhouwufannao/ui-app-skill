# Native Mobile Platform Guidance (iOS & Android)

Read when navigation, gestures, controls, keyboard behavior, accessibility, or platform adaptation matter.

- **Single platform**: apply the applicable section below.
- **Both platforms**: share product structure and brand tokens while adapting system behavior; apply both sections.
- **HTML prototype**: apply relevant platform intent, but use real web semantics and responsive layout. Do not describe simulated system UI as native integration.

Use platform conventions as defaults, preserving the project's established design system. Check target OS/framework versions before selecting version-sensitive components. Consult linked official documentation as needed; do not blindly upgrade or copy dependencies from another skill.

Across platforms, keep actions reachable, account for safe areas and keyboards, support text growth, supply accessible names and sensible focus order, and provide alternatives to gesture-only actions. Motion should explain change and respect reduced-motion preferences. Inspect actual foreground/background contrast; color alone must not convey status. For acceptance evidence, use [quality-gate.md](quality-gate.md).

---

## iOS Design and Implementation

Preserve SwiftUI, UIKit, React Native, Flutter, or another existing framework; translate expected behavior into that stack.

### Decisions
- Model top-level destinations separately from navigation within a destination. Use tabs for peer destinations, pushes for drill-down, and sheets for scoped tasks when appropriate.
- Specify back, cancel, dismiss, and unsaved-input behavior. Preserve edge-back gestures in native implementations and avoid unnecessary custom chrome.
- Prefer supported system controls for pickers, sharing, menus, and permissions. A prototype may explain a permission journey, but must not impersonate a working OS permission request.
- Use semantic text and color roles. Support Dynamic Type and light/dark appearances when included in scope or already supported by the app; do not simply invert colors.
- Use coherent iconography. SF Symbols availability and permitted use depend on the target environment; do not assume an Apple-only asset works in an Android or web deliverable.
- Use 44 × 44 pt as a default minimum interaction target; the visible glyph may be smaller. Account for safe areas without double-insetting content already handled by navigation containers.
- Keep focused fields and submit actions reachable with the keyboard. Long labels should wrap or adapt without hiding required actions.

### Validation & References
Inspect large text, long localized content, scrolling beneath navigation, sheet dismissal, and back behavior as relevant. Verify native behavior in a simulator or device when available. A browser prototype cannot establish native gesture, VoiceOver, keyboard, or haptic correctness. Do not add haptics merely as decoration; actual haptic behavior needs a device check.

For current component guidance and version-sensitive decisions, consult [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) and [SwiftUI documentation](https://developer.apple.com/documentation/swiftui). Record the target OS/API availability when it affects implementation. Follow the actual project target rather than assuming the latest SDK.

---

## Android Design and Implementation

Preserve the existing Compose, Views, React Native, Flutter, or other framework.

### Decisions
- Choose primary navigation from destination count, hierarchy, and available width. Adapt the established Material or project component system rather than copying iOS chrome.
- Specify system back behavior separately from top-level navigation. Dismiss transient UI and return through the expected hierarchy; preserve predictive-back compatibility where supported by the target stack.
- Use semantic theme roles for surfaces, text, status, and emphasis. Dynamic color is optional when compatible with brand and scope, not a reason to replace the brand palette.
- Prefer supported platform components for dialogs, pickers, menus, and permissions. Preserve user input through failure and relevant configuration changes.
- Use 48 × 48 dp as a default minimum interaction target. Distinguish visible icon size from the full touch region.
- Account for system bars, edge-to-edge layouts, gesture regions, and keyboard insets without applying the same inset twice.
- Adapt to available window width rather than fixed device names. Include tablet or foldable layouts only when requested or already supported.
- Give interactive elements accessible names, keep reading order logical, and avoid redundant announcements from decorative icons.

### Validation & References
Check system back, keyboard access, long labels, large text, state preservation, and relevant appearance changes. Do not claim TalkBack, predictive-back, or native performance checks from HTML screenshots. Use the actual target runtime for such claims.

Consult [Android UI guidance](https://developer.android.com/develop/ui), [Material 3](https://m3.material.io/), and [Compose documentation](https://developer.android.com/develop/ui/compose) for version-sensitive choices. Verify libraries against the existing project's versions rather than importing another skill's dependency preferences wholesale.
