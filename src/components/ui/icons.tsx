import {
  Blocks,
  Briefcase,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  type LucideIcon,
  Network,
  PenTool,
  Rocket,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Workflow,
  Zap,
} from "lucide-react";
import type { IndustryIcon, ServiceIcon } from "@/lib/content";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  web: Code2,
  mobile: Smartphone,
  software: Blocks,
  automation: Workflow,
  design: PenTool,
  commerce: ShoppingCart,
  api: Network,
};

export const industryIcons: Record<IndustryIcon, LucideIcon> = {
  manufacturing: Factory,
  energy: Zap,
  retail: ShoppingBag,
  education: GraduationCap,
  healthcare: HeartPulse,
  startups: Rocket,
  services: Briefcase,
};
