import boxIcon from "../assets/package.svg";
import waterIcon from "../assets/rain.svg";
import recycleIcon from "../assets/recycle.svg";
import plantIcon from "../assets/plant.svg";

export interface RewardStep {
  icon: string;
  title: string;
  description: string;
}

export const rewardSteps: RewardStep[] = [
  {
    icon: boxIcon,
    title: "Unboxing",
    description:
      "Let the leaves settle and acclimate to your light.",
  },
  {
    icon: waterIcon,
    title: "First Mist",
    description:
      "Apply a light moisture layer after 48 hours.",
  },
  {
    icon: recycleIcon,
    title: "Routine",
    description:
      "Establish a weekly cadence for feeding and care.",
  },
  {
    icon: plantIcon,
    title: "Watch it grow",
    description:
      "After a short time, your plant will love you because you take care of it.",
  },
];