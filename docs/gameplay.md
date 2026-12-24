# War of Ages: Gameplay & Mechanics Deep Dive (Expanded)

## 1. Game Structure & Flow
- **Single-player, real-time strategy:** Player vs. 9–10 AI factions and hundreds of barbarian villages.
- **Session-based:** Each new game generates a unique world map and AI setup. Store session data for save/load.
- **Victory:** Conquer all AI and barbarian villages. Trigger end-game screen and stats summary.
- **Defeat:** Lose all player villages. Show defeat screen and allow restart or load.

## 2. World Map & Terrain
- **Hexagonal grid:** Use Phaser's hex tilemap. Store map as a 2D array of tile objects.
- **Map size:** Configurable (e.g., 100x100+ hexes). Allow for scalable world size in settings.
- **Tile types:**
  - Interactable: Villages, POIs, camps (clickable, open context menu)
  - Passable: Plains, forests, swamps, hills (affect movement speed)
  - Difficult: Rivers (slow), mountains (very slow, block LOS)
  - Impassable: Seas, volcanoes, chasms (block movement)
  - Special: Ruins, magic springs, quest nodes (trigger events/quests)
- **Tile effects:** Movement speed, visibility, encounter rates, resource bonuses. Store as properties on tile objects.
- **Fog of war:** Boolean per tile for player visibility. Update as units move.

## 3. Villages & Factions
- **Player:** Starts with one village. Can expand by conquering others. Store owned villages in player profile.
- **AI Factions (9–10):** Each with unique race, agenda, and AI logic. Store as objects with state (resources, army, villages, agenda).
- **Barbarian/Farm villages:** Simpler AI, static defense, loot on conquest. No expansion.
- **Village stats:** Level, population, resource production, defense, buildings. Use a Village class/interface.

## 4. Resources & Economy
- **Core resources:** Wood, stone, food, gold, mana. Store as numbers in village/player objects.
- **Production:** Buildings and population generate resources per tick. Update in main game loop.
- **Consumption:** Units and upgrades consume resources. Deduct on action.
- **Storage:** Warehouses/capacity buildings limit max resources. Enforce caps in resource manager.
- **Resource transfer:** Allow sending between owned villages. Implement as delayed transfer with travel time.

## 5. Buildings & Upgrades
- **Building types:** Resource (lumber mill, quarry), military (barracks, stables), defense (walls, towers), special (mage tower, market).
- **Upgrades:** Increase production, unlock new units, improve defense. Store upgrade level per building.
- **Build queue:** Limited slots per village. Store as an array of build actions with ETA.

## 6. Units & Combat
- **Unit types:** Infantry, cavalry, archers, siege, mages, scouts, heroes. Define as enums/classes with stats.
- **Stats:** Attack, defense, speed, special abilities. Store in unit objects.
- **Movement:** Orders take time based on terrain and unit speed. Store as movement queue with ETA.
- **Combat:** Resolved on arrival. Use stats, terrain, village defenses, and random factors. Update states and trigger events.
- **Scouting:** Reveals enemy strength, map info, and hidden POIs. Implement as a special unit action.
- **Special units:** Heroes with unique skills, summoned creatures from special tiles. Store as special unit objects.

## 7. AI Behavior
- **Major factions:** Strategic growth, alliances, attacks, defense, expansion. Use weighted priorities and state machines.
- **Barbarians:** Defend, weak counterattacks, generate loot. Simple state machine.
- **AI actions:** Resource management, upgrades, troop movement, diplomacy (if enabled). Triggered per tick.
- **Difficulty scaling:** AI adapts to player progress and world state. Adjust weights and thresholds.

## 8. Progression & Events
- **Quests/events:** Random or triggered (e.g., defend against invasion, discover ruins). Store as quest/event objects.
- **World events:** Plagues, magical storms, alliances, betrayals. Trigger via event system.
- **Player progression:** Unlocks new tech, units, and abilities as villages grow. Store unlocks in player profile.

## 9. Save/Load & Persistence
- **Auto-save:** On major actions and at intervals. Store in browser or file.
- **Manual save/load:** Multiple slots. Show in system menu.
- **Persistence:** LocalStorage/IndexedDB for browser; file-based for desktop; Steam cloud for Steam builds.

---

*This expanded file provides actionable details for implementing core gameplay and mechanics. Reference this for concrete development steps and data structures.*
