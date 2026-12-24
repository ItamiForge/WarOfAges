# War of Ages: Testing & QA (Expanded)

## 1. Manual Testing
- Playtest all core mechanics: building, resource management, unit movement, combat, AI behavior, save/load, quests/events.
- Test on all supported platforms: browser (Chrome, Firefox, Safari), Windows, macOS (Steam/Electron builds).
- Edge cases: AI pathfinding, resource overflow, map generation anomalies, event triggers, UI scaling.
- Regression testing: After each major update, retest all core features.

## 2. Automated Testing
- **Unit tests:**
  - Map generation (terrain, village placement)
  - AI decision logic (state transitions, attack/defend priorities)
  - Resource and economy calculations
  - Combat resolution
- **Integration tests:**
  - UI flows (build, train, attack, quest completion)
  - Save/load and data migration
- **Tools:**
  - Use Jest or Vitest for TypeScript unit/integration tests
  - Use Playwright or Cypress for UI/automation tests

## 3. Test Case Template
| Feature      | Steps                | Expected Result         |
|--------------|----------------------|------------------------|
| Build Queue  | Queue 3 upgrades     | All upgrades complete  |
| AI Attack    | Trigger AI invasion  | Player village attacked|
| Save/Load    | Save, reload game    | State restored         |
| Quest Event  | Complete quest       | Rewards granted        |

## 4. QA Process
- Use GitHub Issues for bug tracking and feature requests
- Maintain a test plan document and checklist for each release
- Document known issues and workarounds in a CHANGELOG or known_issues.md
- Require all new features to include test coverage and documentation

---

*This expanded file provides actionable QA and testing guidelines for development and release. Reference this for manual/automated test planning and bug tracking.*
