import {
  Leaf, Drumstick, Sunrise, Soup, Moon, Flame, Pizza, Beef, CircleDot, Cookie,
  Utensils, UtensilsCrossed, CakeSlice, IceCreamCone, Coffee, CupSoda, Martini,
  GlassWater, Beer, Wine, Fish, Baby, Salad, Sparkles, Star, Percent, type LucideProps,
} from "lucide-react";

const map: Record<string, React.ComponentType<LucideProps>> = {
  leaf: Leaf,
  drumstick: Drumstick,
  sunrise: Sunrise,
  soup: Soup,
  moon: Moon,
  flame: Flame,
  pizza: Pizza,
  beef: Beef,
  "circle-dot": CircleDot,
  cookie: Cookie,
  utensils: Utensils,
  "utensils-crossed": UtensilsCrossed,
  "cake-slice": CakeSlice,
  "ice-cream-cone": IceCreamCone,
  coffee: Coffee,
  "cup-soda": CupSoda,
  martini: Martini,
  "glass-water": GlassWater,
  beer: Beer,
  wine: Wine,
  fish: Fish,
  baby: Baby,
  salad: Salad,
  sparkles: Sparkles,
  star: Star,
  percent: Percent,
};

export function CategoryIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon = map[icon] ?? Utensils;
  return <Icon className={className} aria-hidden="true" />;
}
