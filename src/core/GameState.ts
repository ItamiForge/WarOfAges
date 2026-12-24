// Core game state and persistence logic for War of Ages
// -----------------------------------------------------
// This file defines all persistent and global state for the game, including:
// - Resource and village types
// - Global settings (font size, cursor, BGM, tooltips)
// - Utility functions for settings and state
// - Save/load logic

// Resource amounts for a village
export interface ResourceSet {
    wood: number;
    clay: number;
    iron: number;
}

// Village definition (player, AI, or barbarian)
export interface Village {
    id: string;
    name: string;
    x: number;
    y: number;
    owner: 'player' | 'ai' | 'barbarian';
    resources: ResourceSet;
    population: number;
    buildings: Record<string, number>; // building name -> level
}

// Top-level game state (all villages, last save time)
export interface GameState {
    playerVillages: Village[];
    aiVillages: Village[];
    barbarianVillages: Village[];
    lastSaved: number;
}

// All user-modifiable global settings
export interface GlobalSettings {
    fontSize: number; // px
    cursor: string; // SVG/PNG path
    bgmEnabled: boolean;
    tooltipsEnabled: boolean;
    theme?: string;
    highContrast?: boolean;
    dyslexiaFont?: boolean;
    optionsBox?: { x: number; y: number; w: number; h: number };
}

// Default settings for new users
const DEFAULT_SETTINGS: GlobalSettings = {
    fontSize: 20,
    cursor: 'assets/icons/cursors/icons8-hand-cursor-25.svg',
    bgmEnabled: true,
    tooltipsEnabled: true,
    theme: 'Classic',
    highContrast: false,
    dyslexiaFont: false,
    optionsBox: { x: 0.2, y: 0.15, w: 0.6, h: 0.7 }
};

// Get all global settings (merged with defaults)
export function getSettings(): GlobalSettings {
    const raw = localStorage.getItem('woa_settings');
    if (!raw) return { ...DEFAULT_SETTINGS };
    try {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

// Update one or more global settings
export function setSettings(settings: Partial<GlobalSettings>) {
    const current = getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem('woa_settings', JSON.stringify(updated));
}

// Utility getters/setters for each setting
export function getGlobalFontSize(): number {
    return getSettings().fontSize;
}
export function getGlobalCursor(): string {
    return getSettings().cursor;
}

// Update the cursor for all interactive elements
export function applyGlobalCursor(): void {
    const cursor = getGlobalCursor();
    console.log('[applyGlobalCursor] Setting --woa-cursor to', cursor);
    // Set CSS variable for global cursor
    document.documentElement.style.setProperty('--woa-cursor', `url('${cursor}') 0 0, pointer`);
    // Remove direct style.cursor assignments so CSS variable is used everywhere
    // (If needed, you can force a redraw by toggling a class or similar, but this is usually enough)
}

export function getBGMEnabled(): boolean {
    return getSettings().bgmEnabled;
}
export function setBGMEnabled(enabled: boolean) {
    setSettings({ bgmEnabled: enabled });
}
export function getTooltipsEnabled(): boolean {
    return getSettings().tooltipsEnabled;
}
export function setTooltipsEnabled(enabled: boolean) {
    setSettings({ tooltipsEnabled: enabled });
}

// Save/load game state
export class SaveManager {
    static save(state: GameState) {
        localStorage.setItem('woa_gamestate', JSON.stringify(state));
    }
    static load(): GameState | null {
        const data = localStorage.getItem('woa_gamestate');
        return data ? JSON.parse(data) : null;
    }
}
