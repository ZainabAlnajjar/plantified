import bg from "../assets/bg-rectangle.svg";
import branch from "../assets/branch2.svg";
import type { HTMLAttributes } from "react";
import type { PlantRecomendation } from "../models/PlantRecomendation";
import RecommendationCard from "./RecommendationCard";
import { motion } from "framer-motion";

type RecommendationsSectionProps = {
  plants: PlantRecomendation[];
  onViewDetails?: (plant: PlantRecomendation) => void;
  className?: string;
} & HTMLAttributes<HTMLElement>;

export default function RecommendationsSection({
  plants,
  onViewDetails,
  className = "",
  ...props
}: RecommendationsSectionProps) {
  return (
     <motion.section
      initial={{
        opacity: 0,
        y: 80,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
    >
      <div 
      className={`relative w-screen mx-16 ${className}`}
      {...props}
    >
      {/* Background Shape */}
      <img
        src={bg}
        alt=""
        aria-hidden
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          w-full
          select-none
          px-16
        "
      />
      <img
        src={branch}
        alt=""
        aria-hidden
        className="
          pointer-events-none
          absolute
          bottom-0
          -left-[27px]
          select-none
          px-16
        "
      />

      {/* Content */}
      <div className="flex flex-col justify-center gap-9">
        <div className="flex flex-wrap justify-center gap-6">
          {plants.map((plant) => (
            <RecommendationCard
              key={plant.title}
              plant={plant}
              onViewDetails={() => onViewDetails?.(plant)}
            />
          ))}
        </div>

        <div className="text-center">
          <p className="text-[16px] font-medium text-[#346E3CCC]">
            Different plants, Different personalities.
          </p>

          <p className="mb-[38px] text-[16px] font-medium text-[#346E3CCC]">
            Find the one that feels most like you.
          </p>
        </div>
      </div>
    </div>
    </motion.section>
  );
}