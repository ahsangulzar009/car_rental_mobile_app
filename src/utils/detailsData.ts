import { Ionicons } from "@react-native-vector-icons/ionicons";
import { ComponentProps } from "react";

export const detailsData = {
  images: [
    require("@/assets/images/cars/bmw.png"),
    require("@/assets/images/cars/ferrari.png"),
    require("@/assets/images/cars/tesla.png"),
  ],

  owner: {
    name: "Hela Quintin",
    image: require("@/assets/images/profile.png"),
  },

  features: [
    {
      id: "1",
      icon: "car-sport-outline",
      title: "Capacity",
      value: "5 Seats",
    },
    {
      id: "2",
      icon: "speedometer-outline",
      title: "Engine Out",
      value: "670 HP",
    },
    {
      id: "3",
      icon: "flash-outline",
      title: "Max Speed",
      value: "250km/h",
    },
    {
      id: "4",
      icon: "navigate-outline",
      title: "Advance",
      value: "Autopilot",
    },
    {
      id: "5",
      icon: "battery-charging-outline",
      title: "Single Charge",
      value: "405 Miles",
    },
    {
      id: "6",
      icon: "car-outline",
      title: "Advance",
      value: "Auto Parking",
    },
  ] satisfies {
    id: string;
    icon: ComponentProps<typeof Ionicons>['name'];
    title: string;
    value: string;
  }[]
};