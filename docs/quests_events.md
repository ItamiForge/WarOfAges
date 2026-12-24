# War of Ages: Quests & Events System (Expanded)

## 1. Quest Types
- **Main storyline quests:** Advance the narrative, unlock new areas or features.
- **Side quests:** Exploration, resource gathering, alliances, sabotage, defense.
- **Random world events:** Plagues, invasions, magical storms, AI betrayals, natural disasters.

## 2. Quest Structure
```ts
interface Quest {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  rewards: string[];
  triggers: string[]; // e.g., 'discover_ruins', 'defend_village'
  status: 'inactive' | 'active' | 'completed' | 'failed';
  branches?: QuestBranch[];
}

interface QuestBranch {
  condition: string; // e.g., 'aid_sent', 'refused_alliance'
  outcome: string; // e.g., 'gain_ally', 'trigger_attack'
}
```
- Store all quests in a central registry. Track status per player.

## 3. Event System
- **Trigger types:** Time-based, player actions, world state changes, AI actions.
- **Effects:** Spawn enemies, grant resources, change alliances, reveal map, trigger dialogue.
- **Event queue:** Store pending events with ETA, process each tick.

## 4. Scripting/Format
- Use JSON or scriptable objects for quest/event data.
- Dialogue and outcomes externalized for localization.
- Example quest JSON:
```json
{
  "id": "quest_ancient_ruins",
  "title": "Explore the Ancient Ruins",
  "description": "Send a scout to the ruins east of your village.",
  "objectives": ["Scout the ruins"],
  "rewards": ["+100 mana", "Unlock Mage Tower"],
  "triggers": ["discover_ruins"],
  "status": "active",
  "branches": [
    { "condition": "scout_survives", "outcome": "unlock_mage_tower" },
    { "condition": "scout_killed", "outcome": "trigger_enemy_attack" }
  ]
}
```

## 5. Implementation Notes
- **Quest Manager:** Central system to track, update, and resolve quests/events.
- **Event Queue:** Process events in order, allow for delayed/stacked effects.
- **UI Integration:** Show active/completed quests, event notifications, and branching choices in modals.
- **Testing:** Create test quests/events for all major systems.

---

*This expanded file provides actionable details for implementing the quest and event system, including scripting, branching, and integration notes.*
