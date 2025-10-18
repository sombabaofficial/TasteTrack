import type { LucideIcon } from "lucide-react";

export type Restaurant = {
  id: string;
  name: string;
  categories: string[];
  rating: number;
  deliveryTime: number; // in minutes
  imageUrl: string;
  imageHint: string;
  menu: MenuItem[];
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
};

export type Category = {
  name: string;
  icon: LucideIcon;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};
