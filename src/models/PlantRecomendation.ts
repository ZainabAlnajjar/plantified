import inspo1 from "../assets/imp_inspo_1.png";
import inspo2 from "../assets/imp_inspo_2.png";
import inspo3 from "../assets/imp_inspo_3.png";

export interface PlantRecomendation {
    image: string;
    title: string;
    price: number;
}


export const recommendations: PlantRecomendation[] = [
    {
    image: inspo1,
    title: "Looking for inspiration?\nMeet Ivy.",
    price: 24.99,
    },
    {
    image: inspo2,
    title: "Always on the move?\nMeet Spike.",
    price: 5.99,
    },
    {
    image: inspo3,
    title: "Always on the move?\nMeet Spike.",
    price: 16.99,
    },
];