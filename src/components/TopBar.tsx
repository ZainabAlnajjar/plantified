import type { HTMLAttributes } from "react";

import notification from "../assets/notification.svg";
import fav from "../assets/favourite_green.svg";
import bag from "../assets/bag.svg";


type TopBarProps = {
  className?: string;
} & HTMLAttributes<HTMLElement>;

export default function TopBar({
  className = "",
  ...props
}: TopBarProps) {
  return (
    <header
      className={`flex items-center justify-between pt-5 font-poppins bg-[#FAF6F0] border-b border-b-[#819E2633] ${className}`}
      {...props}
    >
        <div className="flex items-center justify-between gap-[58px] pb-2">
      {/* Logo */}
      <h1 className="font-ubuntu text-2xl font-bold text-[#318161]">
        Plantified
      </h1>

      {/* Navigation */}
      <nav>
        <ul className="flex items-center gap-6 text-sm px-3">
          <li>
            <a
              href="#"
              className="relative font-medium text-tab-active after:absolute after:-bottom-[19px] after:left-0 after:h-[4px] after:w-full  after:rounded-t-full after:bg-tab-active after:content-['']"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="text-tab transition-colors hover:text-primary"
            >
              Categories
            </a>
          </li>

          <li>
            <a
              href="#"
              className="text-tab transition-colors hover:text-primary"
            >
              Blog
            </a>
          </li>

          <li>
            <a
              href="#"
              className="text-tab transition-colors hover:text-primary"
            >
              Contacts
            </a>
          </li>

          <li>
            <a
              href="#"
              className="text-tab transition-colors hover:text-primary"
            >
              About us
            </a>
          </li>
        </ul>
      </nav>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 text-primary">
        <button className="cursor-pointer w-[46px] h-[46px] transition-transform hover:scale-110">
          <img src={notification} className="w-6" />
        </button>

        <button className="cursor-pointer w-[46px] h-[46px] transition-transform hover:scale-110">
          <img src={fav} className="w-6" />
        </button>

        <button className="cursor-pointer w-[46px] h-[46px] transition-transform hover:scale-110">
          <img src={bag} className="w-6" />
        </button>
      </div>
    </header>
  );
}