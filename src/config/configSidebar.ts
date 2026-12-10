import { Brain, Home, type LucideIcon } from "lucide-react";

export interface TypeconfigSidebar {
  id: number;
  icon: LucideIcon;
  linkhref: string;
}

export const ConfigSidebar: TypeconfigSidebar[] = [
  {
    id: 1,
    icon: Home,
    linkhref: "/home",
  },
  {
    id: 2,
    icon: Brain,
    linkhref: "/article",
  },
];
