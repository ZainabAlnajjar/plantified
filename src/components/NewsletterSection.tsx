import type {
  FormEvent,
  HTMLAttributes,
} from "react";
import decoration from "../assets/branch.svg";
import decorationCircle from "../assets/circle.svg";
import { motion } from "framer-motion";

type NewsletterSectionProps = {
  title: string;
  description: string;
  placeholder?: string;
  buttonText?: string;
  onSubmit?: (email: string) => void;
  className?: string;
} & HTMLAttributes<HTMLElement>;

export default function NewsletterSection({
  title,
  description,
  placeholder = "Enter your email here",
  buttonText = "Send",
  onSubmit,
  className = "",
  ...props
}: NewsletterSectionProps) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const email = (
      form.elements.namedItem("email") as HTMLInputElement
    ).value;

    onSubmit?.(email);
    form.reset();
  }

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
      className={`font-poppins w-screen ${className}`}
      {...props}
    >
      <div className="relative w-full overflow-hidden rounded-3xl bg-[#363D37] px-6 py-8 shadow-[0_4px_12px_rgba(54,61,55,0.24)]">
        {/* Decoration */}
        <img
          src={decoration}
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-[233px] top-0 h-full"
        />

        <img
          src={decorationCircle}
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-[222px] bottom-[35px] h-3"
        />

        <div className="relative z-10 mx-[144px] text-center">
          <h2 className="text-xl font-medium text-[#FFFFFFE0]">
            {title}
          </h2>

          <p className="mt-3 mb-6 text-[18px] text-[#FFFFFFA8]">
            {description}
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex justify-center gap-2"
          >
            <input
              name="email"
              type="email"
              required
              placeholder={placeholder}
              className="
                h-12
                w-full
                max-w-[425px]
                rounded-full
                border
                border-[#FFFFFF1F]
                bg-[#FFFFFF1F]
                px-6
                text-[16px]
                font-normal
                text-[#FFFFFF70]
                placeholder:font-normal
                placeholder:text-[#FFFFFF70]
                outline-none
                transition
                focus:border-primary
                focus:ring-2
                focus:ring-primary/40
              "
            />

            <button
              type="submit"
              className="
                rounded-full
                bg-[#FFFFFFC7]
                px-8
                font-poppins
                text-[16px]
                font-medium
                text-primary
                shadow-[0_4px_12px_rgba(52,110,60,0.12)]
                transition-all
                duration-300
                hover:scale-105
              "
            >
              <span className="leading-none">{buttonText}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
    </motion.section>
  );
}