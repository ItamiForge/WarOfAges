# War of Ages: Monetization (Steam) (Expanded)

## 1. Monetization Strategy
- **Primary Model:** One-time purchase via Steam. No in-game purchases or DLC at launch.
- **Steam Handles:** Payment processing, distribution, and DRM.

## 2. Game-Side Integration
- **Steamworks SDK:**
  - Integrate for achievements, cloud saves, and Steam overlay.
  - Use Steam API to trigger achievements (e.g., first conquest, world unification, secret quest completion).
  - Sync save files to Steam Cloud for cross-device play.
- **No In-Game Store:**
  - All monetization handled externally by Steam. No microtransactions or paywalls in-game.
- **DLC/Future Content:**
  - Plan for modular content packs (DLC) as separate Steam products if desired.
  - Use Steam’s DLC API to unlock new content (factions, campaigns, cosmetics) if added later.

## 3. Implementation Notes
- **Achievements:**
  - Define achievement triggers in code (e.g., conquer all AI, complete all quests, win on hard mode).
  - Localize achievement names/descriptions for all supported languages.
- **Cloud Saves:**
  - Store save files in Steam’s designated directory for automatic sync.
  - Test save/load and migration across devices/OSes.
- **Steam Overlay:**
  - Ensure overlay is enabled for screenshots, community, and chat.
- **Testing:**
  - Use Steam’s sandbox/test environment for all integration before public release.

---

*This expanded file provides actionable details for Steam monetization and integration. Reference this for achievement, cloud save, and DLC planning.*
