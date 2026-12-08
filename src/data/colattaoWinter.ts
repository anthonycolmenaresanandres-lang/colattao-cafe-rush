import type { MenuCategory } from "@/data/colattaoMenu";

export const winterGameTitle = "Winter Rush";
export const winterMenuHref = "/menu#fall-drinks";
const artPath = "/assets/colattao/menu/christmas";

export const winterDrinks = [
  { name: "The Nutcracker", label: "Nutcracker", slug: "nutcracker", width: 344, height: 241,
    description: "White chocolate, macadamia and cinnamon.", note: "White chocolate · Macadamia · Cinnamon" },
  { name: "Classic Peppermint Mocha", label: "Peppermint Mocha", slug: "peppermint", width: 292, height: 275,
    description: "Dark chocolate sauce, peppermint syrup and optional whipped topping.", note: "Dark chocolate · Peppermint" },
  { name: "Gingerbread Matcha", label: "Gingerbread Matcha", slug: "gingerbread", width: 307, height: 251,
    description: "Matcha, shortbread syrup, house-made ginger syrup and vanilla cold foam.", note: "Matcha · Ginger · Vanilla cold foam" },
  { name: "Amaretto Cappuccino", label: "Amaretto Cappuccino", slug: "amaretto", width: 320, height: 235,
    description: "Amaretto syrup, cappuccino and panela topping.", note: "Amaretto · Espresso · Panela" },
].map((drink) => ({ ...drink, image: `${artPath}/${drink.slug}.webp`,
  portrait: `/assets/colattao/collection/winter/${drink.slug}.webp`,
  sprite: `/assets/colattao/game/winter/${drink.slug}.webp` }));

export const winterDrinksCategory: MenuCategory = {
  // Legacy anchor stays valid for printed QR codes and old links.
  id: "fall-drinks",
  title: "Winter Drinks",
  note: "Seasonal favorites · Ask us for prices",
  items: winterDrinks.map(({ name, description }) => ({ name, price: null, description })),
};
