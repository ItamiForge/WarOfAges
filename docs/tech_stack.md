# War of Ages: Technical Stack & Platform Notes

## 1. Core Technologies
- **Game Engine:** Phaser.js (v3+)
  - Hex tilemap rendering for world map
  - Scene management for menus, gameplay, and overlays
- **UI Framework:** React (via Phaser-React bridge or DOM overlay)
- **State Management:** Zustand or Redux for game state, UI, and persistence
- **Build Tool:** Vite (fast dev/build, TypeScript support)
- **Language:** TypeScript (recommended for type safety)

## 2. Platform-Specific Notes
### Web (Browser/PWA)
- Use service workers for offline play
- LocalStorage/IndexedDB for save data
- Responsive design for various screen sizes
- PWA manifest for installable web app

### Windows
- Use Electron or similar for desktop packaging
- .ico icon bundle required for app and installer
- Code signing recommended for distribution
- Steamworks SDK integration for Steam features (achievements, cloud saves)

### macOS
- Electron or similar for desktop packaging
- .icns icon bundle required
- Notarization and code signing required for Gatekeeper
- Steamworks SDK for Steam features

### Steam
- Prepare all required capsule images and icons (see assets.md)
- Integrate Steamworks SDK for achievements, cloud saves, overlay
- Windows: .exe installer; macOS: .app bundle
- Test builds on both platforms for compatibility

## 3. Save/Load & Persistence
- Browser: LocalStorage/IndexedDB
- Desktop: File-based saves (user data folder)
- Steam: Cloud save integration via Steamworks

## 4. Performance & Optimization
- Use Web Workers for AI/world logic if needed
- Optimize asset loading (spritesheets, audio)
- Minimize main thread blocking in Phaser scenes

## 5. Testing & CI
- Automated builds for web, Windows, and macOS
- Use GitHub Actions or similar for CI/CD
- Manual playtesting on all target platforms

---

This file details the technical stack, platform-specific requirements, and best practices for building and deploying War of Ages across web, Windows, macOS, and Steam.
