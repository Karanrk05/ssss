import { MenuItem, MenuCategory, Review, GalleryItem } from '../types';
import cafeLogoImg from '../assets/images/glitters_cafe_logo_1787660662370.jpg';

export const CAFE_LOGO = cafeLogoImg;

export const CAFE_INFO = {
  name: "The Glitters Cafe",
  marathiName: "थे ग्लिटर्स कैफे",
  logo: cafeLogoImg,
  tagline: "Brewing Warmth, Gourmet Flavors & Glittering Moments in Pune",
  rating: 4.5,
  reviewCount: 62,
  priceRange: "₹200–400",
  priceDescription: "Affordable Premium Cafe & Bistro",
  phone: "095795 40603",
  phoneFormatted: "+91 95795 40603",
  whatsapp: "919579540603",
  email: "theglitterscafe@gmail.com",
  address: "The Glitters Cafe, near RAHEJA VISTAS PHASE-3, Autadwadi Handewadi, Mohammed Wadi, Pune, Maharashtra 411060",
  shortAddress: "Near Raheja Vistas Phase-3, Mohammed Wadi, Pune",
  plusCode: "FWC6+PR Pune, Maharashtra",
  landmark: "Near Raheja Vistas Phase-3, Autadwadi Handewadi Road",
  googleMapsUrl: "https://www.google.com/maps/place/The+Glitters+Cafe/@18.4718007,73.9120781,17z",
  googleReviewsUrl: "https://www.google.com/maps/place/The+Glitters+Cafe/@18.4718007,73.9120781,17z/data=!4m8!3m7!1s0x3bc2eb823bf9b485:0x296880efcdaa7acc!8m2!3d18.4718007!4d73.9120781!9m1!1b1!16s%2Fg%2F11y7t1kxvm",
  coordinates: {
    lat: 18.4718007,
    lng: 73.9120781,
  },
  openingHours: {
    days: "Monday – Sunday",
    time: "11:00 AM – 11:30 PM",
    closesAt: "11:30 PM",
    isOpenNow: true,
  },
  services: [
    { title: "Dine-in", desc: "Aesthetic indoor neon lounge & breezy outdoor seating with soothing music" },
    { title: "Takeaway", desc: "Fast takeaway packing for on-the-go coffee & fresh hot meals" },
    { title: "Delivery", desc: "Direct WhatsApp ordering & fast home delivery nearby" },
  ],
  amenities: [
    { name: "High-Speed WiFi", icon: "Wifi", desc: "Ideal for remote work & study sessions" },
    { name: "Power Sockets", icon: "Zap", desc: "Convenient charging ports at multiple tables" },
    { name: "Outdoor & Indoor Seating", icon: "Coffee", desc: "Breezy patio or cozy air-cooled neon vibe" },
    { name: "Board Games", icon: "Gamepad2", desc: "Fun board games for friendly hangouts" },
    { name: "Birthday & Party Setup", icon: "Sparkles", desc: "Custom celebration corner decoration available" },
    { name: "Pet Friendly", icon: "Heart", desc: "Friendly furry companions welcome in outdoor section" },
    { name: "Freshly Ground Coffee", icon: "Flame", desc: "100% Arabica & premium dark roast beans" },
    { name: "Parking Available", icon: "Car", desc: "Dedicated bike and easy car parking space" }
  ]
};

