import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

type InfoItemProps = {
  icon: ReactNode;
  label: string;
  value: string;
    direction: number;

};
const textVariants = {
    enter: (direction: number) => ({
        y: direction > 0 ? 500 : -500,
        opacity: 1,
    }),

    center: {
        y: 0,
        opacity: 1,
    },

    exit: (direction: number) => ({
        y: direction > 0 ? -500 : 500,
        opacity: 1,
    }),
};

export default function InfoItem({
  icon,
  label,
  value,
  direction,
}: InfoItemProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      {/* Icon */}
      <div>
        {icon}
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1 items-start tracking-normal">
        <span className="text-sm font-medium text-label">
          {label}
        </span>
        <div className="overflow-hidden">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
            key={value}
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
                duration: 0.3,
                ease: "easeInOut",

            }}>
              <span className="text-m font-medium text-label-value tracking-normal">
                {value}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}