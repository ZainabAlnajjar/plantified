import type { HTMLAttributes,ReactNode } from "react";
import PrimaryButton from "./PrimeryButton";
import arrow from "../assets/arrow_right.svg";
import plant from "../assets/main_plant2.png";
import SecondaryButton from "./SecondaryButton";
import { motion } from "framer-motion";


type HeroSectionProps = {
  decoration?: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLElement>;

export default function HeroSection({
  decoration,
  className = "",
  ...props
}: HeroSectionProps) {
  return (
     <motion.section
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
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
      className={`relative overflow-hidden w-screen flex justify-between font-poppins ${className}`}
      {...props}
        >
        {/* Decoration */}
        {decoration && (
            <div className="absolute left-0 top-[21px]">
            {decoration}
            </div>
        )}

        <div className="flex items-center w-screen justify-between gap-10">
            {/* Left */}
            <div className="relative z-10 ml-16 mt-[20px] max-w-[450px]">
            <h1 className="font-tomorrow text-[32px] font-bold text-on-surface">
                Life is too short, Bring a
                <span className="text-primary" children=" green "/>
                friend
            </h1>

            <p className="mt-3 max-w-lg text-[16px] font-medium text-on-surface-secondary">
                Your screen shouldn't be the only thing you look at all day. Breathe life back into your workspace with low maintenance desk plants designed for busy minds.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">

                <span className="font-poppins text-[14px] font-medium text-primary rounded-full bg-[#FFFFFFA8] px-3 py-2">
                    A plant won't interrupt you
                </span>
                <span className="font-poppins text-[14px] font-medium text-primary rounded-full bg-[#FFFFFFA8] px-3 py-2">
                    A cute little roommate
                </span>
            </div>

            <div className="mt-[34px] flex gap-3">
                <PrimaryButton
                className="mt-2"
                icon={<img src={arrow} className="w-6 h-6" />}
                >
            Find Your Plant Friend
                </PrimaryButton>

                <SecondaryButton
                className="mt-2"
                >
                Explore 
                </SecondaryButton>
            </div>
            </div>

            {/* Right */}

            <img
                src={plant}
                alt=""
                className="max-h-[700px] object-contain"
            />
        </div>
    </div>
    </motion.section>
  );
}