// Real Menu Cards provided in the user prompt
export const ORIGINAL_MENU_CARDS = [
  {
    id: "menu-page-1",
    title: "Beverages & Hot Coffee",
    category: "Coffee & Drinks",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkv_vJJ4o4KwA_SLNP1k-4lptcO63Uff429YHOK0pXurD1qBUvxK8yf31TRVrga3fZ_pzkjFltp8Mi-O6HJhTRk4iE-l7SqfoJKcyXQ0dLC5P0z8GIyzE42RNbfdtcFCHKRUvQwtnIA5kc=w1200",
    description: "Espresso, Cappuccino, Cafe Mocha, Latte, Hot Chocolate & Herbal Teas"
  },
  {
    id: "menu-page-2",
    title: "Cold Coffees & Frappes",
    category: "Iced Specials",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWlYKltspV80T4RkOMrbJuVgt3j4Ge_cpIksx0BWezaTfcuydr3LMZwpk-MRxfFPIoHJhq1EGGNqKV1Cp38QjSbmFt3DChyOh_kQgSZiyk_HdBm1r-gS5sBthC6F2kzY5dXIRwFzkD4LvFBO=w1200",
    description: "Glitters Special Cold Coffee, Hazelnut Cold Coffee, Irish Cream Frappe, Caramel Crunch"
  },
  {
    id: "menu-page-3",
    title: "Mocktails, Coolers & Thick Shakes",
    category: "Beverages",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWn2m6FkvKFjT0vRK8bOuUZFOx5u8oO1VMG1ETcHex1gQgrIeh1PylvSUOFQNGOcRtgDBbscGs_8np1fCzhwtL89PSvMirEF3ebjLknCLi7roqZe9n9VzjE0zA7Mc8WDbgw6lcYJRrRIvK2o=w1200",
    description: "Blue Lagoon, Virgin Mojito, Berry Blast, Oreo Shake, KitKat Shake, Belgian Chocolate"
  },
  {
    id: "menu-page-4",
    title: "Gourmet Woodfired Pizzas",
    category: "Pizzas",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWngO11p3toWAJ48TlOi_Iw590xCc5k01Oi6txXcrH9xIJ7giviWPuKPE3dLQaWm0HUY5UUD7W974zdU2z3D5Wof5qD2MJEgvuoujw52bugbLY7ycdvP7mn9bu1Sy9nZNSyZHcG285m2SNzU=w1200",
    description: "Classic Margherita, Farm Fresh, Paneer Tikka, Peri-Peri Chicken, Barbeque Feast"
  },
  {
    id: "menu-page-5",
    title: "Handcrafted Pastas & Italian Bowls",
    category: "Pastas",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkWikh4jveezfDy32ccoNNVh-LVwi6E54sefM4ROvqWpAeRMdkW3pfFrOZjFphAIC7FggqBa_GGeO_7Srbu5obutitSUFf9H32LaOHNZ2a8A2osyDus5ty6rss95ckVBy6ASfllNmAKKZ3c=w1200",
    description: "Creamy Alfredo, Spicy Arrabbiata, Signature Pink Sauce, Aglio e Olio, Baked Cheesy Lasagna"
  },
  {
    id: "menu-page-6",
    title: "Burgers, Sandwiches & Grilled Paninis",
    category: "Burgers & Sandwiches",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWk8lzOEGmg_bq2JAwHTn2isWLvn50CdWLolw909OS-HgMjrxdLGT8fkjRpxmt0Vda7e_LwRbtJMQZpwEvqFiim5X22YU2zjmTS5VTpQLdscVPSGC7kwgsPKojK1AbFpM3I6cvkN6oTKvx0M=w1200",
    description: "Crispy Veg Patty, Paneer Supreme, Crispy Chicken Zinger, Club Grilled Sandwiches"
  },
  {
    id: "menu-page-7",
    title: "Starters, Fries & Munchies",
    category: "Starters",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWntjBFEqp2EjNPcozKCArO8IiEtwibemu8gtPQSffG4UkPp4U8PnlajDJHaYQErFRc2PDCRMoYZLqbinbjpJnKJCKVKjspKFrrS0y2LZdlcEhvQ5PnjkB4K_WgUnDPMVILizHmewhlb9uWU=w1200",
    description: "Peri-Peri Masala Fries, Loaded Cheese Nachos, Cheese Garlic Bread, Crispy Chicken Strips"
  },
  {
    id: "menu-page-8",
    title: "Desserts, Sizzlers & Waffles",
    category: "Desserts",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkGGW350iLHFUnaSp1PCPsqn2bBhRwpx474uUvPSuY2T0ExmCQ_1n6b1DAaUPhLdrpTMcxfg5DhaUjOVWfW2aZlvREVulOxpyPqgapEhD3xA0ySsvpk8F0aelq_q3BFtHae9a-9WT40aTo=w1200",
    description: "Sizzling Chocolate Brownie with Ice Cream, Nutella Belgian Waffles, Choco Lava Cake"
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', name: 'Full Menu', icon: 'Sparkles', description: 'Explore our complete food & beverage offerings' },
  { id: 'coffee-hot', name: 'Hot Brews & Coffee', icon: 'Coffee', description: 'Freshly roasted beans with rich espresso aroma' },
  { id: 'coffee-cold', name: 'Cold Coffees & Frappes', icon: 'CupSoda', description: 'Chilled, creamy, thick signature blends' },
  { id: 'shakes-beverages', name: 'Mocktails & Shakes', icon: 'Wine', description: 'Refreshing fizz coolers and indulgent thick shakes' },
  { id: 'pizzas', name: 'Artisanal Pizzas', icon: 'Pizza', description: 'Crispy thin crust topped with mozzarella & fresh herbs' },
  { id: 'pastas', name: 'Gourmet Pastas', icon: 'Utensils', description: 'Al dente pasta tossed in rich authentic Italian sauces' },
  { id: 'burgers-sandwiches', name: 'Burgers & Sandwiches', icon: 'Sandwich', description: 'Stacked high with fresh crunchy veggies and melted cheese' },
  { id: 'starters-fries', name: 'Starters & Fries', icon: 'Flame', description: 'Golden crispy bites, loaded nachos & cheesy garlic bread' },
  { id: 'desserts', name: 'Desserts & Sizzlers', icon: 'Cake', description: 'Warm brownies, Belgian waffles and decadent desserts' },
];

export const DIGITAL_MENU_ITEMS: MenuItem[] = [
  // Hot Coffee
  {
    id: "c-hot-1",
    name: "Classic Cappuccino",
    marathiName: "क्लासिक कॅपुचिनो",
    description: "Rich double espresso with silky steamed milk, thick velvety froth, and dusted cocoa.",
    price: 130,
    category: "coffee-hot",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "c-hot-2",
    name: "Cafe Mocha Royale",
    marathiName: "कॅफे मोचा रॉयल",
    description: "Signature dark roast espresso combined with rich melted chocolate and creamy microfoam.",
    price: 160,
    category: "coffee-hot",
    isVeg: true,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "c-hot-3",
    name: "Hazelnut Latte",
    marathiName: "हेजलनट लाते",
    description: "Smooth espresso blended with roasted hazelnut syrup and warm textured milk.",
    price: 150,
    category: "coffee-hot",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "c-hot-4",
    name: "Belgian Hot Chocolate",
    marathiName: "बेल्जियन हॉट चॉकलेट",
    description: "Pure melted Belgian dark chocolate whisked with rich whole milk, topped with mini marshmallows.",
    price: 170,
    category: "coffee-hot",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&auto=format&fit=crop&q=80"
  },

  // Cold Coffee & Frappes
  {
    id: "c-cold-1",
    name: "The Glitters Signature Cold Coffee",
    marathiName: "द ग्लिटर्स स्पेशल कोल्ड कॉफी",
    description: "Our house-blend cold coffee with a double scoop of rich vanilla ice cream, chocolate drizzle, and gold sparkle dusting.",
    price: 160,
    category: "coffee-cold",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "c-cold-2",
    name: "Hazelnut Brownie Frappe",
    marathiName: "हेजलनट ब्राऊनी फ्रॅपे",
    description: "Crushed fudge brownie blended with hazelnut iced espresso, topped with whipped cream and brownie crumbles.",
    price: 190,
    category: "coffee-cold",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1579888944880-d98341245702?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "c-cold-3",
    name: "Irish Cream Iced Brew",
    marathiName: "आयरिश क्रीम आईस्ड ब्रू",
    description: "Slow-steeped cold brew infused with non-alcoholic Irish cream syrup over crystal ice.",
    price: 170,
    category: "coffee-cold",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80"
  },

  // Mocktails & Shakes
  {
    id: "mb-1",
    name: "Electric Blue Lagoon Mojito",
    marathiName: "इलेक्ट्रिक ब्लू लगून मोहीतो",
    description: "Zesty lime, fresh muddled mint leaves, blue curaçao essence, topped with sparkling fizz.",
    price: 140,
    category: "shakes-beverages",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "mb-2",
    name: "Oreo Overload Monster Shake",
    marathiName: "ओरिओ ओव्हरलोड मॉन्स्टर शेक",
    description: "Thick creamy shake blended with whole Oreo cookies, dark chocolate sauce, and chocolate wafer stick.",
    price: 180,
    category: "shakes-beverages",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "mb-3",
    name: "Watermelon Mint Refresher",
    marathiName: "वॉटरमेलन मिंट रिफ्रेशर",
    description: "Fresh cold-pressed watermelon puree, crushed mint, lemon twist and sparkling soda.",
    price: 130,
    category: "shakes-beverages",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=600&auto=format&fit=crop&q=80"
  },

  // Pizzas
  {
    id: "pz-1",
    name: "Paneer Tikka Makhani Pizza",
    marathiName: "पनीर टिक्का मखनी पिझ्झा",
    description: "Smoky tandoori paneer cubes, capsicum, red onions, makhani sauce base with 100% melted mozzarella cheese.",
    price: 260,
    category: "pizzas",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: true,
    spicyLevel: 2,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "pz-2",
    name: "Classic Margherita Supreme",
    marathiName: "क्लासिक मार्गरीटा सुप्रीम",
    description: "San Marzano style tomato concasse, fresh basil leaves, extra virgin olive oil, and double mozzarella cheese.",
    price: 210,
    category: "pizzas",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "pz-3",
    name: "Farmhouse Exotic Veggie",
    marathiName: "फार्महाऊस व्हेजी पिझ्झा",
    description: "Bell peppers, black olives, sweet corn, mushrooms, jalapenos, and Italian herbs.",
    price: 240,
    category: "pizzas",
    isVeg: true,
    spicyLevel: 1,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "pz-4",
    name: "Smoky BBQ Peri-Peri Chicken Pizza",
    marathiName: "स्मोकी बीबीक्यू चिकन पिझ्झा",
    description: "Tender shredded chicken marinated in fiery peri-peri spices, BBQ drizzle, caramelized onions, and loaded cheese.",
    price: 290,
    category: "pizzas",
    isVeg: false,
    isBestseller: true,
    spicyLevel: 2,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&auto=format&fit=crop&q=80"
  },

  // Pastas
  {
    id: "pst-1",
    name: "Signature Pink Sauce Penne",
    marathiName: "द ग्लिटर्स पिंक सॉस पास्ता",
    description: "Penne pasta tossed in our chef's signature fusion of tangy pomodoro tomato and rich creamy Alfredo sauce with sauteed bell peppers.",
    price: 240,
    category: "pastas",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d62817d2?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "pst-2",
    name: "Creamy Alfredo White Sauce Pasta",
    marathiName: "क्रीमी अल्फ्रेडो व्हाईट सॉस पास्ता",
    description: "Silky parmesan and butter cream sauce infused with roasted garlic, herbs, broccoli, and sweet corn.",
    price: 230,
    category: "pastas",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "pst-3",
    name: "Fiery Arrabbiata Red Sauce Pasta",
    marathiName: "स्पायसी अराबियाटा रेड सॉस पास्ता",
    description: "Spicy garlic tomato sauce with crushed chili flakes, kalamata olives, and fresh basil.",
    price: 220,
    category: "pastas",
    isVeg: true,
    spicyLevel: 3,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&auto=format&fit=crop&q=80"
  },

  // Burgers & Sandwiches
  {
    id: "bs-1",
    name: "Glitters Jumbo Crispy Burger",
    marathiName: "जंबो क्रिस्पी व्हेज बर्गर",
    description: "Double crispy herb patty layered with melted cheddar slice, spicy mayo, crisp lettuce, and pickled gherkins, served with fries.",
    price: 170,
    category: "burgers-sandwiches",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "bs-2",
    name: "Three-Tier Grilled Club Sandwich",
    marathiName: "थ्री-टीअर ग्रील्ड क्लब सँडविच",
    description: "Triple layered toasted jumbo bread stuffed with seasoned paneer, coleslaw, cheese blend, and house mint chutney.",
    price: 160,
    category: "burgers-sandwiches",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "bs-3",
    name: "Crispy Zinger Chicken Burger",
    marathiName: "क्रिस्पी झिंगर चिकन बर्गर",
    description: "Golden fried crunchy chicken breast fillet with chipotle sauce, iceberg lettuce, and cheese slice, served with fries.",
    price: 210,
    category: "burgers-sandwiches",
    isVeg: false,
    isBestseller: true,
    spicyLevel: 2,
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=600&auto=format&fit=crop&q=80"
  },

  // Starters & Fries
  {
    id: "st-1",
    name: "Peri-Peri Cheesy Loaded Fries",
    marathiName: "पेरी-पेरी चीझी लोडेड फ्राईज",
    description: "Crispy french fries tossed in African peri-peri spices, drenched in liquid warm cheddar and garlic mayo.",
    price: 150,
    category: "starters-fries",
    isVeg: true,
    isBestseller: true,
    spicyLevel: 2,
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "st-2",
    name: "Pull-Apart Stuffed Garlic Bread",
    marathiName: "स्टफ्ड गार्लिक ब्रेड",
    description: "Freshly baked baguette generously buttered with confit garlic, sweet corn, jalapenos, and stretchy mozzarella pull.",
    price: 160,
    category: "starters-fries",
    isVeg: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "st-3",
    name: "Crispy Cheese Corn Triangles",
    marathiName: "क्रिस्पी चीझ कॉर्न बाईट्स",
    description: "Golden crumbed molten cheese and American sweet corn parcels served with sweet chili dip.",
    price: 140,
    category: "starters-fries",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&auto=format&fit=crop&q=80"
  },

  // Desserts
  {
    id: "des-1",
    name: "Sizzling Chocolate Brownie with Vanilla",
    marathiName: "सिझलिंग चॉकलेट ब्राऊनी विथ व्हॅनिला",
    description: "Hot iron plate sizzler with warm walnut fudge brownie, topped with a scoop of vanilla ice cream and bubbling chocolate ganache.",
    price: 190,
    category: "desserts",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "des-2",
    name: "Nutella Loaded Belgian Waffle",
    marathiName: "न्युटेला बेल्जियन वॅफल",
    description: "Crispy warm waffle smothered with genuine Nutella spread, roasted almonds, and dark chocolate chips.",
    price: 170,
    category: "desserts",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&auto=format&fit=crop&q=80"
  },
];

export const CAFE_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Rohan Kulkarni",
    rating: 5,
    date: "2 weeks ago",
    comment: "The best new cafe in Mohammed Wadi! Situated right near Raheja Vistas Phase-3. Loved the cozy warm lighting and their Signature Cold Coffee is simply mindblowing. Pocket friendly pricing around ₹250/person.",
    avatarBg: "bg-amber-700",
    tag: "Signature Cold Coffee & Vibe"
  },
  {
    id: "rev-2",
    author: "Pooja Deshmukh",
    rating: 5,
    date: "1 month ago",
    comment: "The aesthetic neon decor is perfect for Instagram photos. We ordered the Pink Sauce Pasta and Stuffed Garlic Bread - both were fresh and mouthwatering. Friendly staff and open late till 11:30 PM!",
    avatarBg: "bg-rose-700",
    tag: "Pink Sauce Pasta & Ambience"
  },
  {
    id: "rev-3",
    author: "Aditya Shinde",
    rating: 5,
    date: "3 weeks ago",
    comment: "Great spot to work remotely with high speed WiFi and power sockets. Had the Hazelnut Latte and Peri Peri Loaded Fries. Very peaceful ambience during daytime and vibrant in the evening.",
    avatarBg: "bg-amber-600",
    tag: "Work Friendly & Fast WiFi"
  },
  {
    id: "rev-4",
    author: "Sneha Nair",
    rating: 4,
    date: "A month ago",
    comment: "Celebrated a friend's birthday here! The staff helped us with table setup and the Sizzling Brownie with Ice Cream was heavenly. Must visit if you are around Handewadi/Undri/Mohammed Wadi.",
    avatarBg: "bg-emerald-700",
    tag: "Birthday Celebration"
  },
  {
    id: "rev-5",
    author: "Vikram Patil",
    rating: 5,
    date: "Recent",
    comment: "Delicious thin crust pizza and awesome thick shakes. Service is prompt and the place is clean, stylish and very welcoming. Overall 10/10 experience in Pune.",
    avatarBg: "bg-purple-700",
    tag: "Pizza & Service"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Glitters Ambience & Outdoor Seating",
    category: "ambience",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmwqYP3ogafwFdDSZBhR-n0Dj4OnYfio1T_RYAlaingUdzZIQ8SJ-j7f-JKJ5OuQyxKV7aw0jcYjRn-Xiggfw-tnd8NTpMvKaVZonlZx3twOc3xmKKewC_4MpCa8IBgelti2T_H39gpUtj3=w1200",
    caption: "Warm amber glow, comfy outdoor patio & aesthetic cafe corners"
  },
  {
    id: "gal-2",
    title: "Authentic Hot Coffee & Brews",
    category: "coffee",
    url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop&q=80",
    caption: "Freshly roasted Arabica espresso poured with precision latte art"
  },
  {
    id: "gal-3",
    title: "Woodfired Cheesy Pizza",
    category: "food",
    url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&auto=format&fit=crop&q=80",
    caption: "Stone-baked artisan crust loaded with mozzarella and gourmet toppings"
  },
  {
    id: "gal-4",
    title: "Signature Cold Frappes & Monster Shakes",
    category: "coffee",
    url: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1000&auto=format&fit=crop&q=80",
    caption: "Thick ice cream shakes and whipped cream cold coffee perfection"
  },
  {
    id: "gal-5",
    title: "Gourmet Pasta & Starters",
    category: "food",
    url: "https://images.unsplash.com/photo-1621996346565-e3d5d62817d2?w=1000&auto=format&fit=crop&q=80",
    caption: "Handcrafted pasta in rich authentic Italian pink and white sauces"
  },
  {
    id: "gal-6",
    title: "Evening Neon Cafe Vibes",
    category: "ambience",
    url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000&auto=format&fit=crop&q=80",
    caption: "Relaxing atmosphere under golden pendant lamps and glowing neon signs"
  },
  {
    id: "gal-7",
    title: "Official Menu - Beverages & Coffees",
    category: "menu-cards",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkv_vJJ4o4KwA_SLNP1k-4lptcO63Uff429YHOK0pXurD1qBUvxK8yf31TRVrga3fZ_pzkjFltp8Mi-O6HJhTRk4iE-l7SqfoJKcyXQ0dLC5P0z8GIyzE42RNbfdtcFCHKRUvQwtnIA5kc=w1200",
    caption: "Original Printed Menu Card Page 1 - Hot & Cold Coffees"
  },
  {
    id: "gal-8",
    title: "Official Menu - Gourmet Pizzas & Pastas",
    category: "menu-cards",
    url: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWngO11p3toWAJ48TlOi_Iw590xCc5k01Oi6txXcrH9xIJ7giviWPuKPE3dLQaWm0HUY5UUD7W974zdU2z3D5Wof5qD2MJEgvuoujw52bugbLY7ycdvP7mn9bu1Sy9nZNSyZHcG285m2SNzU=w1200",
    caption: "Original Printed Menu Card Page 4 - Pizzas & Italian Specialties"
  }
];

