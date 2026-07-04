import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function SecondaryButton({
  children,
  className = "",
  ...props
}: ButtonProps) {
  const styles ="text-primary border border-[#00000014] hover:bg-primary-8";

  return (
    <button
      className={`rounded-full px-8 py-3 text-base font-medium transition-all duration-300 cursor-pointer ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}