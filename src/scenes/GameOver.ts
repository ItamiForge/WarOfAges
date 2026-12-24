import { Scene } from 'phaser';
import { getGlobalFontSize, getGlobalCursor, applyGlobalCursor } from '../core/GameState';

export class GameOver extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    gameover_text : Phaser.GameObjects.Text;

    constructor ()
    {
        super('GameOver');
    }

    applySelectedCursor() {
        applyGlobalCursor();
    }

    create ()
    {
        this.applySelectedCursor();

        if (this.sound.get('bgm')) {
            this.sound.stopAll();
        }

        this.camera = this.cameras.main
        this.camera.setBackgroundColor(0xff0000);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.7);

        const { width, height } = this.scale;
        const elvishFont = 'Uncial Antiqua, Cinzel, serif';
        this.gameover_text = this.add.text(width / 2, height * 0.4, 'Game Over', {
            fontFamily: elvishFont,
            fontSize: 64,
            color: '#f9e7b7',
            stroke: '#3e2c0a',
            strokeThickness: 10,
            align: 'center',
            shadow: {
                offsetX: 0,
                offsetY: 4,
                color: '#000',
                blur: 16,
                fill: true
            }
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.6, 'Tap to return to Main Menu', {
            fontFamily: elvishFont,
            fontSize: 32,
            color: '#e6c97b',
            stroke: '#3e2c0a',
            strokeThickness: 6,
            align: 'center',
            shadow: {
                offsetX: 0,
                offsetY: 2,
                color: '#000',
                blur: 8,
                fill: true
            }
        }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('MainMenu');

        });
    }
}
