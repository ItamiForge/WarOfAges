import numpy as np
import noise
import matplotlib.pyplot as plt
import random
import scipy.ndimage as ndimage  # For smoothing

# Map configuration
MAP_SIZE = 1024  # 1024x1024 pixels
SCALE = 300.0  # Larger scale for smoother transitions
OCTAVES = 8
PERSISTENCE = 0.4
LACUNARITY = 2.5
SEED = 41  # Fixed seed for reproducibility

# Biome Thresholds
WATER_LEVEL = 0.2
BEACH_LEVEL = 0.25
GRASSLAND_LEVEL = 0.4
FOREST_LEVEL = 0.7
MOUNTAIN_LEVEL = 0.85
SNOW_LEVEL = 0.92

def generate_heightmap(size, scale, octaves, persistence, lacunarity, seed):
    """
    Generates a heightmap using Perlin noise with adjusted height distribution.
    
    Parameters:
    - size: The size of the map (width and height).
    - scale: The scale of the noise.
    - octaves: Number of layers of noise.
    - persistence: Amplitude of each octave.
    - lacunarity: Frequency of each octave.
    - seed: Seed for random number generation.
    
    Returns:
    - A 2D numpy array representing the heightmap.
    """
    np.random.seed(seed)
    world_map = np.zeros((size, size))
    
    for y in range(size):
        for x in range(size):
            nx, ny = x / scale, y / scale
            world_map[y][x] = noise.pnoise2(
                nx, ny, octaves=octaves, persistence=persistence, 
                lacunarity=lacunarity, repeatx=size, repeaty=size, base=seed
            )

    # Normalize to range [0, 1]
    world_map = (world_map - np.min(world_map)) / (np.max(world_map) - np.min(world_map))

    # Redistribute height values for more land in 0.4 - 0.6 range
    world_map = world_map ** 1.5  

    # Smooth out height variations for natural-looking landmasses
    world_map = ndimage.gaussian_filter(world_map, sigma=2.0)

    # Lower terrain around water bodies
    for y in range(1, size-1):
        for x in range(1, size-1):
            if world_map[y, x] < WATER_LEVEL + 0.05:  # Near water
                world_map[y, x] *= 0.9  

    return world_map

def add_rivers(heightmap, num_rivers=1):
    """
    Adds river paths by following the lowest neighbor.
    
    Parameters:
    - heightmap: The heightmap of the world.
    - num_rivers: Number of rivers to generate.
    
    Returns:
    - A 2D numpy array representing the river map.
    """
    river_map = np.zeros_like(heightmap)

    for _ in range(num_rivers):
        # Start from a high point (mountains)
        x, y = random.randint(0, MAP_SIZE-1), random.randint(0, MAP_SIZE-1)
        while heightmap[y][x] < SNOW_LEVEL:
            x, y = random.randint(0, MAP_SIZE-1), random.randint(0, MAP_SIZE-1)

        # Flow downhill
        for _ in range(250):  # Max river length
            river_map[y][x] = 1
            neighbors = [(y-1, x), (y+1, x), (y, x-1), (y, x+1)]
            neighbors = [(ny, nx) for ny, nx in neighbors if 0 <= ny < MAP_SIZE and 0 <= nx < MAP_SIZE]
            
            # Move to the lowest neighbor
            next_tile = min(neighbors, key=lambda pos: heightmap[pos[0]][pos[1]])
            if heightmap[next_tile[0]][next_tile[1]] >= heightmap[y][x] or heightmap[next_tile[0]][next_tile[1]] < WATER_LEVEL:  # Stop if there's no downward path or if it reaches water
                break

            y, x = next_tile

    return river_map

def classify_biomes(heightmap, river_map):
    """
    Assigns biome types based on height values and river paths.
    
    Parameters:
    - heightmap: The heightmap of the world.
    - river_map: The river map of the world.
    
    Returns:
    - A 2D numpy array representing the biome map.
    """
    biome_map = np.zeros_like(heightmap)

    for y in range(MAP_SIZE):
        for x in range(MAP_SIZE):
            h = heightmap[y][x]

            if river_map[y][x] == 1:
                biome_map[y][x] = 6  # River
            elif h < WATER_LEVEL:
                biome_map[y][x] = 0  # Water
            elif h < BEACH_LEVEL:
                biome_map[y][x] = 1  # Beach
            elif h < GRASSLAND_LEVEL:
                biome_map[y][x] = 2  # Grassland
            elif h < FOREST_LEVEL:
                biome_map[y][x] = 3  # Forest
            elif h < MOUNTAIN_LEVEL:
                biome_map[y][x] = 4  # Mountain
            elif h < SNOW_LEVEL:
                biome_map[y][x] = 5  # Snow
            else:
                biome_map[y][x] = 7  # Ice (Polar region)

    return biome_map

def visualize_and_save_map(biome_map, filename="generated_biome_map.png"):
    """
    Visualizes and saves the biome classification map.
    
    Parameters:
    - biome_map: The biome map of the world.
    - filename: The filename to save the image as.
    """
    colors = {
        0: "blue",      # Water
        1: "tan",       # Beach
        2: "green",     # Grassland
        3: "darkgreen", # Forest
        4: "gray",      # Mountain
        5: "white",     # Snow
        6: "cyan",      # River
        7: "lightblue"  # Ice
    }

    plt.figure(figsize=(10, 10))
    cmap = plt.cm.colors.ListedColormap([colors[i] for i in range(len(colors))])
    plt.imshow(biome_map, cmap=cmap)
    plt.colorbar(ticks=range(len(colors)), label='Biome Types')
    plt.title("Biome Map")
    
    # Save the image
    plt.savefig(filename, dpi=300)
    print(f"Map saved as {filename}")

    plt.show()

if __name__ == "__main__":
    # Generate the heightmap
    heightmap = generate_heightmap(MAP_SIZE, SCALE, OCTAVES, PERSISTENCE, LACUNARITY, SEED)
    
    # Add rivers to the heightmap
    river_map = add_rivers(heightmap, num_rivers=15)
    
    # Classify biomes based on the heightmap and river map
    biome_map = classify_biomes(heightmap, river_map)
    
    # Visualize and save the biome map
    visualize_and_save_map(biome_map)