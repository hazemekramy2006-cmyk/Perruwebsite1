// ========================================
// PERU CAFE - JAVASCRIPT
// ========================================

// Menu Data
const menuData = [
    // WAFFLES
    { name: "Lotus Waffle", desc: "Crispy golden waffle infused with the distinctive caramel and biscuit flavor of butter lotus spread. A delightful treat that combines warm waffle texture with the smooth creamy taste of lotus for a truly indulgent experience.", price: "EGP 100.00", category: "waffles", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80" },
    { name: "Pistachio Waffle", desc: "Crispy golden waffle topped with rich creamy pistachio sauce flavor.", price: "EGP 170.00", category: "waffles", image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&q=80" },
    { name: "Caramel Waffle", desc: "Golden crispy waffle drizzled with smooth caramel sauce and served warm for a delightful treat.", price: "EGP 90.00", category: "waffles", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80" },
    { name: "Nutella Waffle", desc: "Waffle with Nutella.", price: "EGP 90.00", category: "waffles", image: "https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?w=400&q=80" },
    { name: "Chocolate Waffle", desc: "A hot, thick, crispy-edged Belgian-style waffle generously drenched in sweet chocolate.", price: "EGP 90.00", category: "waffles", image: "https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?w=400&q=80" },
    { name: "White Chocolate Waffle", desc: "Crispy golden waffle topped with rich white chocolate creamy sauce for sweet taste an indulgent sweet treat.", price: "EGP 90.00", category: "waffles", image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&q=80" },
    { name: "Kinder Waffle", desc: "Delicious Kinder waffle topped with smooth Kinder sauce and a sprinkle of chocolate pieces. A perfect treat combining crispy waffle texture with creamy chocolate goodness.", price: "EGP 150.00", category: "waffles", image: "https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?w=400&q=80" },
    { name: "Oreo Waffle", desc: "Crispy golden waffle generously filled with crushed Oreo cookies biscuit and topped with whipped cream and chocolate drizzle for an indulgent treat.", price: "EGP 100.00", category: "waffles", image: "https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?w=400&q=80" },

    // CROISSANTS
    { name: "Mix Cheese Croissant", desc: "A warm, flaky butter croissant richly stuffed with a savory, melted cheese blend.", price: "EGP 130.00", category: "croissants", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Butter Croissant", desc: "A classic, golden, wildly flaky, and buttery fresh-baked Croissant pastry.", price: "EGP 95.00", category: "croissants", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Roast Beef Croissant", desc: "A savory breakfast pastry stuffing thin, premium roast beef slices into a buttery croissant.", price: "EGP 150.00", category: "croissants", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Smoked Turkey Croissant", desc: "A delicate, flaky croissant layered with savory slices of premium smoked turkey.", price: "EGP 130.00", category: "croissants", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },

    // MOJITOS
    { name: "Mojito Classic", desc: "The classic, thirst-quenching sparkling mocktail of lime, mint, and soda.", price: "EGP 100.00", category: "mojitos", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80" },
    { name: "Mojito Tropical", desc: "Passion Fruit, Pineapple, Kiwi.", price: "EGP 110.00", category: "mojitos", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80" },
    { name: "Mojito Berries", desc: "Red raspberry, Blueberry, Strawberry, Redberry.", price: "EGP 110.00", category: "mojitos", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80" },
    { name: "Mojito Redbull", desc: "An energizing twist on the classic mojito, infused with Redbull energy drink.", price: "EGP 160.00", category: "mojitos", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80" },

    // MATCHA
    { name: "Iced Mango Matcha", desc: "A vibrant, tropical iced drink layering sweet mango puree with premium earthy matcha.", price: "EGP 100.00", category: "matcha", image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80" },
    { name: "Iced Spanish Latte Matcha", desc: "Chilled matcha seamlessly blended with sweet, creamy condensed milk.", price: "EGP 110.00", category: "matcha", image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80" },
    { name: "Iced Mix Berries Matcha", desc: "A refreshing iced matcha brightened with a sweet-tart mixed berry flavor.", price: "EGP 100.00", category: "matcha", image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80" },
    { name: "Hot Honey Matcha", desc: "Warm, creamy matcha delicately sweetened with pure, comforting honey.", price: "EGP 100.00", category: "matcha", image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80" },
    { name: "Hot Spanish Latte Matcha", desc: "A warm, comforting matcha drink brilliantly sweetened with rich condensed milk.", price: "EGP 110.00", category: "matcha", image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80" },

    // ICE CREAM
    { name: "Lotus Ice Cream", desc: "Sweet, spiced soft serve ice cream flavored with iconic Lotus Biscoff crumbs.", price: "EGP 80.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },
    { name: "Pistachio Ice Cream", desc: "Nutty, and vibrant soft serve ice cream heavily infused with premium pistachio.", price: "EGP 130.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },
    { name: "Vanilla Ice Cream", desc: "A swirl of pure, remarkably smooth, and classic vanilla soft serve ice cream.", price: "EGP 50.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },
    { name: "Nutella Ice Cream", desc: "Soft serve ice cream heavily swirled with rich chocolate hazelnut Nutella.", price: "EGP 75.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },
    { name: "Oreo Ice Cream", desc: "Creamy vanilla soft serve ice cream generously studded with crunchy, chocolatey crushed Oreos.", price: "EGP 80.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },
    { name: "Caramel Ice Cream", desc: "Smooth, buttery, and sweet caramel-flavored soft serve ice cream.", price: "EGP 75.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },
    { name: "Strawberry Ice Cream", desc: "A bright, sweet, and fruity soft serve ice cream with fresh strawberry notes.", price: "EGP 75.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },
    { name: "Chocolate Ice Cream", desc: "A rich, deeply chocolatey, and creamy soft serve ice cream.", price: "EGP 75.00", category: "icecream", image: "https://images.unsplash.com/photo-1563805042-8964f8e825c7?w=400&q=80" },

    // SMOOTHIES
    { name: "Passion Peach Smoothie", desc: "A beautiful, sweet, and tangy tropical mix of peach and passion fruit.", price: "EGP 110.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Blue Passion Smoothie", desc: "A visually stunning, sweet and tangy tropical smoothie blend.", price: "EGP 110.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Passion Fruit Smoothie", desc: "A zesty, sweet, and wonderfully tropical blended passion fruit smoothie.", price: "EGP 100.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Blueberry Smoothie", desc: "A sweet, antioxidant-rich, and brightly colored icy blueberry smoothie.", price: "EGP 100.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Strawberry Mint Smoothie", desc: "A highly refreshing, icy blended smoothie of sweet strawberries and crisp mint.", price: "EGP 100.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Passion Mix Smoothie", desc: "A wildly tropical and exotic blended smoothie loaded with passion fruit flavors.", price: "EGP 110.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Mango Smoothie", desc: "A thick, sweet, and vibrantly tropical blended mango icy drink.", price: "EGP 100.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Redberries Smoothie", desc: "A vibrant, sweet-and-tart icy blend of mixed fresh red berries.", price: "EGP 100.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },
    { name: "Mango Kiwi Smoothie", desc: "A brightly colored, tangy, and sweet tropical fusion of kiwi and mango.", price: "EGP 110.00", category: "smoothies", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" },

    // FRESH JUICE
    { name: "Guava Fresh Juice", desc: "A thick, highly aromatic, and comforting fresh guava juice blend.", price: "EGP 80.00", category: "freshjuice", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80" },
    { name: "Orange Fresh Juice", desc: "A classic glass of natural, purely extracted, sweet orange juice.", price: "EGP 80.00", category: "freshjuice", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80" },
    { name: "Mango Fresh Juice", desc: "A thick, sweet, and incredibly rich tropical freshly blended mango juice.", price: "EGP 90.00", category: "freshjuice", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80" },
    { name: "Lemon Mint Fresh Juice", desc: "A classic, thirst-quenching blend of freshly squeezed lemon juice and crisp mint.", price: "EGP 70.00", category: "freshjuice", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80" },
    { name: "Strawberry Fresh Juice", desc: "A bright, refreshing, and naturally sweet juice made from fresh strawberries.", price: "EGP 90.00", category: "freshjuice", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80" },

    // PERU SPECIALS
    { name: "Iced Tiramisu Latte", desc: "Rich, creamy latte capturing coffee and mascarpone cream flavors of classic tiramisu.", price: "EGP 120.00", category: "specials", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Iced Spanish Latte", desc: "A sweet, chilled espresso drink perfectly blended with rich condensed milk.", price: "EGP 120.00", category: "specials", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Ice Salted Caramel Latte", desc: "A comforting, warm espresso drink balancing sweet caramel with a hint of sea salt.", price: "EGP 110.00", category: "specials", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Dubai Chimney Cake", desc: "Dubai chimney.", price: "EGP 170.00", category: "specials", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80" },
    { name: "Peru Boba Peach", desc: "Peach soda with peach boba.", price: "EGP 130.00", category: "specials", image: "https://images.unsplash.com/photo-1558855410-3112e253d704?w=400&q=80" },
    { name: "Peru Spanish Matcha", desc: "Fusion combining sweet Spanish latte elements with earthy, premium matcha green tea.", price: "EGP 110.00", category: "specials", image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80" },
    { name: "Peru Popcorn Milkshake", desc: "A unique, sweet and salty signature milkshake blended with buttery popcorn notes.", price: "EGP 130.00", category: "specials", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80" },
    { name: "Peru Frappuccino", desc: "The ultimate signature iced blended coffee, rich, creamy, and topped to perfection.", price: "EGP 150.00", category: "specials", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Peru Dulce De Leche Latte", desc: "The house's signature sweet latte, deeply flavored with rich, caramelized milk (dulce de leche).", price: "EGP 130.00", category: "specials", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },

    // BOBA
    { name: "Ice Latte Boba (Brown Sugar)", desc: "Brown Sugar.", price: "EGP 110.00", category: "boba", image: "https://images.unsplash.com/photo-1558855410-3112e253d704?w=400&q=80" },
    { name: "Peach Boba", desc: "Peach soda with peach boba.", price: "EGP 130.00", category: "boba", image: "https://images.unsplash.com/photo-1558855410-3112e253d704?w=400&q=80" },
    { name: "Passion Fruit Boba", desc: "Tangy, sweet, and tropical passion fruit drink packed with chewy boba.", price: "EGP 130.00", category: "boba", image: "https://images.unsplash.com/photo-1558855410-3112e253d704?w=400&q=80" },
    { name: "Green Apple Boba", desc: "A crisp, brightly sweet-tart green apple drink served with chewy boba pearls.", price: "EGP 130.00", category: "boba", image: "https://images.unsplash.com/photo-1558855410-3112e253d704?w=400&q=80" },
    { name: "Ice Latte Boba Tea (Vanilla, Hazelnut, Caramel)", desc: "A uniquely fun and chewy classic iced latte with the addition of boba balls.", price: "EGP 130.00", category: "boba", image: "https://images.unsplash.com/photo-1558855410-3112e253d704?w=400&q=80" },
    { name: "Ice Latte Boba (Brown Sugar)", desc: "A classic iced latte made uniquely fun and chewy with the addition of boba pearls.", price: "EGP 120.00", category: "boba", image: "https://images.unsplash.com/photo-1558855410-3112e253d704?w=400&q=80" },

    // MILKSHAKES
    { name: "Caramel/Chocolate Shake", desc: "A rich, indulgent milkshake loaded with your choice of sweet caramel or dark chocolate.", price: "EGP 110.00", category: "milkshakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80" },
    { name: "Oreo Shake", desc: "A creamy vanilla milkshake generously studded with crunchy, chocolatey crushed Oreos.", price: "EGP 110.00", category: "milkshakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80" },
    { name: "Vanilla Shake", desc: "A classic, thick, and ultra-creamy vanilla ice cream milkshake.", price: "EGP 90.00", category: "milkshakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80" },
    { name: "Strawberry/Mango Shake", desc: "A fruity, vibrant, and sweet blended milkshake in fresh strawberry or tropical mango.", price: "EGP 110.00", category: "milkshakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80" },
    { name: "Salted Caramel Popcorn Shake", desc: "A playful, sweet-and-salty milkshake mirroring the flavor of buttery caramel popcorn.", price: "EGP 130.00", category: "milkshakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80" },
    { name: "Lotus Special Shake", desc: "A thick, spiced milkshake heavily flavored Lotus Biscoff spread and cookie crumbs.", price: "EGP 110.00", category: "milkshakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80" },

    // SANDWICHES
    { name: "Grilled Chicken Breasts Sandwich", desc: "A healthy, protein-packed sandwich featuring tender, seasoned grilled chicken.", price: "EGP 175.00", category: "sandwiches", image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&q=80" },
    { name: "Tuna Sandwich", desc: "A refreshing, classic sandwich filled with flaked tuna, creamy mayonnaise, and veggies.", price: "EGP 135.00", category: "sandwiches", image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&q=80" },
    { name: "Chicken Cordon Bleu Sandwich", desc: "A rich, savory sandwich stuffed with crispy chicken, smoked meats, and melting cheese.", price: "EGP 160.00", category: "sandwiches", image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&q=80" },
    { name: "Mix Cheese Sandwich", desc: "A simple, savory, and comforting sandwich packed with a blend of melted cheeses.", price: "EGP 120.00", category: "sandwiches", image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&q=80" },
    { name: "Chicken Crunch Sandwich", desc: "A satisfyingly textured sandwich featuring an extra-crispy, golden-fried chicken breast. Comes with fries and sauce.", price: "EGP 175.00", category: "sandwiches", image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&q=80" },
    { name: "Smoked Turkey Sandwich", desc: "A classic, savory sandwich loaded with thin, premium slices of smoked turkey breast.", price: "EGP 135.00", category: "sandwiches", image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&q=80" },
    { name: "Roast Beef Sandwich", desc: "A hearty, filling sandwich featuring premium, thinly sliced savory roast beef.", price: "EGP 135.00", category: "sandwiches", image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&q=80" },

    // FRAPPE
    { name: "Salted Caramel Frappe", desc: "An icy, sweet-and-savory blended coffee drizzled with salted caramel.", price: "EGP 150.00", category: "frappe", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Classic Frappe", desc: "A traditional, chilled, and creamy blended icy coffee drink.", price: "EGP 110.00", category: "frappe", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Tiramisu Frappe", desc: "An icy, blended coffee treat flavored like the classic creamy Italian dessert.", price: "EGP 140.00", category: "frappe", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "White Mocha Frappe", desc: "A smooth, sweet blended iced coffee beautifully flavored with white chocolate.", price: "EGP 130.00", category: "frappe", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Peru Frappuccino Coffee Frappe", desc: "The house's signature creamy, blended iced coffee creation.", price: "EGP 150.00", category: "frappe", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
    { name: "Mocha Cookies Frappe", desc: "A rich, chocolatey blended coffee loaded with crunchy cookie pieces.", price: "EGP 140.00", category: "frappe", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },

    // DESSERTS
    { name: "Strawberry Cheese Cake", desc: "Classic creamy cheesecake beautifully topped with a sweet, vibrant strawberry compote.", price: "EGP 130.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Galaxy Mousse", desc: "A light, airy, and intensely chocolatey mousse crafted with smooth Galaxy chocolate.", price: "EGP 130.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Cheese Cake (Oreo, Lotus)", desc: "A classic, rich, and impeccably creamy baked cheesecake on a crumbly biscuit base.", price: "EGP 130.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Pistachio San Sebastian", desc: "A creamy, crustless Basque cheesecake decadently paired with a rich pistachio sauce.", price: "EGP 210.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Tiramisu", desc: "Classic Italian dessert beautifully layered with coffee-soaked ladyfingers and rich mascarpone.", price: "EGP 150.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Chocolate Cookie", desc: "A thick, chewy, freshly baked cookie loaded with melting chocolate chips.", price: "EGP 130.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Nutella Chocolate Cake", desc: "An impossibly moist, rich chocolate cake completely layered and covered in Nutella.", price: "EGP 130.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Pistachio Cake", desc: "A visually stunning, moist, and nutty cake heavily infused with premium pistachios.", price: "EGP 160.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Honey Cake", desc: "A traditional, deeply comforting Eastern European cake featuring thin layers of honey-infused sponge and sweet cream.", price: "EGP 120.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Blueberry Cheese Cake", desc: "Decadent baked cheesecake smothered in a rich, sweet, and tangy blueberry topping.", price: "EGP 140.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Cinnabon", desc: "A warm, soft, oven-baked cinnamon roll heavily generously frosted with sweet cream cheese.", price: "EGP 110.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Lotus San Sebastian", desc: "The famous crustless, burnt-top Basque cheesecake served with sweet Lotus Biscoff spread.", price: "EGP 150.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Pistachio Cheese Cake", desc: "A luxurious twist on a classic, richly flavored and topped with premium pistachio cream.", price: "EGP 180.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    { name: "Molten Cake", desc: "A warm, decadent chocolate cake with a rich, flowing liquid chocolate center.", price: "EGP 130.00", category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },

    // PANCAKES
    { name: "Oreo Mini Pancake", desc: "Delightful mini pancakes loaded with Oreo cookie pieces and served with sweet syrup.", price: "EGP 100.00", category: "pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80" },
    { name: "Caramel Mini Pancakes", desc: "Fluffy mini pancakes topped drizzled with rich caramel sauce.", price: "EGP 90.00", category: "pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80" },
    { name: "Chocolate Mini Pancake", desc: "A comforting bowl of bite-sized, fluffy pancakes completely smothered in melted chocolate.", price: "EGP 90.00", category: "pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80" },
    { name: "White Chocolate Mini Pancake", desc: "Fluffy mini pancakes topped with creamy white chocolate drizzle and a dusting of powdered sugar for a delightful sweet treat.", price: "EGP 90.00", category: "pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80" },
    { name: "Pistachio Mini Pancake", desc: "Delicate mini pancakes creamy pistachio sauce infused with roasted pistachio flavor topped with crushed pistachios and a drizzle of honey.", price: "EGP 170.00", category: "pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80" },
    { name: "Lotus Mini Pancake", desc: "Delightful mini pancakes infused with the distinctive Lotus biscuit flavor crispy edges and soft fluffy centers perfect for breakfast or a sweet snack.", price: "EGP 100.00", category: "pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80" },
    { name: "Nutella Small Pancake", desc: "Fluffy mini small pancakes topped with creamy Nutella chocolate spread for a delightful breakfast treat.", price: "EGP 90.00", category: "pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80" },

    // SWEET CROISSANTS
    { name: "Plain Croissant", desc: "A simple, elegant, and perfectly baked flaky French pastry.", price: "EGP 95.00", category: "croissants2", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Pistachio Croissant", desc: "A luxurious sweet croissant overflowing with a rich, nutty pistachio cream.", price: "EGP 150.00", category: "croissants2", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Kinder Croissant", desc: "Flaky croissant loaded stuffed with sweet, creamy Kinder chocolate.", price: "EGP 150.00", category: "croissants2", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Nutella Croissant", desc: "A warm, buttery croissant generously filled and topped with rich Nutella chocolate.", price: "EGP 115.00", category: "croissants2", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Pina Colada Croissant", desc: "A unique, tropical sweet croissant inspired by the flavors of pineapple and coconut.", price: "EGP 170.00", category: "croissants2", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },
    { name: "Strawberry Pastry Cream Croissant", desc: "A beautiful, sweet croissant filled with rich vanilla custard and fresh strawberries.", price: "EGP 160.00", category: "croissants2", image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&q=80" },

    // COFFEE
    { name: "Flat White", desc: "Espresso perfectly balanced with smooth, micro-foamed milk for a silky texture.", price: "EGP 90.00", category: "coffee", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Espresso", desc: "A single, robust, and highly concentrated shot of premium black coffee.", price: "EGP 60.00", category: "coffee", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Cortado", desc: "Equal parts robust espresso and warm, velvety steamed milk.", price: "EGP 80.00", category: "coffee", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Macchiato", desc: "A strong espresso shot added a gentle dash of foamed milk.", price: "EGP 70.00", category: "coffee", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Cappuccino", desc: "Classic espresso topped with steamed milk and a thick, airy layer of foam.", price: "EGP 100.00", category: "coffee", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },

    // HOT DRINKS
    { name: "Hot Chocolate", desc: "A rich, deeply chocolatey, and incredibly creamy hot cocoa drink.", price: "EGP 90.00", category: "hotdrinks", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80" },
    { name: "Hot Chocolate Tiramisu", desc: "A decadent, creamy hot chocolate infused with rich coffee and mascarpone notes.", price: "EGP 110.00", category: "hotdrinks", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80" },
    { name: "Tea", desc: "A soothing, freshly brewed cup of premium hot tea.", price: "EGP 40.00", category: "hotdrinks", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80" },
    { name: "Hot Chocolate Marshmallow", desc: "Rich hot cocoa topped beautifully with soft, melting marshmallows pieces.", price: "EGP 100.00", category: "hotdrinks", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80" },
    { name: "Tea With Milk", desc: "A comforting, classic cup of hot brewed tea smoothed out with warm milk.", price: "EGP 50.00", category: "hotdrinks", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80" },

    // CHIMNEY & KONAFA
    { name: "Dubai", desc: "Nutella and pistachio Konafa.", price: "EGP 170.00", category: "chimney", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80" },
    { name: "Chimney Original", desc: "Cinnamon sugar & Nutella.", price: "EGP 100.00", category: "chimney", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80" },
    { name: "French Chimney", desc: "Cinnamon sugar & creme pastry, strawberry.", price: "EGP 110.00", category: "chimney", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80" },

    // LATTES
    { name: "French Coffee (Hazelnut, Caramel)", desc: "Creamy French-style coffee sweetened with your choice of hazelnut or caramel flavor.", price: "EGP 80.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "French Coffee", desc: "A rich, creamy coffee brewed with milk for a softer, velvety texture.", price: "EGP 70.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Flavored Latte", desc: "A classic latte sweetened and customized with your favorite syrup flavor.", price: "EGP 110.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Caramel Macchiato", desc: "Steamed milk added espresso and generously drizzled with sweet caramel.", price: "EGP 110.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "White Mocha", desc: "A smooth, creamy, and sweet espresso drink crafted with white chocolate.", price: "EGP 110.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Spanish Latte", desc: "A warm, sweet, and comforting latte crafted with rich condensed milk.", price: "EGP 120.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Cookies & Dark Chocolate Latte", desc: "A comforting, indulgent latte combining dark chocolate and sweet cookie notes.", price: "EGP 110.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Dark Mocha", desc: "A deeply rich, comforting espresso drink made with dark chocolate and steamed milk.", price: "EGP 110.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Dulce De Leche Latte", desc: "Rich latte sweetened with smooth, creamy caramelized milk.", price: "EGP 130.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Latte", desc: "A smooth, comforting blend of espresso and plenty of warm, steamed milk.", price: "EGP 100.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Salted Caramel Latte Classic Coffee", desc: "A perfectly balanced hot latte blending sweet caramel with savory sea salt.", price: "EGP 120.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Ice Peru Double Shot", desc: "A bold, deeply energizing iced coffee featuring a strong double shot of espresso.", price: "EGP 130.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Pistachio Latte", desc: "A hot, creamy latte lavishly infused with a rich, nutty pistachio flavor.", price: "EGP 140.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Salted Caramel Latte", desc: "A perfectly balanced hot latte blending sweet caramel with savory sea salt.", price: "EGP 110.00", category: "lattes", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },

    // ICE TEA
    { name: "Ice Tea Peach", desc: "Classic, deeply refreshing chilled tea perfectly sweetened with peach flavor.", price: "EGP 100.00", category: "specials", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80" },

    // OFFERS
    { name: "4 Chimney Cake Offer", desc: "Get 4 chimney cakes instead of 2: 1 Dubai chimney, 2 French chimney, 1 Original chimney.", price: "EGP 350.00", category: "offers", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80", badge: "SPECIAL OFFER" }
];

// ========================================
// DOM Elements
// ========================================
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.querySelectorAll('.menu-tab');
const particlesContainer = document.getElementById('particles');
const pageLoader = document.getElementById('pageLoader');
const tabScrollLeft = document.getElementById('tabScrollLeft');
const tabScrollRight = document.getElementById('tabScrollRight');
const menuTabsContainer = document.getElementById('menuTabs');

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbar();
    initThemeToggle();
    initMobileMenu();
    initScrollAnimations();
    initBackToTop();
    initMenu();
    initParticles();
    initSmoothScroll();
    initTabScroll();
    initParallax();
    init3DTilt();
    initHeartButtons();
    initOpenStatus();
});

// ========================================
// Page Loader
// ========================================
function initLoader() {
    if (!pageLoader) return;

    window.addEventListener('load', () => {
        setTimeout(() => {
            pageLoader.classList.add('hidden');
        }, 1500);
    });
}

// ========================================
// Navbar Scroll Effect
// ========================================
function initNavbar() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

// ========================================
// Theme Toggle (Dark Mode)
// ========================================
function initThemeToggle() {
    const savedTheme = localStorage.getItem('peru-theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('peru-theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('peru-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ========================================
// Scroll Animations (3D & Smooth)
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-header, .about-content, .contact-content').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    document.querySelectorAll('.about-image').forEach(el => {
        el.classList.add('reveal-left');
        observer.observe(el);
    });

    document.querySelectorAll('.about-text').forEach(el => {
        el.classList.add('reveal-right');
        observer.observe(el);
    });

    document.querySelectorAll('.testimonials-rating').forEach(el => {
        el.classList.add('reveal-scale');
        observer.observe(el);
    });

    // Stagger animations for grids
    document.querySelectorAll('.testimonials-grid').forEach(grid => {
        grid.classList.add('stagger-children');
        observer.observe(grid);
    });

    // Observe menu items as they appear
    observeMenuItems();
}

function observeMenuItems() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.menu-item').forEach(el => observer.observe(el));
}

// ========================================
// Back to Top Button
// ========================================
function initBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// Menu System
// ========================================
function initMenu() {
    renderMenuItems('all');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.dataset.category;
            renderMenuItems(category);
        });
    });
}

function renderMenuItems(category) {
    const filteredItems = category === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === category);

    menuGrid.innerHTML = '';

    filteredItems.forEach((item, index) => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.style.transitionDelay = `${index * 0.03}s`;

        const badge = item.badge ? `<div class="menu-item-badge">${item.badge}</div>` : '';

        menuItem.innerHTML = `
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80'">
                ${badge}
            </div>
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${item.name}</h3>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                <p class="menu-item-desc">${item.desc}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-category">${getCategoryName(item.category)}</span>
                    <button class="menu-item-btn" aria-label="Add to favorites">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        `;

        menuGrid.appendChild(menuItem);

        // Trigger animation
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                menuItem.classList.add('visible');
            });
        });
    });

    observeMenuItems();
}

function getCategoryName(category) {
    const names = {
        'waffles': 'Waffles',
        'croissants': 'Savory Croissants',
        'mojitos': 'Mojitos',
        'matcha': 'Matcha',
        'icecream': 'Ice Cream',
        'smoothies': 'Smoothies',
        'freshjuice': 'Fresh Juice',
        'specials': 'Peru Specials',
        'boba': 'Boba Tea',
        'milkshakes': 'Milkshakes',
        'sandwiches': 'Sandwiches',
        'frappe': 'Frappe',
        'desserts': 'Desserts',
        'pancakes': 'Pancakes',
        'croissants2': 'Sweet Croissants',
        'coffee': 'Coffee',
        'hotdrinks': 'Hot Drinks',
        'chimney': 'Chimney & Konafa',
        'lattes': 'Lattes',
        'offers': 'Special Offers'
    };
    return names[category] || category;
}

// ========================================
// Tab Scroll Buttons
// ========================================
function initTabScroll() {
    if (!tabScrollLeft || !tabScrollRight || !menuTabsContainer) return;

    const scrollAmount = 200;

    tabScrollLeft.addEventListener('click', () => {
        menuTabsContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    tabScrollRight.addEventListener('click', () => {
        menuTabsContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}

// ========================================
// Particle System
// ========================================
function initParticles() {
    if (!particlesContainer) return;

    const particleCount = 25;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${15 + Math.random() * 20}s`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.width = `${2 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        particle.style.opacity = `${0.2 + Math.random() * 0.3}`;
        particlesContainer.appendChild(particle);
    }
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Parallax Effect for Hero
// ========================================
function initParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                if (scrolled < window.innerHeight) {
                    heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.4}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ========================================
// 3D Tilt Effect for Menu Cards
// ========================================
function init3DTilt() {
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.menu-item:hover');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 25;
            const rotateY = (centerX - x) / 25;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
    });

    document.addEventListener('mouseleave', () => {
        document.querySelectorAll('.menu-item').forEach(card => {
            card.style.transform = '';
        });
    });
}

// ========================================
// Heart Button Animation
// ========================================
function initHeartButtons() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.menu-item-btn');
        if (!btn) return;

        const icon = btn.querySelector('i');

        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            btn.classList.add('liked');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            btn.classList.remove('liked');
        }

        btn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 200);
    });
}

// ========================================
// Open/Closed Status
// ========================================
function initOpenStatus() {
    const statusElements = document.querySelectorAll('.contact-status');
    if (!statusElements.length) return;

    const now = new Date();
    const hour = now.getHours();
    const isOpen = hour >= 8 && hour < 2; // 8 AM to 2 AM (next day)

    statusElements.forEach(el => {
        if (isOpen) {
            el.classList.add('open');
            el.classList.remove('closed');
            el.querySelector('.status-text').textContent = 'Currently Open';
        } else {
            el.classList.add('closed');
            el.classList.remove('open');
            el.querySelector('.status-text').textContent = 'Currently Closed';
        }
    });
}

// ========================================
// Console Easter Egg
// ========================================
console.log('%c☕ PERU CAFE ☕', 'font-size: 24px; font-weight: bold; color: #5D3A1A; text-shadow: 2px 2px 0 #D4A574;');
console.log('%cMore Than Just Coffee', 'font-size: 14px; font-style: italic; color: #A67B5B;');
console.log('%cCrafted with love in Damietta, Egypt', 'font-size: 12px; color: #D4A574;');
console.log('%cWebsite by Peru Cafe Team', 'font-size: 11px; color: #8B5E3C;');
