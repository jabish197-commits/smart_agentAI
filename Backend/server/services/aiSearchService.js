import Product from "../models/Product.js";

// ==========================================
// Parse AI Search Query
// ==========================================

const parseSearchQuery = async (query) => {

    const prompt = `
You are an AI search engine for a shopping app.

User search:
${query}

Extract shopping intent.

Return only valid JSON with this exact shape:
{
  "keyword": "main product keyword",
  "category": "category or empty string",
  "brand": "brand or empty string",
  "minPrice": 0,
  "maxPrice": 0,
  "minRating": 0,
  "inStockOnly": false,
  "sortBy": "relevance | priceLow | priceHigh | rating"
}
`;

    const aiResponse = await askGemini(prompt);

    try {

        return JSON.parse(

            aiResponse

                .replace(/```json/g, "")

                .replace(/```/g, "")

                .trim()

        );

    }

    catch (error) {

        return {

            keyword: query,

            category: "",

            brand: "",

            minPrice: 0,

            maxPrice: 0,

            minRating: 0,

            inStockOnly: false,

            sortBy: "relevance"

        };

    }

};

// ==========================================
// Normalize Search Intent
// ==========================================

const ignoredSearchWords = [
    "a",
    "an",
    "and",
    "best",
    "buy",
    "for",
    "give",
    "i",
    "in",
    "me",
    "of",
    "product",
    "products",
    "search",
    "show",
    "the",
    "to",
    "want"
];

const categoryAliases = {
    shoes: ["shoe", "shoes", "sneaker", "sneakers", "running shoe", "sports shoe"],
    fashion: ["fashion", "shirt", "shirts", "dress", "jeans", "clothes", "clothing"],
    furniture: ["furniture", "sofa", "chair", "table", "bed", "desk", "wardrobe", "shelf", "recliner"],
    mobiles: ["mobile", "mobiles", "phone", "phones", "smartphone", "smartphones", "iphone"],
    laptops: ["laptop", "laptops", "notebook", "computer"],
    headphones: ["headphone", "headphones", "earphone", "earphones", "earbud", "earbuds", "audio"],
    smartwatches: ["watch", "watches", "smartwatch", "smartwatches"],
    cameras: ["camera", "cameras", "dslr"],
    televisions: ["tv", "television", "televisions"],
    gaming: ["gaming", "console", "controller"]
};