export const FAQS = [
  {
    question: "Where is The Glitters Cafe located in Pune?",
    answer: "The Glitters Cafe is conveniently located near Raheja Vistas Phase-3, Autadwadi Handewadi, Mohammed Wadi, Pune, Maharashtra 411060 (Plus Code: FWC6+PR Pune). It is easily accessible from Undri, Handewadi, Hadapsar, and NIBM road."
  },
  {
    question: "What are the cafe timings?",
    answer: "We are open daily Monday through Sunday from 11:00 AM to 11:30 PM."
  },
  {
    question: "What is the average cost for two people?",
    answer: "The average spend is between ₹200 to ₹400 per person, making it an affordable luxury cafe experience for students, couples, remote workers, and families."
  },
  {
    question: "Do you have work-friendly facilities and WiFi?",
    answer: "Yes! We have high-speed complimentary WiFi, quiet comfortable seating, and multiple power charging sockets making it ideal for working or studying over coffee."
  },
  {
    question: "Can I host birthday parties or celebrate special occasions?",
    answer: "Absolutely! We take custom table reservations for birthdays, anniversaries, and casual get-togethers with special celebration corner setups and dessert sizzlers."
  },
  {
    question: "How can I order takeaway or home delivery?",
    answer: "You can place your order directly via our interactive online cart on this website which sends your customized order to our official WhatsApp (+91 95795 40603), or call us directly."
  }
];
