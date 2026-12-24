// Options menu scene for user settings and customization
// -----------------------------------------------------
// Config-driven, scalable options UI. Add new options by editing the optionsConfig array.
// Each option can be a toggle, dropdown, or action button.

import { Scene } from 'phaser';
import {
    getSettings, setSettings, getGlobalFontSize, getGlobalCursor, getBGMEnabled, setBGMEnabled, getTooltipsEnabled, setTooltipsEnabled, applyGlobalCursor
} from '../core/GameState';

// Option config type
interface OptionConfig {
    key: string;
    label: string;
    type: 'toggle' | 'dropdown' | 'action';
    values?: any[];
    getValue?: () => any;
    setValue?: (v: any) => void;
    action?: () => void;
}

export class Options extends Scene {
    // Cursor options for dropdown
    cursorOptions = [
        { label: '25', file: 'assets/icons/cursors/icons8-hand-cursor-25.svg' },
        { label: '50', file: 'assets/icons/cursors/icons8-hand-cursor-50.svg' },
        { label: '75', file: 'assets/icons/cursors/icons8-hand-cursor-75.svg' }
    ];
    fontSizes = [16, 20, 24, 28, 32];

    // Theme definitions
    themes = {
        'Classic': {
            background: '#f4f4f7', // very light gray
            text: '#232323',      // almost black
            accent: '#3e7cb6',    // blue accent
            box: 0xffffff         // white box
        },
        'Dark': {
            background: '#181c22',
            text: '#e0e6ed',
            accent: '#3e7cb6',
            box: 0x23272e
        },
        'Emerald': {
            background: '#eafaf1', // soft green
            text: '#1a3c34',
            accent: '#2ecc71',
            box: 0xd4f5e9
        },
        'Sandstone': {
            background: '#f7f3e9', // warm sand
            text: '#5a4632',
            accent: '#e6b07a',
            box: 0xf2e3c6
        },
        'Blue': {
            background: '#b3d0ff', // blue screen
            text: '#0a1a2f',
            accent: '#2563eb',
            box: 0xe3eafc
        }
    };

    // Config array for all options
    optionsConfig: OptionConfig[] = [
        {
            key: 'fontSize',
            label: 'Font Size',
            type: 'dropdown',
            values: [16, 20, 24, 28, 32],
            getValue: () => getGlobalFontSize(),
            setValue: (v: number) => setSettings({ fontSize: v })
        },
        {
            key: 'cursor',
            label: 'Cursor Size',
            type: 'dropdown',
            values: this.cursorOptions.map(opt => opt.label),
            getValue: () => {
                const current = getGlobalCursor();
                const found = this.cursorOptions.find(opt => opt.file === current);
                return found ? found.label : '25';
            },
            setValue: (label: string) => {
                const found = this.cursorOptions.find(opt => opt.label === label);
                if (found) {
                    setSettings({ cursor: found.file });
                    applyGlobalCursor();
                }
            }
        },
        {
            key: 'bgm',
            label: 'Background Music',
            type: 'toggle',
            getValue: () => getBGMEnabled(),
            setValue: (v: boolean) => {
                setBGMEnabled(v);
                if (v) {
                    this.playBGM();
                } else {
                    this.stopBGM();
                }
            }
        },
        {
            key: 'tooltips',
            label: 'Tooltips',
            type: 'toggle',
            getValue: () => getTooltipsEnabled(),
            setValue: (v: boolean) => setTooltipsEnabled(v)
        },
        {
            key: 'resetSize',
            label: 'Reset Game Size',
            type: 'action',
            action: () => window.dispatchEvent(new Event('resize'))
        },
        {
            key: 'resetSettings',
            label: 'Reset All Settings',
            type: 'action',
            action: () => {
                localStorage.removeItem('woa_settings');
                this.scene.restart();
            }
        },
        {
            key: 'highContrast',
            label: 'High Contrast Mode',
            type: 'toggle',
            getValue: () => getSettings().highContrast || false,
            setValue: (v: boolean) => setSettings({ highContrast: v })
        },
        {
            key: 'dyslexiaFont',
            label: 'Dyslexia-Friendly Font',
            type: 'toggle',
            getValue: () => getSettings().dyslexiaFont || false,
            setValue: (v: boolean) => setSettings({ dyslexiaFont: v })
        },
        {
            key: 'theme',
            label: 'Theme',
            type: 'dropdown',
            values: ['Classic', 'Dark', 'Emerald', 'Sandstone', 'Blue'],
            getValue: () => getSettings().theme || 'Classic',
            setValue: (v: string) => setSettings({ theme: v })
        }
    ];

