# War of Ages: AI System Design (Expanded)

## 1. AI Types
- **Major NPCs (Factions):**
  - Up to 10, each with unique race, agenda, and strategic AI.
  - Store as objects with state: resources, army, villages, agenda, relations.
- **Minor NPCs (Barbarians/Farms):**
  - Hundreds, simple AI (defend, weak counterattacks, generate loot).
  - Store as objects with minimal state: defense, loot, aggression level.

## 2. AI Architecture
- **State Machine or Behavior Tree:**
  - States: Idle, Gather, Build, Attack, Defend, Expand, Ally
  - Transitions based on world state, player actions, and random events
  - Use enums or classes to represent states and transitions
- **Decision Loop:**
  - Runs every tick (1s)
  - For each AI, evaluate priorities: defend if under attack, build/upgrade if resources, attack if strong, gather otherwise
  - Use weighted priorities and randomization for unpredictability

## 3. Major Faction AI Features
- **Resource management:** Prioritize upgrades, unit training, and expansion
- **Strategic attacks:** Target weakest or nearest enemy, consider alliances
- **Defense:** Reinforce villages under threat, build defensive structures
- **Expansion:** Conquer neutral/barbarian villages, expand territory
- **Diplomacy:** (Optional) Form alliances, break truces, betray rivals
- **Difficulty scaling:** Adjust aggression, resource bonuses, and decision weights based on player progress

## 4. Minor NPC AI Features
- **Static defense:** Only defend when attacked
- **Occasional weak attacks:** Randomly send small raids to nearby villages
- **No expansion or alliances:** Remain in place, no territory growth

## 5. Implementation Notes
- **AI Data Structures:**
  - FactionAI: { id, race, agenda, resources, army, villages, relations, state }
  - BarbarianAI: { id, defense, loot, aggression }
- **AI Actions:**
  - Encapsulate as functions: defend(), build(), attack(), expand(), gather()
  - Use a scheduler to trigger actions per tick
- **Debugging:**
  - Log AI decisions for testing and balancing
  - Visualize AI actions on the map (optional)

## 6. Pseudocode Example
```
For each AI faction:
  If under attack: Defend()
  Else if resources > threshold: Build() or Upgrade()
  Else if army > threshold: Attack(weakestNeighbor)
  Else: Gather()
```

---

*This expanded file provides actionable details for implementing the AI system. Reference this for concrete logic, data structures, and development notes.*
