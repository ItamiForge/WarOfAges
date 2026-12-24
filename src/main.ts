// --- WAR OF AGES FOUNDATION ---
// The following structure is recommended for scalability and modularity:
// src/
//   core/        // Game logic, state, persistence
//   ai/          // AI logic
//   map/         // Map generation and management
//   ui/          // UI components
//   types/       // Shared TypeScript types/interfaces
//   scenes/      // Phaser scenes (already present)
//
// Next steps:
// 1. Implement map generation and village placement in map/.
// 2. Add core game state and save/load logic in core/.
// 3. Add AI logic in ai/.
// 4. Add UI components in ui/.
// 5. Use types/ for shared interfaces.
//
// Scenes are registered below. Import logic from the above modules into scenes as needed.

import { Boot } from './scenes/Boot';
import { Game as MainGame } from './scenes/Game';
import { GameOver } from './scenes/GameOver';
import { MainMenu } from './scenes/MainMenu';
import { Preloader } from './scenes/Preloader';
import { Options } from './scenes/Options';
import { Citations } from './scenes/Citations';

import { Game, Types } from "phaser";

function getGameSize() {
    // bg.png is 1536x1034 (width:height)
    const bgWidth = 1536;
    const bgHeight = 1034;
    const aspect = bgWidth / bgHeight;
    const winW = window.innerWidth;
    const winH = window.innerHeight;
    // Always fit height, scale width to maintain aspect
    let height = winH;
    let width = Math.round(height * aspect);
    // If width is less than 75% of window width, increase width (and height) to fit
    if (width < winW * 0.75) {
        width = Math.round(winW * 0.75);
        height = Math.round(width / aspect);
    }
    // If width exceeds window width, clamp to window width
    if (width > winW) {
        width = winW;
        height = Math.round(width / aspect);
    }
    return { width, height };
}

const { width, height } = getGameSize();

const config: Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width,
    height,
    parent: 'game-container',
    backgroundColor: '#028af8',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [
        Boot,
        Preloader,
        MainMenu,
        Options,
        MainGame,
        GameOver,
        Citations
    ]
};

const game = new Game(config);

window.addEventListener('resize', () => {
    const { width, height } = getGameSize();
    game.scale.resize(width, height);
});

export default game;