    bgm: Phaser.Sound.BaseSound | null = null;

    // Track box position/size in settings
    boxState = {
        x: 0.2, // percent of width
        y: 0.15,
        w: 0.6,
        h: 0.7
    };

    constructor() {
        super('Options');
    }

    async create() {
        console.log('[Options] create() called');
        // Wait for web fonts to be loaded before rendering text
        if (document.fonts && document.fonts.status !== 'loaded') {
            console.log('[Options] Waiting for fonts to load...');
            await document.fonts.ready;
            console.log('[Options] Fonts loaded');
        }

        const { width, height } = this.scale;
        console.log('[Options] width, height:', width, height);

        // Apply theme
        const themeName = getSettings().theme || 'Classic';
        let theme = this.themes[themeName as keyof typeof this.themes];
        if (!theme) {
            theme = this.themes['Classic'];
        }
        this.cameras.main.setBackgroundColor(theme.background);

        // Load box state from settings if present
        const settings = getSettings();
        if (settings.optionsBox) {
            this.boxState = { ...this.boxState, ...settings.optionsBox };
        }
        let boxW = width * this.boxState.w;
        let boxH = height * this.boxState.h;
        let boxX = width * this.boxState.x;
        let boxY = height * this.boxState.y;
        const box = this.add.rectangle(boxX, boxY, boxW, boxH, theme.box, 0.97).setOrigin(0);
        box.setStrokeStyle(4, 0x8d775f);
        box.setInteractive({ draggable: true });

        // Drag logic
        box.on('drag', (_pointer: any, dragX: number, dragY: number) => {
            box.x = dragX;
            box.y = dragY;
            this.boxState.x = box.x / this.scale.width;
            this.boxState.y = box.y / this.scale.height;
            setSettings({ optionsBox: this.boxState });
        });

        // Resize handle (bottom-right corner)
        const handle = this.add.rectangle(boxX + boxW - 16, boxY + boxH - 16, 24, 24, 0x8d775f, 0.7).setOrigin(0);
        handle.setInteractive({ draggable: true });
        handle.on('drag', (_pointer: any, dragX: number, dragY: number) => {
            const minW = 200, minH = 200;
            let newW = Math.max(minW, dragX - box.x + 16);
            let newH = Math.max(minH, dragY - box.y + 16);
            box.width = newW;
            box.height = newH;
            handle.x = box.x + newW - 16;
            handle.y = box.y + newH - 16;
            this.boxState.w = newW / this.scale.width;
            this.boxState.h = newH / this.scale.height;
            setSettings({ optionsBox: this.boxState });
        });

        const flexGap = boxH / (this.optionsConfig.length + 4);
        let flexY = boxY + flexGap;
        const fontSize = getGlobalFontSize();
        const labelStyle = {
            fontFamily: 'Uncial Antiqua, Cinzel, serif',
            fontSize,
            color: theme.text,
            stroke: theme.accent,
            strokeThickness: 2,
            align: 'center',
        };
        // Title
        this.add.text(width / 2, flexY, 'Options', {
            ...labelStyle,
            fontSize: fontSize + 12,
            fontStyle: 'bold',
        }).setOrigin(0.5);
        flexY += flexGap * 1.2;
        // Render all options from config
        this.optionsConfig.forEach(opt => {
            if (opt.type === 'dropdown') {
                let idx = opt.values!.indexOf(opt.getValue!());
                if (idx === -1) idx = 0;
                const label = this.add.text(width / 2, flexY, `${opt.label}: ${opt.values![idx]}`, labelStyle)
                    .setOrigin(0.5)
                    .setInteractive({ useHandCursor: true })
                    .on('pointerover', function(this: Phaser.GameObjects.Text) { this.setColor('#fff'); })
                    .on('pointerout', function(this: Phaser.GameObjects.Text) { this.setColor(labelStyle.color); })
                    .on('pointerdown', () => {
                        idx = (idx + 1) % opt.values!.length;
                        opt.setValue!(opt.values![idx]);
                        label.setText(`${opt.label}: ${opt.values![idx]}`);
                        if (opt.key === 'fontSize' || opt.key === 'theme') this.scene.restart();
                    });
            } else if (opt.type === 'toggle') {
                let value = !!opt.getValue!();
                const label = this.add.text(width / 2, flexY, `[${value ? 'X' : ' '}] ${opt.label}`, labelStyle)
                    .setOrigin(0.5)
                    .setInteractive({ useHandCursor: true })
                    .on('pointerover', function(this: Phaser.GameObjects.Text) { this.setColor('#fff'); })
                    .on('pointerout', function(this: Phaser.GameObjects.Text) { this.setColor(labelStyle.color); })
                    .on('pointerdown', () => {
                        value = !value;
                        opt.setValue!(value);
                        label.setText(`[${value ? 'X' : ' '}] ${opt.label}`);
                    });
            } else if (opt.type === 'action') {
                this.add.text(width / 2, flexY, opt.label, labelStyle)
                    .setOrigin(0.5)
                    .setInteractive({ useHandCursor: true })
                    .on('pointerover', function(this: Phaser.GameObjects.Text) { this.setColor('#fff'); })
                    .on('pointerout', function(this: Phaser.GameObjects.Text) { this.setColor(labelStyle.color); })
                    .on('pointerdown', () => opt.action!());
            }
            flexY += flexGap;
        });
        // Theme preview box
        this.add.rectangle(width / 2 + 180, boxY + flexGap * 2.2, 48, 48, theme.box, 0.9).setOrigin(0.5);
        this.add.text(width / 2 + 180, boxY + flexGap * 2.2, themeName, {
            fontFamily: 'Uncial Antiqua, Cinzel, serif',
            fontSize: 12,
            color: theme.text,
            align: 'center',
        }).setOrigin(0.5);
        // Back button
        this.add.text(width / 2, boxY + boxH - flexGap * 0.7, 'Back', {
            ...labelStyle,
            fontSize: fontSize,
            color: theme.accent,
            stroke: theme.text,
            strokeThickness: 4,
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .on('pointerover', function(this: Phaser.GameObjects.Text) { this.setColor('#fff'); })
        .on('pointerout', function(this: Phaser.GameObjects.Text) { this.setColor(theme.accent); })
        .on('pointerdown', () => {
            if (this.bgm && this.bgm.isPlaying) this.bgm.stop();
            this.scene.stop();
            this.scene.start('MainMenu');
        });
        // Citations button
        this.add.text(width / 2, boxY + boxH - flexGap * 1.5, 'View Citations', {
            ...labelStyle,
            fontSize: fontSize - 2,
            color: theme.accent,
            stroke: theme.text,
            strokeThickness: 2,
        }).setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .on('pointerover', function(this: Phaser.GameObjects.Text) { this.setColor('#fff'); })
        .on('pointerout', function(this: Phaser.GameObjects.Text) { this.setColor(theme.accent); })
        .on('pointerdown', () => {
            this.scene.launch('Citations');
        });
        // Play BGM if enabled
        if (getBGMEnabled()) {
            this.playBGM();
        }
    }
    playBGM() {
        if (!this.bgm) {
            this.bgm = this.sound.add('bgm', { loop: true, volume: 0.5 });
        }
        if (!this.bgm.isPlaying) {
            this.bgm.play();
        }
    }
    stopBGM() {
        if (this.bgm && this.bgm.isPlaying) {
            this.bgm.stop();
        }
    }
}
