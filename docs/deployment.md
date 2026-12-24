# War of Ages: Deployment & Distribution Guide

## 1. Web (Browser/PWA)
- Build with Vite for optimized static output
- Ensure service worker and manifest.json for PWA support
- Test offline play and save/load via LocalStorage/IndexedDB
- Deploy to Vercel, Netlify, or similar (auto-deploy from GitHub recommended)
- Validate all favicon and icon sizes (see assets.md)

## 2. Windows Desktop
- Use Electron (or similar) to package Phaser.js app as a .exe
- Bundle .ico file with all required icon sizes
- Set up installer (NSIS, Inno Setup, or Electron-builder)
- Code sign executable for Windows SmartScreen
- Test on Windows 10/11 for compatibility
- For Steam: Integrate Steamworks SDK, prepare .exe and all Steam capsule images

## 3. macOS Desktop
- Use Electron (or similar) to package as a .app bundle
- Bundle .icns file with all required icon sizes
- Notarize and code sign app for Gatekeeper
- Test on latest macOS versions (Intel and Apple Silicon if possible)
- For Steam: Integrate Steamworks SDK, prepare .app and all Steam capsule images

## 4. Steam Deployment
- Set up Steamworks developer account and app page
- Prepare all required promotional images (see assets.md)
- Integrate Steamworks SDK for achievements, cloud saves, overlay
- Upload Windows .exe and macOS .app builds
- Configure depots and platform-specific settings
- Test Steam overlay, achievements, and cloud saves on both platforms

## 5. Itch.io Deployment
- Prepare web build (zip), Windows .exe, and macOS .app
- Upload to Itch.io with required cover images and banners
- Fill out game page with description, screenshots, and credits

## 6. General Checklist
- [ ] All icons and splash screens included
- [ ] Save/load tested on all platforms
- [ ] Audio and fonts properly licensed and credited
- [ ] Platform-specific bugs resolved
- [ ] Manual and automated tests passed

---

This file provides step-by-step deployment instructions for web, Windows, macOS, Steam, and Itch.io, including all platform-specific requirements for War of Ages.
