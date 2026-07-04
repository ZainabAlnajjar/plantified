import type { Plant } from "../models/Plant";
import PlantSelectorCard from "./PlantSelectorCard";

type PlantSelectorProps = {
    plants: Plant[];
    selectedPlant: Plant;
    onSelect: (plant: Plant) => void;
    className?: string;
};

export default function PlantSelector({
    plants,
    selectedPlant,
    onSelect,
    className = "",
}: PlantSelectorProps) {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
        {plants.map((plant) => (
            <PlantSelectorCard
            key={plant.id}
            plant={plant}
            selected={plant.id === selectedPlant.id}
            onClick={onSelect}
            />
        ))}
        </div>
    );
}