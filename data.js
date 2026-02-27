
data.js
desi-swaad/assets/js


const MENU_DATA = [
    // Ramen / Starters
    { id: 1, name: "Premium Kebab", category: "Ramen", price: 105, rating: 4.8, description: "Succulent lamb kebabs marinated in secret spices.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0" },
    { id: 2, name: "Paneer Tikka", category: "Ramen", price: 180, rating: 4.5, description: "Grilled cottage cheese cubes with bell peppers.", image: "https://images.unsplash.com/photo-1567184109171-9661e389b1c5" },
    { id: 3, name: "Chicken 65", category: "Ramen", price: 210, rating: 4.7, description: "Deep-fried spicy chicken morsels from South India.", image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91" },
    { id: 4, name: "Hara Bhara Kebab", category: "Ramen", price: 160, rating: 4.3, description: "Healthy spinach and green pea patties.", image: "https://images.unsplash.com/photo-1606491956689-2ea8c5383c82" },
    { id: 23, name: "Fish Amritsari", category: "Ramen", price: 290, rating: 4.6, description: "Crispy batter-fried fish fillets with ajwain.", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2" },
    { id: 24, name: "Vegetable Momos", category: "Ramen", price: 120, rating: 4.4, description: "Steamed dumplings served with spicy chutney.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb" },
    // Breakfast
    { id: 5, name: "Kebab Burger", category: "Breakfast", price: 120, rating: 4.6, description: "Fusion burger with a spicy kebab patty.", image: "https://images.unsplash.com/photo-1571091718767-18b5c1457add" },
    { id: 6, name: "Masala Dosa", category: "Breakfast", price: 90, rating: 4.9, description: "Crispy crepe with spiced potato filling.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc" },
    { id: 7, name: "Chole Bhature", category: "Breakfast", price: 150, rating: 4.8, description: "Fluffy bhature with spicy chickpea curry.", image: "https://images.unsplash.com/photo-1599043513900-3575f078a994" },
    { id: 25, name: "Puri Bhaji", category: "Breakfast", price: 100, rating: 4.7, description: "Deep-fried wheat bread with potato curry.", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027" },
    { id: 26, name: "Idli Sambar", category: "Breakfast", price: 80, rating: 4.5, description: "Steamed rice cakes with lentil soup.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc" },
    // Lunch / Mains
    { id: 8, name: "Hyderabadi Biryani", category: "Lunch", price: 350, rating: 4.9, description: "Authentic slow-cooked aromatic chicken biryani.", image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8" },
    { id: 9, name: "Butter Chicken", category: "Lunch", price: 320, rating: 4.7, description: "Creamy tomato-based gravy with tender chicken.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398" },
    { id: 10, name: "Dal Makhani", category: "Lunch", price: 240, rating: 4.6, description: "Slow-cooked black lentils with cream and butter.", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d" },
    { id: 11, name: "Mutton Rogan Josh", category: "Lunch", price: 420, rating: 4.8, description: "Kashmiri style slow-cooked mutton curry.", image: "https://images.unsplash.com/photo-1588166524941-3bf61a7c41eb" },
    { id: 27, name: "Palak Paneer", category: "Lunch", price: 260, rating: 4.6, description: "Cottage cheese in a thick spinach puree.", image: "https://images.unsplash.com/photo-1601050633722-343d70398ba3" },
    { id: 28, name: "Veg Pulao", category: "Lunch", price: 200, rating: 4.4, description: "Fragrant rice with mixed seasonal vegetables.", image: "https://images.unsplash.com/photo-1596797038558-450f6b4d3600" },
    // Dinner
    { id: 12, name: "Tandoori Platter", category: "Dinner", price: 550, rating: 4.9, description: "Assorted tandoori items for the whole family.", image: "https://images.unsplash.com/photo-1514516348920-f319864a367a" },
    { id: 13, name: "Paneer Butter Masala", category: "Dinner", price: 280, rating: 4.5, description: "Rich and creamy cottage cheese curry.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7" },
    { id: 14, name: "Garlic Naan", category: "Dinner", price: 40, rating: 4.7, description: "Soft leavened bread with garlic and butter.", image: "https://images.unsplash.com/photo-1601303516478-43d9a0df4706" },
    { id: 29, name: "Malai Kofta", category: "Dinner", price: 300, rating: 4.8, description: "Potato and paneer balls in a rich gravy.", image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6" },
    { id: 30, name: "Kadai Chicken", category: "Dinner", price: 340, rating: 4.7, description: "Spicy chicken cooked in a traditional kadai.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398" },
    // Mexican (Fusion)
    { id: 15, name: "Desi Tacos", category: "Mexican", price: 180, rating: 4.4, description: "Fusion tacos with spicy Indian fillings.", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47" },
    { id: 16, name: "Chicken Quesadilla", category: "Mexican", price: 220, rating: 4.3, description: "Cheesy grilled tortilla with spiced chicken.", image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f" },
    // Italian (Fusion)
    { id: 17, name: "Chicken Tikka Pizza", category: "Italian", price: 380, rating: 4.8, description: "Hand-tossed pizza with smoky chicken tikka.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },
    { id: 18, name: "Masala Pasta", category: "Italian", price: 250, rating: 4.2, description: "Penne pasta in a spicy Indian-style gravy.", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9" },
    // Desserts
    { id: 19, name: "Gulab Jamun", category: "Desserts", price: 60, rating: 4.9, description: "Sweet milk dumplings in sugar syrup.", image: "https://images.unsplash.com/photo-1589114471223-dec0d8d572c6" },
    { id: 20, name: "Kulfi Falooda", category: "Desserts", price: 120, rating: 4.7, description: "Traditional frozen dairy dessert with noodles.", image: "https://images.unsplash.com/photo-1579954115545-a95591f28be0" },
    { id: 31, name: "Rasmalai", category: "Desserts", price: 80, rating: 4.9, description: "Soft cheese patties in sweetened milk.", image: "https://images.unsplash.com/photo-1589114471223-dec0d8d572c6" },
    // Drinks
    { id: 21, name: "Masala Chai", category: "Drinks", price: 30, rating: 4.9, description: "Spiced Indian tea with milk.", image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8" },
    { id: 22, name: "Mango Lassi", category: "Drinks", price: 80, rating: 4.8, description: "Creamy yogurt-based mango drink.", image: "https://images.unsplash.com/photo-1546173159-31514467ec69" },
    { id: 32, name: "Fresh Lime Soda", category: "Drinks", price: 60, rating: 4.5, description: "Zesty lime soda with sweet or salt option.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd" }
];
export default MENU_DATA;