import type { Season } from "../models/Season";
import SeasonAction from "./SeasonAction";

type Props = {
  season: Season;
};

export default function SeasonCard({ season }: Props) {
  return (
    <div className="flex min-w-[260px] flex-col gap-3 font-poppins">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full"
          style={{ backgroundColor: season.color }}
        >
          {<img src={season.icon} className="h-5"/>}
        </div>

        <div className="flex flex-col gap-0.5">
          <h3 className="text-lg font-semibold text-on-surface">
            {season.name}
          </h3>

          <p className="text-[12px] font-medium text-on-surface-secondary">
            {season.period}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2">
        {season.actions.map((action, index) => (
          <SeasonAction
            key={index}
            icon={<img src={action.icon} className="h-4"/>}
            text={action.text}
          />
        ))}
      </div>
    </div>
  );
}