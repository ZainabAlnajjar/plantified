import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  icon?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function PrimaryButton({
  children,
  icon,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        group
        inline-flex
        items-center
        gap-2.5
        rounded-full
        bg-primary
        pr-1
        pl-8
        py-1
        text-white
        shadow-[0_4px_12px_rgba(52,110,60,0.12)]
        transition-all
        duration-300
        hover:bg-primary-hover
        cursor-pointer
        ${className}
      `}
      {...props}
    >
      <span className="text-base font-medium whitespace-nowrap">
        {children}
      </span>

      {icon && (
        <span
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-white
          "
        >
          <span className="transition-transform duration-300 group-hover:-rotate-45">
            {icon}
          </span>
        </span>
      )}
    </button>
  );
}