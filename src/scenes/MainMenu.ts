import { Scene, GameObjects } from 'phaser';
import { getBGMEnabled, getGlobalFontSize, getGlobalCursor, applyGlobalCursor } from '../core/GameState';

export class MainMenu extends Scene
{
    background: GameObjects.Image;
    logo: GameObjects.Image;
    bgm: Phaser.Sound.BaseSound | null = null;
    bgmEnabled: boolean = true;

    constructor ()
    {
        super('MainMenu');
    }

    applySelectedCursor() {
        applyGlobalCursor();
    }

    create ()
    {
        this.applySelectedCursor();

        const { width, height } = this.scale;
        const fontSize = getGlobalFontSize();
        // Fill background to fit game size and aspect ratio
        this.background = this.add.image(width / 2, height / 2, 'background')
            .setDisplaySize(width, height)
            .setOrigin(0.5);

        // Small logo at bottom right (5% of width/height)
        const logoSize = Math.min(width, height) * 0.08;
        this.logo = this.add.image(width * 0.95, height * 0.95, 'logo')
            .setDisplaySize(logoSize, logoSize)
            .setOrigin(0.5);

        // Elvish-inspired font (e.g., "Uncial Antiqua", fallback to Cinzel, serif)
        const elvishFont = 'Uncial Antiqua, Cinzel, serif';
        const textStyle = {
            fontFamily: elvishFont,
            fontSize,
            color: '#f9e7b7',
            stroke: '#3e2c0a',
            strokeThickness: 6,
            align: 'center',
            shadow: {
                offsetX: 0,
                offsetY: 4,
                color: '#000',
                blur: 12,
                fill: true
            }
        };
        const buttonSpacing = 90;
        const textX = width / 2;
        const startY = height * 0.42;
        // Play Game
        const playText = this.add.text(textX, startY, 'Play Game', textStyle)
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', function() { this.setColor('#fff'); })
            .on('pointerout', function() { this.setColor(textStyle.color); })
            .on('pointerdown', () => this.scene.start('Game'));
        // Load Game
        const loadText = this.add.text(textX, startY + buttonSpacing, 'Load Game', textStyle)
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', function() { this.setColor('#fff'); })
            .on('pointerout', function() { this.setColor(textStyle.color); })
            .on('pointerdown', () => {/* TODO: Load game logic */});
        // Options
        const optionsText = this.add.text(textX, startY + buttonSpacing * 2, 'Options', textStyle)
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', function() { this.setColor('#fff'); })
            .on('pointerout', function() { this.setColor(textStyle.color); })
            .on('pointerdown', () => this.scene.start('Options'));

        // Play BGM if enabled (always try to play on create)
        this.bgmEnabled = getBGMEnabled();
        if (this.bgmEnabled) {
            if (!this.bgm) {
                this.bgm = this.sound.add('bgm', { loop: true, volume: 0.5 });
            }
            if (!this.bgm.isPlaying) {
                this.bgm.play();
            }
        }

        this.events.on('shutdown', () => {
            if (this.bgm && this.bgm.isPlaying) this.bgm.stop();
        });

        // Copyright footnote
        this.add.text(width * 0.5, height * 0.98, '\u00A9 ItamiForge', {
            fontFamily: elvishFont,
            fontSize: 20,
            color: '#e6c97b',
            align: 'center',
            stroke: '#000',
            strokeThickness: 3
        }).setOrigin(0.5, 1);
    }
}
