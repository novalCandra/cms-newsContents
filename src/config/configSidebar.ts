import { Brain, Home, type LucideIcon } from "lucide-react";

export type TypesAsideBar = {
  id: number;
  IconItem?: LucideIcon;
  linkhref?: string;
};

export const ConfigSidebar: TypesAsideBar[] = [
  {
    id: 1,
    IconItem: Home,
    linkhref: "/home",
  },
  {
    id: 2,
    IconItem: Brain,
    linkhref: "/article",
  },
];
