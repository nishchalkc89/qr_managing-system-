export type Category = {
  label: string;
  value: string;
  icon: string;
};

export const categories: Category[] = [
  { label: "Recommended", value: "recommended", icon: "sparkles" },
  { label: "Today's Special", value: "special", icon: "star" },
  { label: "Offers", value: "offers", icon: "percent" },
  { label: "Veg", value: "veg", icon: "leaf" },
  { label: "Non Veg", value: "non-veg", icon: "drumstick" },
  { label: "Breakfast", value: "breakfast", icon: "sunrise" },
  { label: "Lunch", value: "lunch", icon: "soup" },
  { label: "Dinner", value: "dinner", icon: "moon" },
  { label: "Biryani", value: "biryani", icon: "flame" },
  { label: "Pizza", value: "pizza", icon: "pizza" },
  { label: "Burger", value: "burger", icon: "beef" },
  { label: "Momo", value: "momo", icon: "circle-dot" },
  { label: "Snacks", value: "snacks", icon: "cookie" },
  { label: "Chinese", value: "chinese", icon: "utensils" },
  { label: "Indian", value: "indian", icon: "utensils-crossed" },
  { label: "Thakali", value: "thakali", icon: "utensils-crossed" },
  { label: "Dessert", value: "dessert", icon: "cake-slice" },
  { label: "Ice Cream", value: "ice-cream", icon: "ice-cream-cone" },
  { label: "Coffee", value: "coffee", icon: "coffee" },
  { label: "Tea", value: "tea", icon: "cup-soda" },
  { label: "Soft Drinks", value: "soft-drinks", icon: "cup-soda" },
  { label: "Mocktails", value: "mocktails", icon: "martini" },
  { label: "Juices", value: "juices", icon: "glass-water" },
  { label: "Beer", value: "beer", icon: "beer" },
  { label: "Wine", value: "wine", icon: "wine" },
  { label: "Whiskey", value: "whiskey", icon: "glass-water" },
  { label: "Rum", value: "rum", icon: "glass-water" },
  { label: "Vodka", value: "vodka", icon: "glass-water" },
  { label: "Cocktails", value: "cocktails", icon: "martini" },
  { label: "Sea Food", value: "sea-food", icon: "fish" },
  { label: "BBQ", value: "bbq", icon: "flame" },
  { label: "Kids Menu", value: "kids", icon: "baby" },
  { label: "Healthy", value: "healthy", icon: "salad" },
];

export const homeCategoryStrip = categories.slice(0, 20);
