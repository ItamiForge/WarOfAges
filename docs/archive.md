# War of Ages: Archived Design Notes

---

## features.md
# War of Ages: Core Game Features & Mechanics

## Core Gameplay
- Single-player strategy inspired by Tribal Wars
- Player starts with one village on a large map
- Map is a grid/coordinate system (checkerboard view)
- 1000s of barbarian villages randomly placed on the map
- 10 AI (CPU) player villages randomly placed
- Each village has resources (wood, clay, iron), population, and buildings
- Player and AI can:
  - Gather resources
  - Upgrade buildings
  - Attack/defend villages
  - Conquer barbarian or AI villages
  - Send resources between owned villages
- Turn-based or tick-based progression (resource production, AI moves)

## Map & World
- Large grid map (e.g., 100x100 or larger)
- Each cell can be empty, player village, AI village, or barbarian village
- Checkerboard/coordinate view for navigation
- Villages displayed with icons or colored markers
- Click/select a village to view details and take actions

## AI & Barbarians
- Barbarian villages: static, only defend
- AI villages: expand, attack, and upgrade like the player
- AI logic for resource management, upgrades, and attacks

## Victory & Progression
- Conquer all AI and barbarian villages to win
- Lose if all player villages are lost

---

## more_thoughts.md
Thanks for the clarification. Here's a complete **detailed guide** to your **Tribal Wars-inspired RTS game**, focused on the **world map**, **UI components**, and **gameplay requirements**, considering your new explanation.

---

# 🛠️ Project Guide: Tribal Wars-Inspired RTS Game (Offline, AI-Driven)

## 🎮 Game Overview

**Core Idea:**
A **real-time, offline strategy game** inspired by *Tribal Wars* where the player controls a village and competes against:

* 9 **AI-controlled major factions** (smart, strategic)
* Numerous **less intelligent barbarian villages**
* A world map filled with **passable/impassable terrain**, **resources**, and **high fantasy races**

---

## 🗺️ World Map System

### ✅ Key Features

* **Hex-based grid**
* Procedurally generated **world** on new game start
* Centered around the **player's starting village**
* Each tile is **clickable**, representing:

  * A settlement/village
  * Terrain feature
  * Empty land
* World updates in **real-time**, not turn-based

### 🌐 Map Scale and Layout

* Hexagonal shaped map
* Tiles include:

  * **Player village**
  * **9 AI faction villages**
  * **Many barbarian/farm villages**
  * **Natural terrain tiles**
* **Tile types:**

  * `Interactable`: Villages, Camps, Points of Interest (POIs)
  * `Passable`: Plains, Forests, Swamps, Hills
  * `Difficult terrain`: Rivers (slow movement), Mountains (slower, possibly LOS limitations)
  * `Impassable`: Seas, Volcanoes, Chasms
  * `Special tiles`: Mystic Ruins, Magic Springs, Quest Nodes

### 🧭 Unit Traversal Rules

* Each terrain modifies:

  * Movement speed
  * Visibility
  * Encounter likelihood
* Pathfinding respects terrain types and avoids impassable tiles

---

## 🧠 AI Villages

### 🎯 Goals

* Grow autonomously
* Attack player or other AI factions
* Defend against raids
* Form allegiances (if implemented later)

### 👇 AI Village Types

* **Strategic AI (9 factions)**: Different races with agendas (Elves, Orcs, Dwarves, etc.)
* **Barbarian AI**: Simpler behavior (defend, weak attacks, generate loot)
* **Neutral/Farm villages**: Not aggressive, valuable for early conquests

---

## 👆 Map UI Features

### 📍 Centered Map View

* Scrollable/Draggable in all directions
* Tile hover tooltips (e.g., "Elven Village – Level 3", "Swamp – Movement: -1")
* Click to:

  * View tile info
  * Send units
  * Queue actions

### 🗺️ Mini-map

* Zoomed-out view
* Shows:

  * Player position
  * AI factions
  * Terrain zones
* Clickable for fast travel
* Auto-refreshes every second

---

## ⏱️ World Clock + Time Mechanics

### Real-Time World Engine

* Game runs continuously unless **paused**
* Every second triggers:

  * Resource production
  * Unit movement updates
  * AI decisions
  * Tile animations (optional)

### ⏸️ Pause Button

* Pauses all in-world updates
* Allows:

  * Reviewing map state
  * Queuing commands
  * Issuing build or attack orders

---

## 🧰 Toolbars & HUD

### 🔝 Top Resource Bar

* **Always visible**
* Displays:

  * Wood, Stone, Food, Gold, Mana, etc.
  * Population, Max cap
  * World time (HH:MM:SS)
* **Tooltips** on hover for resource generation per second
* **Auto-updated** every second

### 🔘 Bottom Toolbar

* Tabs/Buttons:

  * Build Menu
  * Troop Management
  * Diplomacy (optional)
  * Quests/Events
  * World Map Settings
  * Pause / Resume
  * System Settings
* Each tab opens modal/sub-menus

---

## 🔁 Event Queueing (During Pause)

* Any action taken while paused is **queued**
* When resumed:

  * Actions executed in order
  * Queue display (like build queue)
  * Optional: Show ETA per action (build complete in Xs)

---

## 📌 Summary: Core Requirements

| Feature              | Description                                      |
| -------------------- | ------------------------------------------------ |
| **Hex World Map**    | Procedurally generated, real-time                |
| **AI Villages**      | 9 smart + many dumb NPCs                         |
| **Tile Types**       | Interactable & non-interactable, affect movement |
| **Clickable Tiles**  | Used for interaction and commands                |
| **Mini-map**         | Zoomed out, auto-refresh, fast travel            |
| **Top Resource Bar** | With tooltips, updated every second              |
| **Bottom Toolbar**   | All game actions accessible here                 |
| **Real-Time Clock**  | Pausable, drives the world                       |
| **Decision Queue**   | Queue actions while paused                       |

---

## 🧱 Suggested Stack (Frontend)

| Area           | Suggested Stack                                |
| -------------- | ---------------------------------------------- |
| Rendering      | Phaser.js with hex tilemap                     |
| State Mgmt     | Zustand or Redux                               |
| UI/Tooltips    | React (via Phaser-React bridge or DOM overlay) |
| Timer/Clock    | setInterval-based world loop                   |
| Procedural Gen | Perlin noise or custom hex worldgen            |
| Save/Load      | LocalStorage or IndexedDB for now              |
| Performance    | Web Workers for AI or world logic if needed    |

---
