# War of Ages

A single-player, real-time strategy (RTS) game inspired by Tribal Wars, featuring a procedurally generated hex world, up to 10 major AI factions, and hundreds of minor NPC villages. Built with Phaser 3, TypeScript, and modern web technologies. Deployable as a browser game or desktop app (Windows/macOS) via Steam.

## Vision
Unite a fractured fantasy world by building, expanding, and conquering as you compete against dynamic AI factions and barbarians. Experience deep strategy, world exploration, and emergent events in a living, offline world.

## Tech Stack
- **Phaser 3.88.2** — Game engine (hex tilemap, scenes, input)
- **TypeScript 5.4.5** — Type safety and modern JS
- **Vite 5.3.1** — Fast dev/build tooling
- **Bun** — Package manager
- **Electron** (for desktop/Steam builds)
- **Steamworks SDK** (for achievements/cloud saves)

## Documentation
- [Ultimate Game Design Doc](docs/ultimate_design_doc.md)
- [Gameplay & Mechanics](docs/gameplay.md)
- [AI System](docs/ai_system.md)
- [Architecture & Data Flow](docs/architecture.md)
- [Data Models](docs/data_models.md)
- [UI/UX Design](docs/ui_ux.md)
- [Assets Checklist](docs/assets.md)
- [Story & Lore](docs/story_lore.md)
- [Quests & Events](docs/quests_events.md)
- [Testing & QA](docs/testing.md)
- [Localization & Accessibility](docs/localization_accessibility.md)
- [Deployment](docs/deployment.md)
- [Monetization](docs/monetization.md)

## Development Setup

1. Install dependencies:
```bash
bun install
```

2. Start development server:
```bash
bun run dev
```
The game will be available at `http://localhost:8080`

3. Create production build:
```bash
bun run build
```

## Project Structure

```
/                  # Project root
├── src/           # Source code (game logic, scenes, AI, UI)
│   ├── main.ts    # Game entry point
│   ├── ai/        # AI logic
│   ├── core/      # Game state, world clock
│   ├── map/       # Map generation
│   ├── scenes/    # Phaser scenes (Boot, Game, Menu, etc.)
│   ├── types/     # TypeScript types/interfaces
│   ├── ui/        # UI components
├── public/        # Static assets (sprites, audio, icons)
│   ├── assets/    # Game art, audio, icons
│   └── style.css  # Global styles
├── docs/          # Design docs, guides, tech notes
├── dist/          # Production build output
```

## Map Generation
The game uses procedural generation for world maps with the following features:
- Height-based terrain generation
- Biome classification
- River system generation
- Multiple environment types (water, beach, grassland, forest, mountain, snow)

## Building for Desktop & Steam
- See [deployment.md](docs/deployment.md) for packaging as a Windows/macOS app and Steam integration.
- Includes instructions for Electron, icon requirements, and Steamworks SDK setup.

## Contribution Guidelines
- Fork and branch from `main`
- Follow TypeScript and code style guidelines
- Document new features in the appropriate docs/
- Submit pull requests with clear descriptions

## Support & Feedback
- For bugs, use GitHub Issues
- For design questions, see docs/ or open a discussion

---

*War of Ages is in active development. See the docs/ folder for full design, technical, and asset documentation.*