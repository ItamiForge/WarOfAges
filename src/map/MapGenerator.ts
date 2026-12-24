// Map generation and village placement logic
import type { Village } from '../core/GameState';

export interface MapConfig {
    width: number;
    height: number;
    numAIVillages: number;
    numBarbarianVillages: number;
}

export function generateMap(config: MapConfig): {
    playerVillage: Village;
    aiVillages: Village[];
    barbarianVillages: Village[];
} {
    // Place player village at center
    const playerVillage: Village = {
        id: 'player-1',
        name: 'Player Village',
        x: Math.floor(config.width / 2),
        y: Math.floor(config.height / 2),
        owner: 'player',
        resources: { wood: 100, clay: 100, iron: 100 },
        population: 50,
        buildings: {}
    };
    // Place AI villages
    const aiVillages: Village[] = [];
    for (let i = 0; i < config.numAIVillages; i++) {
        aiVillages.push({
            id: `ai-${i+1}`,
            name: `AI Village ${i+1}`,
            x: Math.floor(Math.random() * config.width),
            y: Math.floor(Math.random() * config.height),
            owner: 'ai',
            resources: { wood: 80, clay: 80, iron: 80 },
            population: 40,
            buildings: {}
        });
    }
    // Place Barbarian villages
    const barbarianVillages: Village[] = [];
    for (let i = 0; i < config.numBarbarianVillages; i++) {
        barbarianVillages.push({
            id: `barb-${i+1}`,
            name: `Barbarian Village ${i+1}`,
            x: Math.floor(Math.random() * config.width),
            y: Math.floor(Math.random() * config.height),
            owner: 'barbarian',
            resources: { wood: 50, clay: 50, iron: 50 },
            population: 20,
            buildings: {}
        });
    }
    return { playerVillage, aiVillages, barbarianVillages };
}