const fallbackCatalog = {
    mobiles: [
        ["iPhone 17 Lavender", "Apple", 79999, 4.9, 18, "Lavender iPhone with bright display, fast performance, and all-day battery."],
        ["iPhone 17 Pro Titanium Blue", "Apple", 124999, 4.9, 12, "Premium titanium iPhone with pro camera system and high refresh display."],
        ["iPhone 16 Pink", "Apple", 69999, 4.8, 21, "Pink iPhone with smooth performance, strong camera, and iOS intelligence features."],
        ["iPhone 16e Midnight", "Apple", 54999, 4.6, 34, "Compact iPhone experience with reliable battery and clean midnight finish."],
        ["Samsung Galaxy S26 Ultra Silver", "Samsung", 119999, 4.9, 15, "Ultra Samsung flagship with zoom camera, stylus support, and vivid display."],
        ["Samsung Galaxy S26 Mint", "Samsung", 74999, 4.7, 26, "Mint Galaxy phone with AMOLED display, fast charging, and premium cameras."],
        ["Samsung Galaxy A56 Navy", "Samsung", 32999, 4.5, 42, "Balanced Galaxy A series phone with long battery and smooth display."],
        ["Samsung Galaxy M56 Graphite", "Samsung", 27999, 4.4, 53, "Large battery Samsung phone for streaming, gaming, and everyday use."],
        ["OnePlus 14 Emerald Green", "OnePlus", 64999, 4.8, 22, "Fast OnePlus phone with clean software, flagship processor, and green finish."],
        ["OnePlus Nord 6 Marble White", "OnePlus", 29999, 4.5, 48, "Nord phone with fast charging, smooth display, and stylish white design."],
        ["Vivo V50 Aura Light", "Vivo", 36999, 4.6, 37, "Camera-focused Vivo phone with portrait lighting and sleek design."],
        ["Vivo Y400 Ocean Blue", "Vivo", 18999, 4.3, 61, "Everyday Vivo phone with big battery, bright display, and blue finish."],
        ["Xiaomi 16 Pro Ceramic Black", "Xiaomi", 59999, 4.7, 19, "Xiaomi flagship with sharp camera, fast charging, and ceramic black design."],
        ["Redmi Note 16 Pro Sunrise Gold", "Xiaomi", 24999, 4.4, 57, "Value Redmi phone with strong battery, AMOLED display, and gold finish."],
        ["Realme GT 8 Racing Yellow", "Realme", 39999, 4.5, 28, "Performance Realme phone with gaming processor and bold yellow design."],
        ["Realme Narzo 90 Ice Blue", "Realme", 15999, 4.2, 73, "Budget Realme phone with large display, reliable battery, and blue finish."],
        ["Oppo Reno 14 Pearl White", "Oppo", 35999, 4.5, 33, "Slim Oppo phone with portrait camera and pearl white styling."],
        ["Motorola Edge 70 Forest Green", "Motorola", 31999, 4.4, 39, "Clean Android Motorola phone with curved display and forest green finish."],
        ["Nothing Phone 4 Transparent", "Nothing", 45999, 4.6, 25, "Transparent design phone with unique lighting and smooth performance."],
        ["Google Pixel 11 Obsidian", "Google", 72999, 4.8, 17, "Pixel phone with AI camera, clean Android, and obsidian black finish."]
    ],
    shoes: [
        ["Nike Air Zoom Runner", "Nike", 4299, 4.8, 36, "Lightweight running shoes with soft cushioning and breathable mesh."],
        ["Adidas Ultraboost Street", "Adidas", 6999, 4.7, 24, "Responsive everyday sneakers for training, walking, and casual wear."],
        ["Puma Velocity Nitro", "Puma", 3899, 4.5, 31, "Comfortable sports shoes with strong grip and durable outsole."],
        ["Reebok Flex Runner", "Reebok", 2799, 4.4, 42, "Flexible running shoes for daily fitness and long walks."],
        ["Sparx Comfort Sneakers", "Sparx", 1499, 4.2, 58, "Budget casual shoes with cushioned footbed and clean styling."],
        ["Campus Street Running Shoes", "Campus", 1299, 4.3, 64, "Daily wear shoes with lightweight sole and breathable upper."],
        ["Bata Power Training Shoes", "Bata", 1899, 4.1, 38, "Reliable training shoes for gym, walking, and outdoor use."],
        ["Woodland Trek Shoes", "Woodland", 3499, 4.6, 18, "Rugged outdoor shoes with strong build and all-day support."],
        ["Nike Court Vision Sneakers", "Nike", 4999, 4.8, 21, "Classic white sneakers inspired by court style."],
        ["Adidas Runfalcon Shoes", "Adidas", 3299, 4.5, 29, "Versatile running shoes with supportive fit and durable finish."],
        ["Puma Smashic Casual Shoes", "Puma", 2499, 4.4, 44, "Smart casual sneakers for college, work, and weekends."],
        ["Red Tape Lifestyle Sneakers", "Red Tape", 2199, 4.2, 52, "Premium looking sneakers with comfortable everyday fit."],
        ["Asian Wonder Sports Shoes", "Asian", 999, 4.0, 75, "Affordable sports shoes with flexible sole and light weight."],
        ["Fila Memory Walking Shoes", "Fila", 2899, 4.3, 27, "Walking shoes with soft memory cushioning and stable grip."],
        ["New Balance Fresh Foam", "New Balance", 5999, 4.7, 16, "Premium running shoes with plush foam comfort."],
        ["Skechers Go Walk Max", "Skechers", 4599, 4.6, 20, "Slip-on walking shoes with soft midsole comfort."],
        ["Nike Revolution Road", "Nike", 3699, 4.5, 33, "Road running shoes for daily workouts and casual comfort."],
        ["Adidas Lite Racer", "Adidas", 2999, 4.4, 39, "Lifestyle sneakers with sporty look and light feel."],
        ["Puma Flyer Runner", "Puma", 3199, 4.3, 28, "Training shoes with breathable upper and secure lacing."],
        ["Campus Maxico Running Shoes", "Campus", 1699, 4.1, 61, "Value running shoes for students and daily use."]
    ],
    furniture: [
        ["Luxe 3 Seater Fabric Sofa", "HomeNest", 24999, 4.7, 18, "Comfortable fabric sofa with deep seating for living rooms."],
        ["Urban Wooden Coffee Table", "WoodCraft", 6999, 4.4, 32, "Solid wood coffee table with clean modern design."],
        ["Ergo Office Chair Black", "ChairPro", 8999, 4.6, 27, "Adjustable ergonomic office chair with lumbar support."],
        ["Queen Size Storage Bed", "SleepWell", 32999, 4.8, 12, "Queen bed with hydraulic storage and premium wooden finish."],
        ["Compact Study Desk Oak", "HomeNest", 5999, 4.3, 41, "Space-saving study desk for work from home and students."],
        ["Dining Table 4 Seater Walnut", "WoodCraft", 18999, 4.5, 16, "Four seater dining table with walnut finish and sturdy legs."],
        ["Modern TV Unit White Oak", "UrbanHome", 11999, 4.4, 24, "TV entertainment unit with shelves and cable management."],
        ["Recliner Chair Tan Leather", "ComfortLux", 27999, 4.7, 9, "Single seater recliner chair with soft tan leatherette finish."],
        ["Bookshelf 5 Tier Natural Wood", "HomeNest", 7499, 4.2, 35, "Tall bookshelf for books, decor, and storage baskets."],
        ["Wardrobe 3 Door Mirror Finish", "UrbanHome", 28999, 4.5, 11, "Three door wardrobe with mirror panel and spacious shelves."],
        ["Accent Armchair Olive Green", "ComfortLux", 9999, 4.4, 22, "Stylish accent chair for bedroom, lounge, or reading corner."],
        ["Shoe Rack 4 Layer Walnut", "WoodCraft", 3499, 4.1, 54, "Compact shoe rack with four layers and wooden finish."],
        ["Bedside Table Dual Drawer", "HomeNest", 4499, 4.2, 38, "Bedside table with two drawers for daily essentials."],
        ["L Shape Corner Sofa Grey", "ComfortLux", 45999, 4.8, 7, "Large corner sofa for family seating and premium living rooms."],
        ["Folding Dining Chair Set", "UrbanHome", 5999, 4.0, 44, "Set of foldable dining chairs for flexible seating."],
        ["Glass Top Center Table", "WoodCraft", 8499, 4.3, 19, "Center table with tempered glass top and wooden base."],
        ["Kids Study Table Blue", "HomeNest", 4999, 4.2, 28, "Colorful kids study table with storage shelf."],
        ["Rocking Chair Teak Finish", "WoodCraft", 12999, 4.5, 13, "Classic rocking chair with teak finish and curved support."],
        ["Wall Mounted Floating Shelf", "UrbanHome", 2499, 4.1, 65, "Floating shelf for decor, books, and compact storage."],
        ["Premium Mattress Memory Foam", "SleepWell", 15999, 4.6, 21, "Memory foam mattress with firm support and soft top layer."]
    ],
    fashion: [
        ["Cotton Casual Shirt", "SmartWear", 899, 4.2, 54, "Soft cotton shirt for office and casual outfits."],
        ["Slim Fit Denim Jeans", "UrbanStyle", 1499, 4.4, 40, "Stretchable denim jeans with modern fit."],
        ["Printed Summer Dress", "FashionHub", 1299, 4.3, 34, "Lightweight dress for daily and party wear."],
        ["Premium Polo T-Shirt", "SmartWear", 699, 4.1, 68, "Comfort polo t-shirt with breathable fabric."]
    ],
    gaming: [
        ["Wireless Gaming Controller", "GamePro", 2499, 4.5, 26, "Low-latency controller for console and PC gaming."],
        ["RGB Gaming Keyboard", "GamePro", 1999, 4.4, 35, "Mechanical feel keyboard with RGB lighting."],
        ["Gaming Headset Pro", "HyperSound", 2999, 4.6, 22, "Surround sound gaming headset with noise cancelling mic."]
    ]
};

