# War of Ages: Architecture & Data Flow (Expanded)

## 1. High-Level Architecture
- **Game Loop:** Central real-time tick (1s interval) updates world state, resources, AI, and UI.
- **Main Modules:**
  - **Map/World Generation:** Procedural hex grid, terrain assignment, village/POI placement.
  - **Game State:** Central store (Zustand/Redux) for villages, units, resources, player profile, and events.
  - **AI System:** Major/minor NPC logic, state machines, and decision scheduling.
  - **UI Layer:** Phaser scenes for HUD, menus, tooltips, modals, and overlays.
  - **Persistence:** Save/load system for browser (IndexedDB/LocalStorage), desktop (file), and Steam (cloud).
  - **Audio/Visual:** Asset manager for sprites, audio, and animations.

## 2. Data Flow
- **User Input → UI Layer → Game State:**
  - Player actions (build, move, attack) are dispatched as events/actions.
  - State manager updates game state and triggers UI refresh.
- **Game Loop → AI System → Game State:**
  - Each tick, AI modules evaluate and dispatch actions (build, attack, defend, expand).
- **Game State → UI Layer:**
  - State changes (resource updates, combat, events) trigger UI updates and animations.
- **Game State → Persistence:**
  - On save, serialize state to JSON and store in appropriate backend.

## 3. Inter-Module Communication
- **Event Bus/State Manager:**
  - Use Zustand/Redux for decoupled state updates and event handling.
  - Actions: BUILD, TRAIN_UNIT, MOVE_UNIT, ATTACK, DEFEND, UPGRADE, SAVE, LOAD, etc.
- **Serialization:**
  - Use JSON.stringify/parse for saves. Include versioning for migration.

## 4. Platform Considerations
- **Web:**
  - IndexedDB/LocalStorage for saves, service workers for offline play.
- **Windows/macOS (Electron):**
  - File-based saves in user data directory, system notifications, and Steam overlay.
- **Steam:**
  - Integrate Steamworks SDK for achievements, cloud saves, and overlay.

## 5. Example Module Breakdown
- **src/ai/**: AI logic, state machines, and decision trees
- **src/core/**: Game state, resource manager, event bus
- **src/map/**: Map generation, tile logic, fog of war
- **src/scenes/**: Phaser scenes (Boot, MainMenu, Game, GameOver, etc.)
- **src/ui/**: UI components (ResourceBar, Toolbars, Modals)
- **src/types/**: TypeScript types/interfaces for all data models

---

*This expanded file provides a practical breakdown of modules, data flow, and integration points for development. Use as a reference for system design and implementation.*
