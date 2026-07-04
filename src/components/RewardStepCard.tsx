import type { RewardStep as RewardStepModel } from "../models/RewardStep";

type RewardStepCardProps = {
  step: RewardStepModel;
};

export default function RewardStepCard({ step }:RewardStepCardProps) {
  return (
    <div className="flex w-[210px] gap-2 flex-col items-center text-center font-poppins">
      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-xl
          bg-background-secondary
        "
      >
        <img
          src={step.icon}
          alt=""
          aria-hidden="true"
          className="h-6 w-6 object-contain"
        />
      </div>

      <h3 className="text-[20px] font-medium text-on-surface">
        {step.title}
      </h3>

      <p className="font-medium text-[14px] text-on-surface-secondary">
        {step.description}
      </p>
    </div>
  );
}