const normalizeText = (value = "") => (
    String(value)
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
);

const getSearchTokens = (value = "") => (
    normalizeText(value)
        .split(" ")
        .filter(token => token && !ignoredSearchWords.includes(token))
);

const findMentionedValue = (query, values = []) => {
    const normalizedQuery = normalizeText(query);

    return values.find((value) => {
        const normalizedValue = normalizeText(value);

        return (
            normalizedValue &&
            normalizedQuery.split(" ").includes(normalizedValue)
        );
    });
};

const findLocalCategory = (query) => {
    const normalizedQuery = normalizeText(query);

    return Object.entries(categoryAliases).find(([, aliases]) => (
        aliases.some(alias => normalizedQuery.includes(alias))
    ))?.[0] || "";
};

const parseSearchQueryLocally = (query) => ({
    keyword: query,
    category: findLocalCategory(query),
    brand: "",
    minPrice: 0,
    maxPrice: 0,
    minRating: 0,
    inStockOnly: false,
    sortBy: "relevance"
});

const normalizeIntent = async (query, intent = {}) => {
    const brands = await Product.distinct("brand");
    const categories = await Product.distinct("category");
    const mentionedBrand = findMentionedValue(query, brands);
    const mentionedCategory = findMentionedValue(query, categories);
    const localCategory = findLocalCategory(query);
    const tokens = getSearchTokens(query);

    return {
        ...intent,
        keyword: tokens.join(" ") || intent.keyword || query,
        brand: mentionedBrand || intent.brand || "",
        category: mentionedCategory || localCategory || intent.category || ""
    };
};

