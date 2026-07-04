import basket from '../assets/shopping_basket_add.svg'
import type { Plant } from "../models/Plant";
import InfoItem from "./InfoItem";
import PrimaryButton from "./PrimeryButton";
import heart from "../assets/favourite.svg";
import ruler from "../assets/ruler.svg";
import waterPump from "../assets/water_pump.svg";
import leafDecoration from "../assets/vector_leaf_overlay.svg";

import '../index.css'
import { AnimatePresence, motion } from 'framer-motion';


type PlantInfoCardProps = {
    plant: Plant;
    direction: number;
onAddToDesk?: () => void;
};

const imageVariants = {
    enter: (direction: number) => ({
        x: direction * 800,
        opacity: 1,
    }),

    center: {
        x: 0,
        opacity: 1,
    },

    exit: (direction: number) => ({
        x: direction * -800,
        opacity: 1,
    }),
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

export default function PlantInfoCard({
    plant,
    direction,
    onAddToDesk,
}:  PlantInfoCardProps) {
    return (
    <section className="relative overflow-hidden flex items-center justify-between bg-background-secondary gap-[50px] py-5 font-poppins">
        {/* Decorative image */}
        <img
            src={leafDecoration}
            alt=""
            aria-hidden="true"
            className="absolute top-2 -right-2 w-[656px] object-contain pointer-events-none select-none"
        />
        {/* Plant Image */}
        <div className="flex justify-center max-w-[450px] h-[562px] overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
    <motion.img
        key={plant.id}
        custom={direction}
        variants={imageVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
            duration: 0.3,
            ease: "easeInOut",
        }}
        src={plant.image}
            className="w-[450px] object-contain"
    />
</AnimatePresence>
        </div>

        {/* Right Side */}
        <div className="flex flex-2 flex-col items-start gap-[24px] min-w-[510px] px-[64px] py-[60px]"> 
            <div className="relative overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
                <motion.div
                key={plant.id}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                    duration: 0.3,
                    ease: "easeInOut",

                }}
                className="flex flex-col gap-6"
                >
                <h1  className="text-[32px] font-bold tracking-normal text-on-surface font-tomorrow">
                    {plant.name}
                </h1>

                <p className="text-[18px] font-medium text-on-surface-secondary">
                {plant.description}
                </p>
                </motion.div>
            </AnimatePresence>
            </div>

            <div className="mt-[20px] flex gap-[44px]">
            <InfoItem
                icon={<img src={heart} className="h-6 w-6" />}
                label="Lifespan"
                value={plant.lifespan}
                direction={direction}
                />

            <InfoItem
                icon={<img src={ruler} className="h-6 w-6" />}
                label="Avg Height"
                value={plant.avgHeight}
                direction={direction}
                />

            <InfoItem
                icon={<img src={waterPump} className="h-6 w-6" />}
                label="Watering"
                value={plant.watering}
                direction={direction}
            />
            </div>

            <PrimaryButton
            className="mt-2"
            onClick={onAddToDesk}
            icon={<img src={basket} className="w-6 h-6" />}
            >
            Add to my desk <span className='text-[#FFFFFF70]' children="• "/> 
            <AnimatePresence mode="wait">
                <motion.span
                    key={plant.price}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                    }}
                >
                    {plant.price}$
                </motion.span>
            </AnimatePresence>
            </PrimaryButton>
        </div>
    </section>
    );
}