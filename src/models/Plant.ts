import cactusImg from "../assets/cactus_spike.png";
import aloeImg from "../assets/aloe_vera.png";
import snakePlantImg from "../assets/snake_plant.png";
import pothosImg from "../assets/pothos.png";
import monsteraImg from "../assets/monstera.png";
import pileaImg from "../assets/pilea.png";

export interface Plant {
    id: number,
    image: string;
    name: string;
    description: string;
    lifespan: string;
    avgHeight: string;
    watering: string;
    price: number;
}

export const cactus: Plant = {
    id: 1,
    image: cactusImg,
    name: "Cactus: Spike",
    description: "The ultimate minimalist companion for your workspace. Spike doesn’t care about drama, never complains about the dry office air, and is perfectly happy being ignored for weeks. It stores its own water and guards your desk like a tiny, green, prickly soldier.",
    price: 18.99,
    lifespan: "10 - 50 Years",
    avgHeight: "15 - 30 cm",
    watering: "1x / Month",
};
export const aloe: Plant = {
    id: 2,
    image: aloeImg,
    name: "Aloe Vera",
    description: "Bella is the calming presence your stressful workweek needs. With its soothing, plump, gel-filled leaves, it acts like a little natural healthcare worker on your desk. It looks incredibly neat, clean, and adds a peaceful, refreshing aura to any workspace.",
    price: 24.99,
    lifespan: "5 - 25 Years",
    avgHeight: "60 - 90 cm",
    watering: "1x / 3 Weeks",
};
export const snakePlant: Plant = {
    id: 3,
    image: snakePlantImg,
    name: "Snake Plant",
    description: "Zeus is practically immortal and thrives on absolute neglect. Whether your office has zero sunlight or you forget to water it for a month, Zeus just keeps standing tall and sharp. It's the best plant for beginners who want maximum green vibes with zero effort.",
    price: 29.99,
    lifespan: "5 - 12 Years",
    avgHeight: "30 - 45 cm",
    watering: "1x / 2 Weeks",
};
export const pothos: Plant = {
    id: 4,
    image: pothosImg,
    name: "Pothos",
    description: "Ivy is the overachiever of the plant world. Give it just a tiny bit of water and a splash of light, and its beautiful cascading vines will start growing rapidly. It loves to climb around monitors, shelves, and looks like a living, green waterfall on your desk.",
    price: 32.99,
    lifespan: "5 - 10 Years",
    avgHeight: "1 - 2 m",
    watering: "1x / Week",
};
export const monstera: Plant = {
    id: 5,
    image: monsteraImg,
    name: "Monstera",
    description: "Monty is the undisputed king of aesthetic workspaces. With its iconic, large, split leaves, it instantly elevates your desk from a boring workspace to a luxury aesthetic cafe. It’s a bit dramatic and loves to take up its own space, but it knows it looks good.",
    price: 15.99,
    lifespan: "15 - 30 Years",
    avgHeight: "1 - 1.5 m",
    watering: "1x / Week",
};
export const pilea: Plant = {
    id: 6,
    image: pileaImg,
    name: "Pilea",
    description: 'Penny brings a unique, playful energy to your desk with its perfectly round, coin-shaped leaves balancing on delicate stems. It pops out tiny baby plants constantly, making it the perfect "friendship plant" to pass around to your favorite coworkers.',
    price: 15.99,
    lifespan: "5 - 10 Years",
    avgHeight: "20 - 30 cm",
    watering: "1x / Week",
};

export const plants: Plant[] = [
    cactus,
    aloe,
    snakePlant,
    monstera,
    pothos,
    pilea,
];