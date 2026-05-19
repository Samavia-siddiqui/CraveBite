export type FoodItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
};

export const categories = ["All", "Burgers", "Pizza", "Sushi", "Tacos", "Desserts", "Drinks"];

export const menuItems: FoodItem[] = [
  {
    id: "b1",
    name: "Classic Cheeseburger",
    description: "Juicy beef patty with melted cheddar, lettuce, tomato, and our signature sauce.",
    price: 8.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    popular: true,
  },
  {
    id: "b2",
    name: "Double Bacon Smash",
    description: "Two smashed beef patties, crispy bacon, american cheese, caramelized onions.",
    price: 12.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1594212586058-1f196f7c10b2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "b3",
    name: "Spicy Chicken Sandwich",
    description: "Crispy fried chicken breast, spicy mayo, pickles, on a toasted brioche bun.",
    price: 9.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "p1",
    name: "Margherita Pizza",
    description: "Fresh mozzarella, San Marzano tomatoes, fresh basil, and extra virgin olive oil.",
    price: 14.99,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a30536?auto=format&fit=crop&w=800&q=80",
    popular: true,
  },
  {
    id: "p2",
    name: "Pepperoni Feast",
    description: "Loaded with crispy pepperoni slices and a rich blend of italian cheeses.",
    price: 16.99,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "p3",
    name: "Truffle Mushroom",
    description: "Wild mushrooms, truffle oil, ricotta, and mozzarella on a white garlic base.",
    price: 18.99,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "s1",
    name: "Spicy Tuna Roll",
    description: "Fresh tuna, spicy mayo, cucumber, topped with sesame seeds.",
    price: 11.99,
    category: "Sushi",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    popular: true,
  },
  {
    id: "s2",
    name: "Dragon Roll",
    description: "Eel, cucumber, topped with thinly sliced avocado and eel sauce.",
    price: 14.99,
    category: "Sushi",
    image: "https://images.unsplash.com/photo-1615361200141-f45040f367be?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "t1",
    name: "Al Pastor Tacos",
    description: "Marinated pork, pineapple, cilantro, and onions on corn tortillas. (3 per order)",
    price: 10.99,
    category: "Tacos",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "t2",
    name: "Baja Fish Tacos",
    description: "Crispy battered cod, cabbage slaw, pico de gallo, and chipotle crema.",
    price: 12.99,
    category: "Tacos",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80",
    popular: true,
  },
  {
    id: "d1",
    name: "Molten Lava Cake",
    description: "Warm chocolate cake with a gooey center, served with vanilla bean ice cream.",
    price: 7.99,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "d2",
    name: "New York Cheesecake",
    description: "Classic creamy cheesecake with a graham cracker crust and strawberry compote.",
    price: 6.99,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dr1",
    name: "Craft Cola",
    description: "Locally brewed artisan cola with cane sugar.",
    price: 2.99,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dr2",
    name: "Mango Smoothie",
    description: "Fresh mangoes blended with yogurt and honey.",
    price: 5.99,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1546889708-3069c9b139db?auto=format&fit=crop&w=800&q=80",
  }
];
