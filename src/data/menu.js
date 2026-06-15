// Real menu data from Nature's Cafe & Restaurant's printed menu
// All prices in ₹ — accurate to the latest printed menu

import chickenLeg from "../assets/menu/chicken-leg.jpg";
import chickenChest from "../assets/menu/chicken-chest.jpg";
import chickenWings from "../assets/menu/chicken-wings.jpg";
import chickenPakora from "../assets/menu/chicken-pakora.jpg";
import chickenPopcornFull from "../assets/menu/chicken-popcorn-full.jpg";
import chickenPopcornHalf from "../assets/menu/chicken-popcorn-half.jpg";
import szechwanChickenPizza from "../assets/menu/szechwan-chicken-pizza.jpg";
import butterChickenPizza from "../assets/menu/butter-chicken-pizza.jpg";
import spicyChickenPizza from "../assets/menu/spicy-chicken-pizza.jpg";
import tikhaTikhaChickenPizza from "../assets/menu/tikha-tikha-chicken-pizza.jpg";
import bbqChickenPizza from "../assets/menu/bbq-chicken-pizza.jpg";
import friedChickenPizza from "../assets/menu/fried-chicken-pizza.jpg";
import paneerPizza from "../assets/menu/paneer-pizza.jpg";
import mushroomPizza from "../assets/menu/mushroom-pizza.jpg";
import vegPizza from "../assets/menu/veg-pizza.jpg";
import cornCheesePizza from "../assets/menu/corn-cheese-pizza.jpg";
import coldCoffeeXl from "../assets/menu/cold-coffee-xl.jpg";
import coldCoffeeRegular from "../assets/menu/cold-coffee-regular.jpg";
import hotCoffeeLarge from "../assets/menu/hot-coffee-large.jpg";
import hotCoffeeSmall from "../assets/menu/hot-coffee-small.jpg";
import szechwanChickenBurger from "../assets/menu/szechwan-chicken-burger.jpg";
import tikhaTikhaChickenBurger from "../assets/menu/tikha-tikha-chicken-burger.jpg";
import crunchyChickenBurger from "../assets/menu/crunchy-chicken-burger.jpg";
import mixedChow from "../assets/menu/mixed-chow.jpg";
import chickenChow from "../assets/menu/chicken-chow.jpg";
import eggChow from "../assets/menu/egg-chow.jpg";
import vegChow from "../assets/menu/veg-chow.jpg";
import periPeriFrenchFries from "../assets/menu/peri-peri-french-fries.jpg";
import saltedFrenchFries from "../assets/menu/salted-french-fries.jpg";
import szechwanChickenMomo from "../assets/menu/szechwan-chicken-momo.jpg";
import friedChickenMomo from "../assets/menu/fried-chicken-momo.jpg";
import steamMomo from "../assets/menu/steam-momo.jpg";
import chickenCheesyButterCorn from "../assets/menu/chicken-cheesy-butter-corn.jpg";
import butterCorn from "../assets/menu/butter-corn.jpg";

export const restaurant = {
  name: "Nature's Cafe & Restaurant",
  tagline: "Garden-side comfort food, slow afternoons & a fireplace that never goes out",
  rating: 4.7,
  reviewCount: 195,
  priceRange: "₹25–159 per person",
  address: "Sahapara, Amta, West Bengal 711401",
  whatsapp: "919064054041",
  whatsappDisplay: "090640 54041",
  halal: true,
  deliveryRadius: "2km",
  hours: {
    today: "Closes soon · 10 PM",
    sunday: "Opens 4 PM Sun",
  },
  tags: ["100% Halal", "Free delivery within 2km", "Fireplace"],
  reviewSummary:
    "Diners love the pizza and KFC-style fried chicken, the welcoming fireplace-lit ambience, and the friendly, attentive staff — all at prices that feel like a steal.",
  testimonials: [
    {
      text: "Very good behaviour of staff, and lovely place, and food is worth the value.",
      author: "Local Guide",
    },
    {
      text: "Ordered the chicken pan-fried momos and a cold coffee — both were excellent.",
      author: "Verified Diner",
    },
    {
      text: "A very good place, and the service is awesome.",
      author: "Regular Customer",
    },
  ],
};

export const categories = [
  { id: "popular", name: "Popular Picks" },
  { id: "fried", name: "Fried" },
  { id: "non-veg-pizza", name: "Non Veg Pizza" },
  { id: "veg-pizza", name: "Veg Pizza" },
  { id: "coffee", name: "Coffee" },
  { id: "burger", name: "Burger" },
  { id: "chow", name: "Chow" },
  { id: "french-fries", name: "French Fries" },
  { id: "momo", name: "Momo" },
  { id: "corn", name: "Corn" },
];

