import type { HTMLAttributes } from "react";
import RewardStepCard from "./RewardStepCard";
import arrow1 from "../assets/arrow_1.svg";
import arrow2 from "../assets/arrow_2.svg";
import arrow3 from "../assets/arrow_3.svg";
import { rewardSteps } from "../models/RewardStep";
import { motion } from "framer-motion";

type RewardsSectionProps = {
  className?: string;
} & HTMLAttributes<HTMLElement>;

export default function RewardsSection({
  className = "",
  ...props
}: RewardsSectionProps) {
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
      className={`font-poppins ${className}`}
      {...props}
    >
      <div className="flex justify-center">
        <h2
          className="
            relative
            inline-block
            text-2xl
            font-medium
            text-primary

            before:content-['']
            before:absolute
            before:-left-7
            before:-right-7
            before:top-3
            before:-bottom-2
            before:rounded-full
            before:bg-[#E7F2DE]
          "
        >
          <span className="relative">
            Small Care, Big Rewards
          </span>
        </h2>
      </div>

      <div
        className="
          mt-14
          flex
          flex-wrap
          items-center
          justify-center
          gap-x-3
          gap-y-8
        "
      >
        <RewardStepCard step={rewardSteps[0]} />
        <img src={arrow1} className="h-[10px]" alt="" aria-hidden />

        <RewardStepCard step={rewardSteps[1]} />
        <img src={arrow2} className="h-[16px]" alt="" aria-hidden />

        <RewardStepCard step={rewardSteps[2]} />
        <img src={arrow3} className="h-[17px]" alt="" aria-hidden />

        <RewardStepCard step={rewardSteps[3]} />
      </div>
    </div>
    </motion.section>
  );
}