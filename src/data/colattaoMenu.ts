// Colattao Coffee House - Digital Menu Data
// Prices and items are best-effort drafts.
// Items marked with `needsConfirmation: true` should be verified with staff.

export interface MenuItem {
  name: string;
  /** null = "ask staff" / market price */
  price: string | null;
  description?: string;
  needsConfirmation?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  /** Shown under the category title */
  note?: string;
  items: MenuItem[];
  pastryCaseItems?: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "fall-drinks",
    title: "Fall Drinks",
    note: "Seasonal favorites · Ask us for prices",
    items: [
      {
        name: "Pumpkin Pie Latte",
        price: "Ask",
        description: "Pumpkin sauce, shortbread syrup, spiced cold foam.",
      },
      {
        name: "Caramel Apple Latte",
        price: "Ask",
        description: "Caramel sauce, apple syrup, cinnamon powder.",
      },
      {
        name: "Campfire Cappuccino or Matcha",
        price: "Ask",
        description: "Marshmallow syrup, dark chocolate, roasted marshmallow topping.",
      },
      {
        name: "Maple Pecan Latte",
        price: "Ask",
        description: "Salted maple syrup, butter pecan sauce, cold foam.",
      },
    ],
  },
  {
    id: "espresso",
    title: "Espresso & Coffee",
    items: [
      { name: "House Brew", price: null },
      { name: "Double Shot", price: "$3.95" },
      { name: "Cortado", price: "$5" },
      { name: "Americano", price: "$4.50" },
      { name: "Cappuccino", price: "$5.25" },
      { name: "Latte", price: "$5.50 / $6.50" },
      { name: "Flat White", price: "$5.25" },
      { name: "Mocha", price: "$7" },
    ],
  },
  {
    id: "favorites",
    title: "Favorites",
    items: [
      { name: "Panela Coffee with Milk", price: "$6" },
      { name: "Churro Latte", price: "$8" },
      { name: "Dulce de Coco", price: "$7.50" },
      { name: "Dark Chocolate Habanero", price: "$7.50" },
      { name: "Flan Latte", price: "$8" },
      { name: "Pistachio Macaron", price: "$8" },
      { name: "Coconut Hazelnut", price: "$7.50" },
    ],
  },
  {
    id: "matcha",
    title: "Matcha",
    items: [
      { name: "Pure", price: "$6.75" },
      { name: "Blue", price: "$7.50" },
      { name: "Coconut", price: "$8" },
      { name: "Matchai", price: "$9" },
      { name: "Strawberry Vanilla", price: "$8" },
      { name: "White Mint", price: "$8" },
    ],
  },
  {
    id: "tea",
    title: "Tea & More",
    items: [
      { name: "Hot Tea", price: "$4.95 / $7" },
      { name: "Chai", price: "$6.75" },
      { name: "Hot Chocolate", price: "$4.50 / $5.50" },
      { name: "Affogato", price: "$8" },
      {
        name: "Churro Affogato",
        price: null,
        description:
          "New — creamy churro ice cream, a double shot of espresso, and a dust of cinnamon.",
        needsConfirmation: true,
      },
    ],
  },
  {
    id: "cocina",
    title: "Kitchen",
    items: [
      { name: "Bacon Egg & Cheese", price: "$8.60" },
      { name: "Waffle Breakfast", price: "Ask" },
      {
        name: "California Sandwich",
        price: "$9.85",
        description:
          "Sausage, egg, Monterey cheese, avocado, and cilantro sauce on a croissant.",
      },
      {
        name: "Cubano",
        price: "$12",
        description:
          "Latin-style roasted pork, ham, Swiss cheese, mustard, and pickles on Cuban bread.",
      },
      {
        name: "Chicken Apricot",
        price: "$10",
        description:
          "Grilled chicken strips, apricot preserves, and cheddar cheese on a croissant.",
      },
      {
        name: "Montecristo",
        price: "$8.72",
        description:
          "Black Forest ham, cream cheese, Swiss cheese, and blackberry preserves on a croissant. Baked and finished with powdered sugar.",
      },
      {
        name: "Pesto Mozzarella",
        price: "$7.22",
        description:
          "Thick-sliced fresh mozzarella and house pesto sauce on a croissant. Served cold.",
      },
      { name: "Ham & Cheesy", price: "$7.85" },
      { name: "Turkey Egg & Swiss", price: "$8.75" },
    ],
  },
  {
    id: "pastries",
    title: "Pastries & Sweets",
    note: "Ask staff for today's selection",
    items: [
      { name: "Babka", price: "$3.85", needsConfirmation: true },
      { name: "Cheese Danish", price: "$6.00", needsConfirmation: true },
      { name: "Spinach & Feta", price: null, needsConfirmation: true },
      { name: "Chocolate Croissant", price: "$3.95", needsConfirmation: true },
      { name: "Pan de Bono", price: "$2.95", needsConfirmation: true },
      { name: "Cookies", price: "$3.50", needsConfirmation: true },
      { name: "Empanadas, Chicken / Beef", price: "$6.50", needsConfirmation: true },
      { name: "Cruffin", price: "$6.50", needsConfirmation: true },
      { name: "Lemon Blueberry Mascarpone", price: "$8.75", needsConfirmation: true },
      {
        name: "Royal Cheesecake",
        price: "$12.00",
        description: "Ask about Pistachio and Peppermint Chocolate Cookie Crust.",
        needsConfirmation: true,
      },
      { name: "Almond Croissant", price: "$4.95", needsConfirmation: true },
    ],
    pastryCaseItems: [
      { name: "Lemon Italian Cake", price: "Ask" },
      { name: "Chocolate Mousse Cake", price: "Ask" },
      { name: "Churro Bundt Cake", price: "Ask" },
      { name: "Marshmallow Cookie Dough Cake", price: "Ask" },
      { name: "Chocolate Chip Cake", price: "Ask" },
      { name: "Raspberry Donut Cheesecake", price: "Ask" },
      { name: "Mango Guava Cheesecake", price: "Ask" },
      { name: "Flan Cake", price: "Ask", description: "Strawberry, Vanilla, or Chocolate." },
      { name: "Pistachio Tres Leches", price: "Ask" },
      { name: "Dubai Chocolate Torte", price: "Ask" },
    ],
  },
];
