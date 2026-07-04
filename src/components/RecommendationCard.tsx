// components/PlantCard.tsx

import type { PlantRecomendation } from "../models/PlantRecomendation";

type PlantCardProps = {
  plant: PlantRecomendation;
  onViewDetails?: () => void;
};

export default function RecommendationCard({
  plant,
  onViewDetails,
}: PlantCardProps) {
  return (
    <div
      className="
        group
        font-poppins
        w-[265px]
        rounded-[20px]
        border border-[#0000000F]
        bg-[#FCFBF9]
        p-[14px]
        transition-all
        duration-300
        "
        >
      {/* Image */}
      <div className="relative overflow-hidden size-[237px] rounded-[12px]">
        <img
          src={plant.image}
          alt={plant.title}
          className="
          h-full
          w-full
          object-fill
          transition-transform
          duration-300
          ease-in-out
          group-hover:scale-120
          "
          />

        {/* Price Badge */}
        <div
          className="
          absolute
          left-2
          top-2
          border border-[#FFFFFF3D]
            rounded-full
            bg-primary
            px-3
            py-1.5
            text-sm
            font-semibold
            text-white
          "
        >
          {plant.price.toFixed(2)}$
        </div>
      </div>

      {/* Text */}
      <div className="mt-2 mb-1">
        <h3 className="text-[18px] font-medium text-on-surface">
          {plant.title}
        </h3>

        <button
          onClick={onViewDetails}
          className="
          font-medium
          text-[14px]
            text-primary
            transition-colors
            hover:text-primary-hover
            cursor-pointer
          "
        >
          View Details
        </button>
      </div>
    </div>
  );
}