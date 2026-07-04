import sunSpring from "../assets/sun_spring.svg";
import sunSummer from "../assets/sun_summer.svg";
import autumn from "../assets/leaf_autem.svg";
import winter from "../assets/cloud_snow_winter.svg";
import droplet from "../assets/droplet.svg";
import dropletOrange from "../assets/droplet_orange.svg";
import dropletYellow from "../assets/droplet_yellow.svg";
import dropletGreen from "../assets/droplet_green.svg";
import shield from "../assets/shield.svg";
import shieldYellow from "../assets/shield_yellow.svg";
import scissors from "../assets/scissors.svg";
import thermometer from "../assets/thermometer_orange.png";
import moon from "../assets/moon.svg";
import wind from "../assets/wind.svg";
import thunder from "../assets/thunder.svg";
import leaf from "../assets/leaf.svg";

export interface SeasonAction {
    icon: string;
    text: string;
}

export interface Season {
    icon: string;
    name: string;
    period: string;
    color: string;
    actions: SeasonAction[];
}


export const seasons: Season[] = [
  {
    name: "Spring",
    period: "March–May",
    color: "#DDF5D7",
    icon: sunSpring,
    actions: [
      { icon: dropletGreen, text: "Water every 3 days" },
      { icon: leaf, text: "Add fertilizer" },
      { icon: thunder, text: "Move to bright light" },
    ],
  },
  {
    name: "Summer",
    period: "June–August",
    color: "#FFE8BE",
    icon: sunSummer,
    actions: [
      { icon: dropletYellow, text: "Water daily" },
      { icon: wind, text: "Increase air circulation" },
      { icon: shieldYellow, text: "Protect from heat" },
    ],
  },
  {
    name: "Autumn",
    period: "September–November",
    color: "#FFE2C9",
    icon: autumn,
    actions: [
      { icon: dropletOrange, text: "Reduce watering" },
      { icon: scissors, text: "Prune old growth" },
      { icon: thermometer, text: "Watch temperature" },
    ],
  },
  {
    name: "Winter",
    period: "December–February",
    color: "#DCDFFF",
    icon: winter,
    actions: [
      { icon: droplet, text: "Water sparingly" },
      { icon: moon, text: "Reduce light" },
      { icon: shield, text: "Protect from drafts" },
    ],
  },
];