// --- ResourceBar.ts ---
// UI component for displaying resources
import type { ResourceSet } from '../core/GameState';
import { getGlobalFontSize } from '../core/GameState';

export class ResourceBar {
    scene: Phaser.Scene;
    resources: ResourceSet;
    textObj: Phaser.GameObjects.Text;
    constructor(scene: Phaser.Scene, resources: ResourceSet) {
        this.scene = scene;
        this.resources = resources;
        const fontSize = getGlobalFontSize();
        this.textObj = scene.add.text(10, 10, this.getText(), {
            font: `${fontSize}px Uncial Antiqua, Cinzel, serif`,
            color: '#f9e7b7',
            stroke: '#3e2c0a',
            strokeThickness: 4,
            shadow: {
                offsetX: 0,
                offsetY: 2,
                color: '#000',
                blur: 8,
                fill: true
            },
            backgroundColor: 'rgba(40,32,16,0.7)',
            padding: { x: 12, y: 6 }
        });
    }
    update(resources: ResourceSet) {
        this.resources = resources;
        this.textObj.setText(this.getText());
    }
    getText() {
        return `Wood: ${this.resources.wood}  Clay: ${this.resources.clay}  Iron: ${this.resources.iron}`;
    }
}
