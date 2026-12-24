# War of Ages: Ultimate Game Design Document (Expanded)

## 1. Game Overview & Storyline

**Title:** War of Ages

**Genre:** Single-player, real-time strategy (RTS), inspired by Tribal Wars

**Premise:**
In a high-fantasy world fractured by ancient wars, you are the leader of a fledgling village. Surrounded by rival factions, barbarian hordes, and mystical lands, your goal is to build, expand, and conquer to unite the world under your banner. The world is alive: AI factions grow, form alliances, and wage war, while the land itself is filled with secrets, resources, and dangers.

## 2. Core Gameplay & Mechanics

- **Game Loop:** Implement a real-time tick (e.g., 1s interval) that updates resources, AI, unit movement, and world events.
- **Hex Map:** Use Phaser's hex tilemap for rendering. Each tile is an object with terrain, owner, and interactable properties.
- **Village System:** Each village has a unique ID, owner, level, population, resource production, and build queue. Use a class or interface for villages.
- **AI Factions:** Up to 10, each with a unique agenda and behavior tree. AI actions are triggered every tick.
- **Barbarian Villages:** Hundreds, with static or simple reactive AI. No expansion, only defend or weakly attack.
- **Resource System:** Centralized resource manager updates all villages per tick. Resource caps and storage buildings enforced.
- **Building & Upgrades:** Each building type unlocks new units or boosts production. Use a build queue per village.
- **Unit System:** Units are objects with type, stats, location, and orders. Movement and combat are resolved per tick.
- **Combat:** When units arrive at a target, resolve combat using stats, terrain, and random factors. Update village and unit states accordingly.
- **Diplomacy:** (Optional) Implement as a state machine for AI factions. Player can only interact via conquest.
- **Victory/Defeat:** Check win/loss conditions after each major event (village lost/conquered).

## 3. World Map & Terrain

- **Procedural Generation:** Use Perlin noise or similar for terrain. Place villages and POIs after terrain is generated.
- **Tile Data:** Each tile stores terrain type, owner, visibility, and special features. Use a 2D array or map for storage.
- **Fog of War:** Track visibility per tile for the player. Update as units move.

## 4. AI & Factions

- **Major Factions:** Implement as objects with state (resources, army, villages, agenda). Use a decision loop per tick.
- **Minor Factions:** Simple state, only defend or weakly attack.
- **AI Actions:** Resource management, build/upgrade, attack/defend, expand. Use weighted priorities.

## 5. Units & Options

- **Unit Types:** Define as enums or classes. Each has stats (attack, defense, speed, abilities).
- **Special Units:** Heroes have unique skills and can trigger special events.
- **Unit Orders:** Move, attack, defend, scout. Store as a queue per unit or per village.

## 6. UI/UX & Assets

- **HUD:** Top bar (resources, time), bottom toolbar (actions), mini-map (overview), modals (village, build, troop, events).
- **Tooltips:** On hover, show tile/village/unit info.
- **Event Queue:** Show queued actions and ETAs when paused.
- **Animations:** Use Phaser tweens for movement and events.
- **Assets:** See assets.md for required sprites, icons, and audio.

## 7. Technical Stack & File Structure

- **Phaser.js:** For rendering and game loop.
- **TypeScript:** For type safety and maintainability.
- **State Management:** Zustand or Redux for global state.
- **Persistence:** LocalStorage/IndexedDB for browser, file for desktop, Steam cloud for Steam builds.
- **Electron:** For desktop/Steam builds.
- **Steamworks SDK:** For achievements/cloud saves.

### Suggested Folder Structure
```
docs/                  # Design docs, guides, tech notes
public/                # Static assets (spritesheets, icons, audio)
src/
  ai/                  # AI logic for factions and barbarians
  core/                # Game state, world clock, resource logic
  map/                 # Map generation, tile logic
  scenes/              # Phaser scenes (Boot, MainMenu, Game, etc.)
  types/               # TypeScript types/interfaces
  ui/                  # UI components (ResourceBar, Toolbars, Modals)
  main.ts              # Game entry point
  ...
working/               # Prototypes, experiments, generated maps
```

## 8. Objectives & Player Experience

- **Objective:** Build, expand, and conquer to unite the world
- **Gameplay Loop:**
  - Gather resources → Build/upgrade → Train units → Explore/conquer → Defend/expand
- **Player Experience:**
  - Strategic planning, real-time decision making, world exploration, and dynamic AI opposition

---

*This expanded document provides actionable details for implementation. Reference this as the master plan for building War of Ages.*