const createFallbackProducts = (category = "") => {
    const catalogKey = normalizeText(category);
    const rows = fallbackCatalog[catalogKey] || [];

    return rows.map(([name, brand, price, rating, stock, description], index) => ({
        _id: "",
        id: `${catalogKey}-${index + 1}`,
        name,
        brand,
        category: catalogKey,
        description,
        images: [],
        price,
        originalPrice: Math.round(price * 1.25),
        discount: 20,
        rating,
        totalReviews: Math.floor(rating * 120),
        stock,
        seller: "ShopTalk Verified Seller",
        specifications: {},
        aiTags: [category, brand.toLowerCase(), name.toLowerCase()],
        platforms: [],
        isFeatured: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }));
  };

const shouldUseCuratedCatalog = (intent = {}) => (
    ["mobiles", "shoes", "furniture", "fashion", "gaming"].includes(
        normalizeText(intent.category)
    )
);

const isJsonLikeText = (value = "") => {
    const text = String(value || "").trim();

    return (
        text.startsWith("{") ||
        text.startsWith("[") ||
        text.includes('"keyword"') ||
        text.includes('"category"')
    );
};

const buildSearchSummary = (query, intent = {}, products = []) => {
    const totalProducts = products.length;
    const brandText = intent.brand ? `${intent.brand} ` : "";
    const categoryText = intent.category ? `${intent.category} ` : "";
    const keywordText = intent.keyword || query;

    if (totalProducts === 0) {
        return `No matching products were found for "${query}". Try a different brand, category, or price range.`;
    }

    return `Found ${totalProducts} ${brandText}${categoryText}product${totalProducts === 1 ? "" : "s"} for "${keywordText}". Results are sorted by the best match, stock, rating, and price signals.`;
};

