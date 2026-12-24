# War of Ages: Localization & Accessibility (Expanded)

## 1. Localization (i18n)
- **Text Externalization:**
  - Store all UI, dialogue, quest, and event text in external JSON or i18n files (e.g., /public/locales/en.json).
  - Use unique keys for each string (e.g., "ui.build_menu", "quest.ancient_ruins.title").
- **Language Support:**
  - Start with English; structure files for easy addition of other languages (e.g., fr.json, de.json).
  - Add language selector in system/settings menu.
- **Font & UI:**
  - Use fonts that support extended Latin and non-Latin scripts.
  - Ensure UI layouts adapt to longer/shorter text in different languages.
- **Implementation:**
  - Use a lightweight i18n library (e.g., i18next) or custom loader for Phaser/React.
  - Load language files at startup and on language change.

## 2. Accessibility
- **Colorblind Modes:**
  - Provide alternate color palettes for map, units, and UI (protanopia, deuteranopia, tritanopia).
  - Allow toggling in settings.
- **Scalable UI:**
  - Support UI scaling for different resolutions and user preferences.
  - Use relative units (em/rem) and responsive layouts.
- **Keyboard Navigation:**
  - Ensure all menus and actions are accessible via keyboard shortcuts.
  - Provide a list of shortcuts in the help/settings menu.
- **Audio Cues:**
  - Add sound effects for important events (alerts, errors, confirmations).
  - Allow volume and mute controls in settings.
- **Tooltips & Help:**
  - Provide contextual help for all UI elements (hover/click for info).
  - Include a help modal or tutorial for new players.

## 3. Platform Considerations
- **macOS/Windows:**
  - Use system font fallbacks for maximum compatibility.
  - Support high-contrast mode if possible.
- **Steam:**
  - Integrate with Steam’s language selection (auto-detect or allow override).
  - Ensure all achievements and overlays are localized.

---

*This expanded file provides actionable implementation details for localization and accessibility. Reference this for i18n, UI, and platform-specific accessibility features.*