export const menuItems = [
  // ═══════════════ FRIED ═══════════════
  {
    id: "chicken-leg",
    name: "Chicken Leg",
    category: "fried",
    description: "Crispy golden-fried chicken leg, seasoned and cooked to juicy perfection.",
    price: 75,
    popular: true,
    color: "#D97D54",
    accent: "#E8B86D",
    image: chickenLeg,
  },
  {
    id: "chicken-chest",
    name: "Chicken Chest",
    category: "fried",
    description: "Tender chicken breast fried in a crunchy spiced coating, served piping hot.",
    price: 75,
    popular: false,
    color: "#D9A23B",
    accent: "#F5EFE3",
    image: chickenChest,
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    category: "fried",
    description: "Bite-sized wings fried to a crisp golden crunch, perfect for sharing.",
    price: 45,
    popular: false,
    color: "#E0B97D",
    accent: "#C1432B",
    image: chickenWings,
  },
  {
    id: "chicken-pakora",
    name: "Chicken Pakora",
    category: "fried",
    description: "Spiced, batter-fried chicken pieces — a happy-hour favourite served hot.",
    price: 30,
    popular: false,
    color: "#D9A23B",
    accent: "#1B2E1F",
    image: chickenPakora,
  },
  {
    id: "chicken-popcorn-full",
    name: "Chicken Popcorn Full",
    category: "fried",
    description: "A full serving of pop-sized crispy chicken bites, seasoned all the way through.",
    price: 110,
    popular: false,
    color: "#C1432B",
    accent: "#E8B86D",
    image: chickenPopcornFull,
  },
  {
    id: "chicken-popcorn-half",
    name: "Chicken Popcorn Half",
    category: "fried",
    description: "Half portion of our signature crispy chicken popcorn — great as a starter.",
    price: 70,
    popular: false,
    color: "#C1432B",
    accent: "#F5EFE3",
    image: chickenPopcornHalf,
  },
  {
    id: "add-mayo-dips-fried",
    name: "Add Mayo Dips",
    category: "fried",
    description: "Creamy mayo dipping sauce — ₹10 for small, ₹15 for large.",
    price: 10,
    popular: false,
    color: "#F5EFE3",
    accent: "#7C9A6A",
  },

  // ═══════════════ NON VEG PIZZA ═══════════════
  {
    id: "szechwan-chicken-pizza",
    name: "Szechwan Chicken Pizza",
    category: "non-veg-pizza",
    description: "Loaded with fiery Szechwan chicken, bell peppers, onions and gooey mozzarella.",
    price: 159,
    popular: true,
    color: "#C1432B",
    accent: "#E8B86D",
    image: szechwanChickenPizza,
  },
  {
    id: "butter-chicken-pizza",
    name: "Butter Chicken Pizza",
    category: "non-veg-pizza",
    description: "Rich butter chicken gravy meets melted cheese on a hand-stretched pizza base.",
    price: 149,
    popular: false,
    color: "#D97D54",
    accent: "#E0B97D",
    image: butterChickenPizza,
  },
  {
    id: "spicy-chicken-pizza",
    name: "Spicy Chicken Pizza",
    category: "non-veg-pizza",
    description: "Spice-marinated chicken chunks with jalapeños and a generous cheese pull.",
    price: 139,
    popular: false,
    color: "#C1432B",
    accent: "#7C9A6A",
    image: spicyChickenPizza,
  },
  {
    id: "tikha-tikha-chicken-pizza",
    name: "Tikha Tikha Chicken Pizza",
    category: "non-veg-pizza",
    description: "Extra-hot spiced chicken on a crispy base — for those who love real heat.",
    price: 139,
    popular: false,
    color: "#D97D54",
    accent: "#C1432B",
    image: tikhaTikhaChickenPizza,
  },
  {
    id: "bbq-chicken-pizza",
    name: "BBQ Chicken Pizza",
    category: "non-veg-pizza",
    description: "Smoky BBQ-glazed chicken with caramelised onions and melted mozzarella.",
    price: 139,
    popular: false,
    color: "#6F4E37",
    accent: "#D97D54",
    image: bbqChickenPizza,
  },
  {
    id: "fried-chicken-pizza",
    name: "Fried Chicken Pizza",
    category: "non-veg-pizza",
    description: "Crispy fried chicken strips over a bed of cheese sauce on golden pizza crust.",
    price: 129,
    popular: false,
    color: "#E8B86D",
    accent: "#D97D54",
    image: friedChickenPizza,
  },
  {
    id: "add-extra-mozzarella-nv",
    name: "Add Extra Mozzarella Cheese",
    category: "non-veg-pizza",
    description: "Extra layer of premium mozzarella for the ultimate cheese pull.",
    price: 50,
    popular: false,
    color: "#F5EFE3",
    accent: "#E8B86D",
  },

  // ═══════════════ VEG PIZZA ═══════════════
  {
    id: "paneer-pizza",
    name: "Paneer Pizza",
    category: "veg-pizza",
    description: "Cubes of soft paneer with capsicum and onion on a cheesy pizza base.",
    price: 129,
    popular: false,
    color: "#E8B86D",
    accent: "#7C9A6A",
    image: paneerPizza,
  },
  {
    id: "mushroom-pizza",
    name: "Mushroom Pizza",
    category: "veg-pizza",
    description: "Sliced mushrooms with herbs and melted cheese on a thin crispy crust.",
    price: 129,
    popular: false,
    color: "#A8B89A",
    accent: "#E0B97D",
    image: mushroomPizza,
  },
  {
    id: "veg-pizza",
    name: "Veg Pizza",
    category: "veg-pizza",
    description: "A classic mix of garden-fresh vegetables topped with mozzarella cheese.",
    price: 109,
    popular: false,
    color: "#7C9A6A",
    accent: "#D97D54",
    image: vegPizza,
  },
  {
    id: "corn-cheese-pizza",
    name: "Corn Cheese Pizza",
    category: "veg-pizza",
    description: "Sweet corn kernels blanketed in melted cheese on a golden hand-tossed base.",
    price: 99,
    popular: false,
    color: "#E8B86D",
    accent: "#F5EFE3",
    image: cornCheesePizza,
  },
  {
    id: "add-extra-mozzarella-veg",
    name: "Add Extra Mozzarella Cheese",
    category: "veg-pizza",
    description: "Extra layer of premium mozzarella for the ultimate cheese pull.",
    price: 50,
    popular: false,
    color: "#F5EFE3",
    accent: "#E8B86D",
  },

  // ═══════════════ COFFEE ═══════════════
  {
    id: "cold-coffee-xl",
    name: "Cold Coffee Extra Large with Extra Chocolate and Ice Cream",
    category: "coffee",
    description: "An XL glass of chilled coffee loaded with chocolate syrup and a scoop of ice cream.",
    price: 79,
    popular: true,
    color: "#6F4E37",
    accent: "#F5EFE3",
    image: coldCoffeeXl,
  },
  {
    id: "cold-coffee-regular",
    name: "Cold Coffee Regular",
    category: "coffee",
    description: "Classic chilled coffee blended smooth — refreshing any time of day.",
    price: 59,
    popular: false,
    color: "#6F4E37",
    accent: "#E0B97D",
    image: coldCoffeeRegular,
  },
  {
    id: "hot-coffee-large",
    name: "Hot Coffee (Large)",
    category: "coffee",
    description: "A large cup of freshly brewed hot coffee to warm you up by the fireplace.",
    price: 35,
    popular: false,
    color: "#6F4E37",
    accent: "#D97D54",
    image: hotCoffeeLarge,
  },
  {
    id: "hot-coffee-small",
    name: "Hot Coffee (Small)",
    category: "coffee",
    description: "A quick, comforting cup of hot coffee — perfect for a short break.",
    price: 25,
    popular: false,
    color: "#6F4E37",
    accent: "#B8C9A8",
    image: hotCoffeeSmall,
  },

  // ═══════════════ BURGER ═══════════════
  {
    id: "szechwan-chicken-burger",
    name: "Szechwan Chicken Burger",
    category: "burger",
    description: "Crispy chicken patty in a spicy Szechwan sauce with lettuce and mayo in a toasted bun.",
    price: 89,
    popular: false,
    color: "#C1432B",
    accent: "#7C9A6A",
    image: szechwanChickenBurger,
  },
  {
    id: "tikha-tikha-chicken-burger",
    name: "Tikha Tikha Chicken Burger",
    category: "burger",
    description: "Extra-hot crunchy chicken burger loaded with fiery sauce and pickled onions.",
    price: 89,
    popular: false,
    color: "#D97D54",
    accent: "#E8B86D",
    image: tikhaTikhaChickenBurger,
  },
  {
    id: "crunchy-chicken-burger",
    name: "Crunchy Chicken Burger",
    category: "burger",
    description: "A thick, crunchy-coated chicken fillet in a soft bun with fresh veggies.",
    price: 79,
    popular: false,
    color: "#E0B97D",
    accent: "#7C9A6A",
    image: crunchyChickenBurger,
  },
  {
    id: "add-extra-cheese-burger",
    name: "Add Extra Cheese",
    category: "burger",
    description: "A slice of melty cheese to take your burger to the next level.",
    price: 15,
    popular: false,
    color: "#E8B86D",
    accent: "#F5EFE3",
  },

  // ═══════════════ CHOW ═══════════════
  {
    id: "mixed-chow",
    name: "Mixed Chow",
    category: "chow",
    description: "Wok-tossed noodles with chicken, egg and fresh vegetables in a smoky soy glaze.",
    price: 80,
    popular: false,
    color: "#D97D54",
    accent: "#7C9A6A",
    image: mixedChow,
  },
  {
    id: "chicken-chow",
    name: "Chicken Chow",
    category: "chow",
    description: "Stir-fried noodles loaded with tender chicken strips and crunchy veggies.",
    price: 70,
    popular: false,
    color: "#D9A23B",
    accent: "#C1432B",
    image: chickenChow,
  },
  {
    id: "egg-chow",
    name: "Egg Chow",
    category: "chow",
    description: "Classic chow mein tossed with fluffy scrambled egg and spring onions.",
    price: 50,
    popular: false,
    color: "#E8B86D",
    accent: "#7C9A6A",
    image: eggChow,
  },
  {
    id: "veg-chow",
    name: "Veg Chow",
    category: "chow",
    description: "Garden-fresh vegetables stir-fried with noodles in a light soy-garlic sauce.",
    price: 45,
    popular: false,
    color: "#7C9A6A",
    accent: "#E8B86D",
    image: vegChow,
  },

  // ═══════════════ FRENCH FRIES ═══════════════
  {
    id: "peri-peri-french-fries",
    name: "Peri Peri French Fries",
    category: "french-fries",
    description: "Golden fries dusted with a tangy-spicy peri peri seasoning.",
    price: 59,
    popular: false,
    color: "#C1432B",
    accent: "#E8B86D",
    image: periPeriFrenchFries,
  },
  {
    id: "salted-french-fries",
    name: "Salted French Fries",
    category: "french-fries",
    description: "Crispy, lightly salted classic fries — the perfect side to any order.",
    price: 49,
    popular: false,
    color: "#E8B86D",
    accent: "#F5EFE3",
    image: saltedFrenchFries,
  },
  {
    id: "add-mayo-dips-fries",
    name: "Add Mayo Dips",
    category: "french-fries",
    description: "Creamy mayo dipping sauce — ₹10 for small, ₹15 for large.",
    price: 10,
    popular: false,
    color: "#F5EFE3",
    accent: "#7C9A6A",
  },

  // ═══════════════ MOMO ═══════════════
  {
    id: "szechwan-chicken-momo",
    name: "Szechwan Chicken Momo",
    category: "momo",
    description: "Steamed chicken momos tossed in a fiery Szechwan chilli sauce.",
    price: 80,
    popular: false,
    color: "#C1432B",
    accent: "#E0B97D",
    image: szechwanChickenMomo,
  },
  {
    id: "fried-chicken-momo",
    name: "Fried Chicken Momo",
    category: "momo",
    description: "Chicken-stuffed momos deep-fried to a golden crisp, served with chutney.",
    price: 60,
    popular: false,
    color: "#E0B97D",
    accent: "#C1432B",
    image: friedChickenMomo,
  },
  {
    id: "steam-momo",
    name: "Steam Momo",
    category: "momo",
    description: "Soft, steamed dumplings filled with spiced chicken and served with house chutney.",
    price: 50,
    popular: false,
    color: "#B8C9A8",
    accent: "#7C9A6A",
    image: steamMomo,
  },

  // ═══════════════ CORN ═══════════════
  {
    id: "chicken-cheesy-butter-corn",
    name: "Chicken Cheesy Butter Corn",
    category: "corn",
    description: "Sweet buttered corn loaded with shredded chicken and melted cheese.",
    price: 99,
    popular: false,
    color: "#E8B86D",
    accent: "#D97D54",
    image: chickenCheesyButterCorn,
  },
  {
    id: "butter-corn",
    name: "Butter Corn",
    category: "corn",
    description: "Golden corn kernels tossed in warm butter with a pinch of salt and spice.",
    price: 59,
    popular: false,
    color: "#E8B86D",
    accent: "#7C9A6A",
    image: butterCorn,
  },
];

export const popularItems = menuItems.filter((item) => item.popular);
