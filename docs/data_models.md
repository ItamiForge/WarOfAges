# War of Ages: Data Models & Save Format (Expanded)

## 1. Core Data Structures (TypeScript-style)

```ts
// Village
interface Village {
  id: string;
  owner: 'player' | 'ai' | 'barbarian';
  factionId?: string; // For AI
  name: string;
  level: number;
  population: number;
  resources: Resources;
  buildings: Building[];
  units: Unit[];
  defense: number;
  buildQueue: BuildAction[];
  location: HexCoord;
}

// Unit
interface Unit {
  id: string;
  type: UnitType;
  stats: UnitStats;
  location: HexCoord;
  owner: string; // Village or AI
  status: 'idle' | 'moving' | 'attacking' | 'defending' | 'scouting';
  orders: UnitOrder[];
}

// Map Tile
interface MapTile {
  coords: HexCoord;
  terrain: TerrainType;
  owner?: string; // Village or AI
  structure?: string; // Village, POI, etc.
  visibleToPlayer: boolean;
  specialFeatures?: string[];
}

// Player Profile
interface PlayerProfile {
  id: string;
  name: string;
  ownedVillages: string[];
  progress: Progression;
  settings: PlayerSettings;
}

// AI Faction
interface AIFaction {
  id: string;
  race: string;
  agenda: string;
  villages: string[];
  army: string[];
  relations: Record<string, 'ally' | 'enemy' | 'neutral'>;
  state: AIState;
}

// Resources, Building, BuildAction, UnitType, UnitStats, UnitOrder, HexCoord, TerrainType, Progression, PlayerSettings, AIState: Define as needed.
```

## 2. Serialization
- **Format:** JSON (for browser and desktop)
- **Save Slots:** Multiple, with timestamp and summary (e.g., turn, player progress)
- **Versioning:** Add a `version` field to each save file for migration support
- **Example Save Root:**
```json
{
  "version": "1.0.0",
  "player": { ... },
  "villages": [ ... ],
  "aiFactions": [ ... ],
  "map": [ ... ],
  "events": [ ... ],
  "timestamp": "2025-05-20T12:00:00Z"
}
```

## 3. Persistence
- **Browser:** IndexedDB/LocalStorage (keyed by slot)
- **Desktop:** File-based (user data dir, e.g., JSON files)
- **Steam:** Cloud save via Steamworks (same format as desktop)

## 4. Migration Notes
- On load, check save version and migrate data if needed
- Store migration scripts/utilities in a dedicated module

---

*This expanded file provides detailed data structures and serialization notes for implementation. Reference this for coding core game objects and save/load logic.*
