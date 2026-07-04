import type { HTMLAttributes, ReactNode } from "react";
import type { Season } from "../models/Season";
import SeasonCard from "./SeasonCard";
import decoration from "../assets/plant2.png";
import { motion } from "framer-motion";

type CareGuideSectionProps = {
  seasons: Season[];
  className?: string;
} & HTMLAttributes<HTMLElement>;

export default function CareGuideSection({
  seasons,
  className = "",
  ...props
}: CareGuideSectionProps) {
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
      className={`
        relative
        overflow-hidden
        rounded-[32px]
        bg-background-secondary
        px-16
        py-12
        font-poppins
        ${className}
      `}
      {...props}>
      {/* Decoration */}
      
        <div className="z-10 absolute top-0 right-0 h-full">
          <img
          src={decoration}
          alt=""
          aria-hidden
          className="pointer-events-none w-[150px]"
        />
        </div>

      <div className="relative z-10">
        <h2 className="font-tomorrow text-[32px] font-bold text-on-surface">
          Care at the Right Time
        </h2>

        <p className="mt-3 text-[16px] font-medium text-on-surface-secondary">
          Know exactly when to water, feed, and repot
        </p>

        <div className="mt-6 flex flex-wrap justify-between gap-6">
          {seasons.map((season) => (
            <SeasonCard
              key={season.name}
              season={season}
            />
          ))}
        </div>
      </div>
      </div>
    </motion.section>
  );
}