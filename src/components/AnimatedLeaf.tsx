import { motion, useAnimationControls } from "framer-motion";
import { useEffect } from "react";

import branch from "../assets/vector_leaf5_line.svg";
import leaf1 from "../assets/vector_leaf1.svg";
import leaf2 from "../assets/vector_leaf2.svg";
import leaf3 from "../assets/vector_leaf3.svg";
import leaf4 from "../assets/vector_leaf4.svg";
import leaf5 from "../assets/vector_leaf5.svg";


type AnimatedLeafProps = {
  src: string;
  className: string;
  origin?: string;
  rotate: number;
  x?: number;
  y?: number;
};

function AnimatedLeaf({
  src,
  className,
  origin = "50% 50%",
  rotate,
  x = 0,
  y = 0,
}: AnimatedLeafProps) {
  const controls = useAnimationControls();

  useEffect(() => {
    let mounted = true;

    const sleep = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    async function animate() {
      // Initial 1s delay
      await sleep(1000);

      while (mounted) {
        // State 1 -> State 2
        await controls.start({
          rotate,
          x,
          y,
          transition: {
            type: "spring",
            mass: 1,
            stiffness: 100,
            damping: 15,
            duration: 0.3,
          },
        });

        // Pause at State 2
        await sleep(1000);

        // State 2 -> State 1
        await controls.start({
          rotate: 0,
          x: 0,
          y: 0,
          transition: {
            type: "spring",
            mass: 1,
            stiffness: 100,
            damping: 15,
            duration: 0.2,
          },
        });

        // Pause at State 1
        await sleep(1000);
      }
    }

    animate();

    return () => {
      mounted = false;
    };
  }, [controls, rotate, x, y]);

  return (
    <motion.img
      src={src}
      draggable={false}
      className={`absolute pointer-events-none select-none ${className}`}
      style={{ transformOrigin: origin }}
      initial={{
        rotate: 0,
        x: 0,
        y: 0,
      }}
      animate={controls}
    />
  );
}

export default function AnimatedBranch() {
  return (
    <div className="relative h-[136.8px] w-[263px]">
      {/* Static branch */}
      {/* <img
        src={branch}
        className="absolute inset-0 pointer-events-none select-none"
        draggable={false}
      /> */}

      <AnimatedLeaf
        src={leaf1}
        className="left-0 top-[18px]"
        rotate={0}
        y={0}
      />

      <AnimatedLeaf
        src={leaf2}
        className="left-[54px] top-0"
        rotate={6.7}
      />

      <AnimatedLeaf
        src={leaf3}
        className="left-[25px] top-[64px]"
        rotate={8.12}
      />

      <AnimatedLeaf
        src={leaf4}
        className="left-[63px] top-[62px]"
        rotate={6.31}
      />

      <AnimatedLeaf
        src={leaf5}
        className="left-[96px] top-[62px]"
        rotate={5.21}
      />

      <AnimatedLeaf
        src={branch}
        className="left-[109px] top-[64px]"
        rotate={5.21}
      />
    </div>
  );
}