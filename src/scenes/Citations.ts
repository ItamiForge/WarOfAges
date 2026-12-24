import { Scene } from 'phaser';

export class Citations extends Scene {
    constructor() {
        super('Citations');
    }

    async create() {
        const { width, height } = this.scale;
        this.cameras.main.setBackgroundColor('#f4f4f7');
        const fontFamily = 'Uncial Antiqua, Cinzel, serif';
        const fontSize = 20;
        const accent = '#3e7cb6';
        const textColor = '#232323';
        // Title
        this.add.text(width / 2, 40, 'Citations', {
            fontFamily,
            fontSize: fontSize + 10,
            color: accent,
            fontStyle: 'bold',
            align: 'center',
            stroke: textColor,
            strokeThickness: 3,
        }).setOrigin(0.5);
        // Fetch citations
        let citations: any[] = [];
        try {
            const res = await fetch('docs/citations.json');
            citations = await res.json();
        } catch {
            this.add.text(width / 2, height / 2, 'Could not load citations.', {
                fontFamily,
                fontSize,
                color: '#b00',
                align: 'center',
            }).setOrigin(0.5);
            return;
        }
        // Scrollable area
        const margin = 60;
        const itemHeight = fontSize * 2.2;
        const startY = margin + 60;
        const group = this.add.group();
        citations.forEach((entry, i) => {
            const y = startY + i * itemHeight;
            const text = `${entry.name} by ${entry.author}\n${entry.url}`;
            const t = this.add.text(width / 2, y, text, {
                fontFamily,
                fontSize,
                color: textColor,
                align: 'center',
                wordWrap: { width: width - 2 * margin },
            }).setOrigin(0.5, 0);
            t.setInteractive({ useHandCursor: true })
                .on('pointerdown', () => window.open(entry.url, '_blank'));
            group.add(t);
        });
        // Simple scroll with mouse wheel
        this.input.on('wheel', (_pointer: any, _gameObjects: any, _dx: any, dy: number) => {
            group.incY(-dy * 0.5);
        });
        // Back button
        this.add.text(width / 2, height - margin, 'Back', {
            fontFamily,
            fontSize: fontSize + 2,
            color: accent,
            stroke: textColor,
            strokeThickness: 3,
        }).setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .on('pointerover', function(this: Phaser.GameObjects.Text) { this.setColor('#fff'); })
        .on('pointerout', function(this: Phaser.GameObjects.Text) { this.setColor(accent); })
        .on('pointerdown', () => {
            this.scene.stop();
        });
    }
}
