import { motion } from "framer-motion";
import type { Plant } from "../models/Plant";

type PlantSelectorCardProps = {
  plant: Plant;
  selected: boolean;
  onClick: (plant: Plant) => void;
};

export default function PlantSelectorCard({
  plant,
  selected,
  onClick,
}: PlantSelectorCardProps) {
  return (
    <motion.button
  onClick={() => onClick(plant)}
  initial={false}
  animate={{
    borderWidth: selected ? 1.5 : 0,
    borderColor: selected ? "#346E3C" : "rgba(0,0,0,0.00)",
  }}
  transition={{
    type: "spring",
    mass: 1,
    stiffness: 44.44,
    damping: 10,
  }}
      className={`
        group
        flex
        h-[88px]
        w-[88px]
        p-[9px]
        items-center
        justify-center
        overflow-hidden
        rounded-xl
        bg-card-sm
        cursor-pointer
        border-primary
        ${
          selected
            ? "shadow-[0_4px_16px_rgba(52,110,60,0.12)]"
            : ""
        }
      `}
    >
      <img
        src={plant.image}
        alt={plant.name}
        className="
\         object-contain
          transition-transform spring
          duration-300
          ease-in-out
        "
      />
    </motion.button>
  );
}