import { Scene } from 'phaser';
import { generateMap, MapConfig } from '../map/MapGenerator';
import { ResourceBar } from '../ui/ResourceBar';
import { SaveManager, GameState, getGlobalFontSize, getGlobalCursor, applyGlobalCursor } from '../core/GameState';

export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    msg_text : Phaser.GameObjects.Text;
    resourceBar: ResourceBar;
    gameState: GameState;
    villageSprites: Phaser.GameObjects.Arc[] = [];
    selectedVillage: { sprite: Phaser.GameObjects.Arc, data: any } | null = null;
    infoPanel: Phaser.GameObjects.Text | null = null;
    resourceProductionTimer: Phaser.Time.TimerEvent;
    buildingPanel: Phaser.GameObjects.Container | null = null;
    attackPanel: Phaser.GameObjects.Container | null = null;
    marketPanel: Phaser.GameObjects.Container | null = null;
    aiActionTimer: Phaser.Time.TimerEvent;

    mapWidth = 15; // Number of hexes horizontally
    mapHeight = 12; // Number of hexes vertically
    tileWidth = 64; // Match spritesheet
    tileHeight = 56; // Match spritesheet
    worldMapData: number[][] = [];

    constructor ()
    {
        super('Game');
    }

    applySelectedCursor() {
        applyGlobalCursor();
    }

    preload() {
        // Load the hex tile spritesheet (placeholder path and dimensions)
        this.load.spritesheet('hexTiles', 'assets/hexagon_spritesheet.png', {
            frameWidth: 64, // TODO: Set to your actual tile width
            frameHeight: 56 // TODO: Set to your actual tile height
        });
        this.load.image('map_wireframe', 'assets/Game Map UI Wireframe May 13 2025.png');
    }

    create ()
    {
        // Set the custom SVG cursor for the game canvas only (professional Phaser approach)
        this.input.setDefaultCursor('url("/assets/icons/cursors/icons8-hand-cursor-50.svg") 0 0, pointer');

        this.applySelectedCursor();

        const { width, height } = this.scale;
        // Fill background to fit game size and aspect ratio
        this.background = this.add.image(width / 2, height / 2, 'background')
            .setDisplaySize(width, height)
            .setOrigin(0.5);

        // --- HEX MAP RENDERING FOUNDATION ---
        // Remove the wireframe placeholder. Render a test hex map using the spritesheet.
        this.renderHexMap();

        // --- UI COMPONENT PLACEHOLDERS ---
        // TODO: Add resource bar, info panel, etc.
        // Example: this.addResourceBar();
        // Example: this.addInfoPanel();

        // --- TOP RIGHT ICONS ---
        // Save Game icon (💾)
        const saveIcon = this.add.text(width - 80, 20, '💾', {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#fff',
            backgroundColor: '#222',
            padding: { x: 8, y: 4 },
        })
        .setOrigin(0.5, 0)
        .setInteractive({ useHandCursor: true })
        .setDepth(100)
        .on('pointerdown', () => {
            SaveManager.save(this.gameState);
            saveIcon.setText('✅');
            this.time.delayedCall(800, () => saveIcon.setText('💾'));
        });
        // Return to Menu icon (🏠)
        const menuIcon = this.add.text(width - 40, 20, '🏠', {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#fff',
            backgroundColor: '#222',
            padding: { x: 8, y: 4 },
        })
        .setOrigin(0.5, 0)
        .setInteractive({ useHandCursor: true })
        .setDepth(100)
        .on('pointerdown', () => {
            this.scene.stop('Game');
            this.scene.start('MainMenu');
        });
    }

    initializeWorldMap() {
        // For now, fill with random tile types (0-8)
        for (let y = 0; y < this.mapHeight; y++) {
            this.worldMapData[y] = [];
            for (let x = 0; x < this.mapWidth; x++) {
                this.worldMapData[y][x] = Phaser.Math.Between(0, 8);
            }
        }
    }

    renderHexMap() {
        this.initializeWorldMap();
        for (let y = 0; y < this.mapHeight; y++) {
            for (let x = 0; x < this.mapWidth; x++) {
                const tileType = this.worldMapData[y][x];
                // Flat-topped hex math
                const isoX = x * this.tileWidth * 0.75 + 80; // 80px margin
                const isoY = y * this.tileHeight + (x % 2) * (this.tileHeight / 2) + 60; // 60px margin
                this.add.sprite(isoX, isoY, 'hexTiles', tileType).setOrigin(0, 0);
            }
        }
    }

    produceResources() {
        // Player villages
        this.gameState.playerVillages.forEach(village => {
            const prod = this.getProductionRates(village);
            village.resources.wood += prod.wood;
            village.resources.clay += prod.clay;
            village.resources.iron += prod.iron;
            // Clamp to max storage (for now, 1000)
            village.resources.wood = Math.min(village.resources.wood, 1000);
            village.resources.clay = Math.min(village.resources.clay, 1000);
            village.resources.iron = Math.min(village.resources.iron, 1000);
        });
        // AI villages
        this.gameState.aiVillages.forEach(village => {
            const prod = this.getProductionRates(village);
            village.resources.wood += prod.wood;
            village.resources.clay += prod.clay;
            village.resources.iron += prod.iron;
            village.resources.wood = Math.min(village.resources.wood, 1000);
            village.resources.clay = Math.min(village.resources.clay, 1000);
            village.resources.iron = Math.min(village.resources.iron, 1000);
        });
        // Barbarian villages
        this.gameState.barbarianVillages.forEach(village => {
            const prod = this.getProductionRates(village);
            village.resources.wood += prod.wood;
            village.resources.clay += prod.clay;
            village.resources.iron += prod.iron;
            village.resources.wood = Math.min(village.resources.wood, 1000);
            village.resources.clay = Math.min(village.resources.clay, 1000);
            village.resources.iron = Math.min(village.resources.iron, 1000);
        });
        // Update resource bar for player
        this.resourceBar.update(this.gameState.playerVillages[0].resources);
        // If info panel is open for a village, update it
        if (this.selectedVillage && this.infoPanel) {
            const v = this.selectedVillage.data;
            this.infoPanel.setText(
                `Name: ${v.name}\nOwner: ${v.owner}\nPop: ${v.population}\nWood: ${v.resources.wood}\nClay: ${v.resources.clay}\nIron: ${v.resources.iron}`
            );
        }
    }

    runAIActions() {
        // AI villages gather resources and upgrade buildings
        this.gameState.aiVillages.forEach(village => {
            // Gather resources
            const prod = this.getProductionRates(village);
            village.resources.wood += prod.wood;
            village.resources.clay += prod.clay;
            village.resources.iron += prod.iron;
            village.resources.wood = Math.min(village.resources.wood, 1000);
            village.resources.clay = Math.min(village.resources.clay, 1000);
            village.resources.iron = Math.min(village.resources.iron, 1000);
            // Randomly upgrade a building if enough resources
            const buildings = ['lumber_mill', 'clay_pit', 'iron_mine'];
            const b = buildings[Math.floor(Math.random() * buildings.length)];
            const cost = { wood: 50, clay: 50, iron: 50 };
            if (village.resources.wood >= cost.wood && village.resources.clay >= cost.clay && village.resources.iron >= cost.iron) {
                village.resources.wood -= cost.wood;
                village.resources.clay -= cost.clay;
                village.resources.iron -= cost.iron;
                if (!village.buildings[b]) village.buildings[b] = 1;
                else village.buildings[b]++;
            }
            // Occasionally attack a random player or barbarian village
            if (Math.random() < 0.02) {
                const targets = [...this.gameState.playerVillages, ...this.gameState.barbarianVillages];
                if (targets.length > 0) {
                    const target = targets[Math.floor(Math.random() * targets.length)];
                    this.resolveAttack(village, target);
                }
            }
        });
    }

    getProductionRates(village: any) {
        // Simple production: base + building bonus
        const base = { wood: 5, clay: 3, iron: 2 };
        const buildings = village.buildings || {};
        // Each level of lumber mill, clay pit, iron mine adds +2, +1.5, +1 per level
        return {
            wood: base.wood + 2 * (buildings['lumber_mill'] || 0),
            clay: base.clay + 1.5 * (buildings['clay_pit'] || 0),
            iron: base.iron + 1 * (buildings['iron_mine'] || 0)
        };
    }

    selectVillage(sprite: Phaser.GameObjects.Arc, data: any) {
        if (this.selectedVillage) {
            this.selectedVillage.sprite.setStrokeStyle(2, 0x222222);
            if (this.infoPanel) this.infoPanel.destroy();
            if (this.buildingPanel) this.buildingPanel.destroy();
            if (this.attackPanel) this.attackPanel.destroy();
            if (this.marketPanel) this.marketPanel.destroy();
        }
        sprite.setStrokeStyle(4, 0xffff00);
        this.selectedVillage = { sprite, data };
        // Show info panel
        const fontSize = getGlobalFontSize();
        const labelStyle = {
            fontFamily: 'Uncial Antiqua, Cinzel, serif',
            fontSize,
            color: '#f9e7b7',
            stroke: '#3e2c0a',
            strokeThickness: 3,
            backgroundColor: 'rgba(40,32,16,0.85)',
            padding: { x: 10, y: 6 },
            shadow: {
                offsetX: 0,
                offsetY: 2,
                color: '#000',
                blur: 8,
                fill: true
            }
        };
        this.infoPanel = this.add.text(
            sprite.x + 20,
            sprite.y - 20,
            `Name: ${data.name}\nOwner: ${data.owner}\nPop: ${data.population}\nWood: ${data.resources.wood}\nClay: ${data.resources.clay}\nIron: ${data.resources.iron}`,
            labelStyle
        ).setDepth(10);
        // Show building panel for player villages only
        if (data.owner === 'player') {
            this.showBuildingPanel(sprite.x + 20, sprite.y + 80, data);
            // Show market panel if player has more than one village
            if (this.gameState.playerVillages.length > 1) {
                this.showMarketPanel(sprite.x + 260, sprite.y + 80, data);
            }
        } else if (this.gameState.playerVillages.length > 0 && data.owner !== 'player') {
            // Show attack panel if a non-player village is selected
            this.showAttackPanel(sprite.x + 20, sprite.y + 80, data);
        }
    }

    showBuildingPanel(x: number, y: number, village: any) {
        if (this.buildingPanel) this.buildingPanel.destroy();
        const panel = this.add.container(x, y);
        const bg = this.add.rectangle(0, 0, 220, 140, 0x222222, 0.95).setOrigin(0);
        panel.add(bg);
        const fontSize = getGlobalFontSize();
        const labelStyle = {
            fontFamily: 'Uncial Antiqua, Cinzel, serif',
            fontSize,
            color: '#f9e7b7',
            stroke: '#3e2c0a',
            strokeThickness: 2,
            shadow: {
                offsetX: 0,
                offsetY: 2,
                color: '#000',
                blur: 6,
                fill: true
            }
        };
        const buildings = [
            { key: 'lumber_mill', label: 'Lumber Mill', cost: { wood: 50, clay: 30, iron: 20 } },
            { key: 'clay_pit', label: 'Clay Pit', cost: { wood: 30, clay: 50, iron: 20 } },
            { key: 'iron_mine', label: 'Iron Mine', cost: { wood: 20, clay: 30, iron: 50 } },
            { key: 'storage', label: 'Storage', cost: { wood: 60, clay: 60, iron: 60 } },
            { key: 'hq', label: 'Headquarters', cost: { wood: 100, clay: 100, iron: 100 } }
        ];
        buildings.forEach((b, i) => {
            const level = village.buildings[b.key] || 0;
            const txt = this.add.text(10, 10 + i * 25, `${b.label} (Lv.${level})`, labelStyle);
            panel.add(txt);
            const btn = this.add.text(140, 10 + i * 25, 'Upgrade', {
                ...labelStyle,
                fontSize: fontSize - 1,
                color: '#b6ffb6',
                backgroundColor: 'rgba(32,64,32,0.7)',
                padding: { x: 6, y: 2 }
            })
                .setInteractive({ useHandCursor: true })
                .on('pointerdown', () => {
                    if (this.canUpgradeBuilding(village, b.key, b.cost)) {
                        this.upgradeBuilding(village, b.key, b.cost);
                        txt.setText(`${b.label} (Lv.${village.buildings[b.key]})`);
                        this.resourceBar.update(village.resources);
                    } else {
                        btn.setColor('#f00');
                        this.time.delayedCall(500, () => btn.setColor('#b6ffb6'));
                    }
                });
            panel.add(btn);
        });
        this.buildingPanel = panel;
    }

    showMarketPanel(x: number, y: number, fromVillage: any) {
        if (this.marketPanel) this.marketPanel.destroy();
        const panel = this.add.container(x, y);
        const bg = this.add.rectangle(0, 0, 260, 180, 0x223344, 0.97).setOrigin(0);
        panel.add(bg);
        const fontSize = getGlobalFontSize();
        const labelStyle = {
            fontFamily: 'Uncial Antiqua, Cinzel, serif',
            fontSize: fontSize - 2,
            color: '#f9e7b7',
            stroke: '#3e2c0a',
            strokeThickness: 2,
            shadow: {
                offsetX: 0,
                offsetY: 2,
                color: '#000',
                blur: 6,
                fill: true
            }
        };
        const title = this.add.text(10, 10, 'Market: Send Resources', labelStyle);
        panel.add(title);
        // Dropdown for target village
        const targets = this.gameState.playerVillages.filter(v => v.id !== fromVillage.id);
        let selectedTarget = targets[0];
        const dropdown = this.add.text(10, 40, `To: ${selectedTarget ? selectedTarget.name : 'None'}`,
            { ...labelStyle, color: '#b6e7ff', backgroundColor: '#111', padding: { x: 6, y: 2 } })
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                // Cycle through targets
                const idx = targets.indexOf(selectedTarget);
                selectedTarget = targets[(idx + 1) % targets.length];
                dropdown.setText(`To: ${selectedTarget.name}`);
            });
        panel.add(dropdown);
        // Input fields for resources (simple text for now)
        let sendWood = 0, sendClay = 0, sendIron = 0;
        const woodText = this.add.text(10, 70, 'Wood: 0', labelStyle)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                sendWood = Math.min(fromVillage.resources.wood, sendWood + 10);
                woodText.setText(`Wood: ${sendWood}`);
            });
        panel.add(woodText);
        const clayText = this.add.text(90, 70, 'Clay: 0', labelStyle)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                sendClay = Math.min(fromVillage.resources.clay, sendClay + 10);
                clayText.setText(`Clay: ${sendClay}`);
            });
        panel.add(clayText);
        const ironText = this.add.text(170, 70, 'Iron: 0', labelStyle)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                sendIron = Math.min(fromVillage.resources.iron, sendIron + 10);
                ironText.setText(`Iron: ${sendIron}`);
            });
        panel.add(ironText);
        // Send button
        const sendBtn = this.add.text(10, 120, 'Send', { ...labelStyle, color: '#b6ffb6', backgroundColor: '#333', padding: { x: 12, y: 4 } })
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                if (selectedTarget && (sendWood > 0 || sendClay > 0 || sendIron > 0)) {
                    fromVillage.resources.wood -= sendWood;
                    fromVillage.resources.clay -= sendClay;
                    fromVillage.resources.iron -= sendIron;
                    selectedTarget.resources.wood += sendWood;
                    selectedTarget.resources.clay += sendClay;
                    selectedTarget.resources.iron += sendIron;
                    this.resourceBar.update(fromVillage.resources);
                    sendBtn.setText('Sent!');
                    sendBtn.disableInteractive();
                    this.time.delayedCall(1000, () => {
                        if (this.marketPanel) this.marketPanel.destroy();
                    });
                }
            });
        panel.add(sendBtn);
        this.marketPanel = panel;
    }

    showAttackPanel(x: number, y: number, targetVillage: any) {
        if (this.attackPanel) this.attackPanel.destroy();
        const panel = this.add.container(x, y);
        const bg = this.add.rectangle(0, 0, 200, 80, 0x330000, 0.95).setOrigin(0);
        panel.add(bg);
        const fontSize = getGlobalFontSize();
        const labelStyle = {
            fontFamily: 'Uncial Antiqua, Cinzel, serif',
            fontSize: fontSize - 2,
            color: '#f9e7b7',
            stroke: '#3e2c0a',
            strokeThickness: 2,
            shadow: {
                offsetX: 0,
                offsetY: 2,
                color: '#000',
                blur: 6,
                fill: true
            }
        };
        const txt = this.add.text(10, 10, 'Send Attack', labelStyle);
        panel.add(txt);
        const btn = this.add.text(10, 40, 'Attack!', { ...labelStyle, color: '#ffb6b6', backgroundColor: '#222', padding: { x: 8, y: 2 } })
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                this.resolveAttack(this.gameState.playerVillages[0], targetVillage);
                btn.setText('Sent!');
                btn.disableInteractive();
                this.time.delayedCall(1000, () => {
                    if (this.attackPanel) this.attackPanel.destroy();
                });
            });
        panel.add(btn);
        this.attackPanel = panel;
    }

    resolveAttack(attacker: any, defender: any) {
        // Simple combat: attacker sends 10% of population as troops
        const troopsSent = Math.floor(attacker.population * 0.1);
        if (troopsSent < 1) return;
        attacker.population -= troopsSent;
        // Defender loses random 50-100% of sent troops
        const defenderLoss = Math.floor(troopsSent * (0.5 + Math.random() * 0.5));
        defender.population = Math.max(0, defender.population - defenderLoss);
        // If defender is wiped out, attacker steals resources
        if (defender.population === 0) {
            const loot = {
                wood: Math.min(defender.resources.wood, 50),
                clay: Math.min(defender.resources.clay, 50),
                iron: Math.min(defender.resources.iron, 50)
            };
            attacker.resources.wood += loot.wood;
            attacker.resources.clay += loot.clay;
            attacker.resources.iron += loot.iron;
            defender.resources.wood -= loot.wood;
            defender.resources.clay -= loot.clay;
            defender.resources.iron -= loot.iron;
        }
        // Update info panel if open
        if (this.selectedVillage && this.infoPanel) {
            const v = this.selectedVillage.data;
            this.infoPanel.setText(
                `Name: ${v.name}\nOwner: ${v.owner}\nPop: ${v.population}\nWood: ${v.resources.wood}\nClay: ${v.resources.clay}\nIron: ${v.resources.iron}`
            );
        }
        this.resourceBar.update(attacker.resources);
    }

    canUpgradeBuilding(village: any, key: string, cost: any) {
        return village.resources.wood >= cost.wood && village.resources.clay >= cost.clay && village.resources.iron >= cost.iron;
    }

    upgradeBuilding(village: any, key: string, cost: any) {
        village.resources.wood -= cost.wood;
        village.resources.clay -= cost.clay;
        village.resources.iron -= cost.iron;
        if (!village.buildings[key]) village.buildings[key] = 1;
        else village.buildings[key]++;
    }
}