// ==========================================
// Calculate Relevance Score
// ==========================================

const calculateRelevanceScore = (

    product,

    query,

    intent

) => {

    let score = 0;

    const keyword = normalizeText(query);

    const tokens = getSearchTokens(query);

    const name = product.name?.toLowerCase() || "";

    const brand = product.brand?.toLowerCase() || "";

    const category = product.category?.toLowerCase() || "";

    const description = product.description?.toLowerCase() || "";

    const requestedBrand = normalizeText(intent.brand);

    const requestedCategory = normalizeText(intent.category);

    if (requestedBrand && brand !== requestedBrand) {

        return -1000;

    }

    if (name.includes(keyword)) {

        score += 40;

    }

    if (brand.includes(keyword)) {

        score += 25;

    }

    if (category.includes(keyword)) {

        score += 20;

    }

    if (description.includes(keyword)) {

        score += 10;

    }

    tokens.forEach((token) => {

        if (brand === token) {

            score += 90;

        }

        if (name.includes(token)) {

            score += 35;

        }

        if (category.includes(token)) {

            score += 25;

        }

        if (description.includes(token)) {

            score += 8;

        }

    });

    if (

        intent.brand &&

        brand === requestedBrand

    ) {

        score += 120;

    }

    if (

        intent.category &&

        category === requestedCategory

    ) {

        score += 60;

    }

    if (product.rating) {

        score += product.rating * 5;

    }

    if (product.stock > 0) {

        score += 5;

    }

    if (product.discount) {

        score += Math.min(product.discount, 20);

    }

    return score;

};

// ==========================================
// AI Product Search
// ==========================================

export const aiSearchProducts = async (query) => {

    if (!query) {

        throw new Error("Search query is required.");

    }

    const parsedIntent = parseSearchQueryLocally(query);

    const intent = await normalizeIntent(query, parsedIntent);

    const filter = {};

    if (intent.category) {

        filter.category = {

            $regex: intent.category,

            $options: "i"

        };

    }

    if (intent.brand) {

        filter.brand = {

            $regex: intent.brand,

            $options: "i"

        };

    }

    if (intent.minPrice || intent.maxPrice) {

        filter.price = {};

        if (intent.minPrice) {

            filter.price.$gte = Number(intent.minPrice);

        }

        if (intent.maxPrice) {

            filter.price.$lte = Number(intent.maxPrice);

        }

    }

    if (intent.minRating) {

        filter.rating = {

            $gte: Number(intent.minRating)

        };

    }

    if (intent.inStockOnly) {

        filter.stock = {

            $gt: 0

        };

    }

    let products = shouldUseCuratedCatalog(intent)

        ? createFallbackProducts(intent.category)

        : await Product.find(filter);

    if (products.length === 0) {

        products = createFallbackProducts(intent.category);

    }

    if (products.length === 0) {

        products = await Product.find();

    }

    const rankedProducts = products

        .map(product => ({

            product,

            relevanceScore: calculateRelevanceScore(

                product,

                intent.keyword || query,

                intent

            )

        }))

        .sort((first, second) => {

            if (intent.sortBy === "priceLow") {

                return first.product.price - second.product.price;

            }

            if (intent.sortBy === "priceHigh") {

                return second.product.price - first.product.price;

            }

            if (intent.sortBy === "rating") {

                return second.product.rating - first.product.rating;

            }

            return second.relevanceScore - first.relevanceScore;

        })

        .slice(0, 20);

    const aiSummary = buildSearchSummary(query, intent, rankedProducts);

    return {

        intent,

        aiSummary,

        totalProducts: rankedProducts.length,

        products: rankedProducts.map(item => ({

            relevanceScore: item.relevanceScore,

            ...(typeof item.product.toObject === "function"
                ? item.product.toObject()
                : item.product)

        }))

    };

};
