import {
  Brain, Gauge, Layers, ShieldCheck, Code2, Palette, Rocket, Search,
  Smartphone, Zap, Sparkles, Star, Heart, Award, Target, Lightbulb,
  Facebook, Instagram, Linkedin, Twitter, Youtube, Github,
  type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Brain, Gauge, Layers, ShieldCheck, Code2, Palette, Rocket, Search,
  Smartphone, Zap, Sparkles, Star, Heart, Award, Target, Lightbulb,
  Facebook, Instagram, Linkedin, Twitter, Youtube, Github,
};

export const ICON_NAMES = Object.keys(ICONS);

export function getIcon(name: string | null | undefined): LucideIcon {
  return ICONS[name ?? "Sparkles"] ?? Sparkles;
}
