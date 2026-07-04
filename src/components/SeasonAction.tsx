import type { ReactNode } from "react";

type SeasonActionProps = {
    icon: ReactNode;
    text: string;
};

export default function SeasonAction({
    icon,
    text,
}: SeasonActionProps) {
    return (
    <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-2 border border-[#0000000F]">
        <div>
        {icon}
        </div>

        <span className="font-poppins text-[12px] font-medium text-on-surface ">
        {text}
        </span>
    </div>
    );
}