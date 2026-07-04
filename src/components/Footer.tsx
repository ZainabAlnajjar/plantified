import { motion } from "framer-motion";
import type { HTMLAttributes } from "react";
import { FaXTwitter, FaWhatsapp, FaInstagram } from "react-icons/fa6";

type FooterProps = {
  className?: string;
} & HTMLAttributes<HTMLElement>;

export default function Footer({
  className = "",
  ...props
}: FooterProps) {
  return (
    <motion.footer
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
      <div className={`
        w-screen
        h-[78px]
        bg-[#363D37]
        px-16
        font-poppins
        ${className}
      `}
      {...props}
    >
      <div className="my-auto h-full flex max-w-7xl items-center justify-between">
        {/* Copyright */}
        <p className="text-[14px] font-medium text-[#FFFFFFCC]">
          © 2026 Plantified, Grown with care.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-6 text-[#FFFFFFCC]">
          <a
            href=""
            aria-label="X (Twitter)"
            className="transition-colors duration-300 hover:text-white"
          >
            <FaXTwitter size={32} />
          </a>

          <a
            href=""
            aria-label="WhatsApp"
            className="transition-colors duration-300 hover:text-white"
          >
            <FaWhatsapp size={32} />
          </a>

          <a
            href=""
            aria-label="Instagram"
            className="transition-colors duration-300 hover:text-white"
          >
            <FaInstagram size={32}/>
          </a>
        </div>
      </div>
      </div>
    </motion.footer>
  );
}