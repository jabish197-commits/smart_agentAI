const productImageMap = {
    mobiles: [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
    ],
    laptops: [
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80"
    ],
    tablets: [
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=80"
    ],
    smartwatches: [
        "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
    ],
    headphones: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80"
    ],
    cameras: [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80"
    ],
    tvs: [
        "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=900&q=80"
    ],
    gaming: [
        "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80"
    ],
    default: [
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=900&q=80"
    ]
};

const isUsableImageUrl = (url = "") => {
    const imageUrl = String(url).trim();

    return (
        /^https?:\/\/.+/i.test(imageUrl) &&
        !imageUrl.includes("example.com")
    );
};

const getImageCategory = (product = {}) => {
    const category = String(product.category || "").toLowerCase();
    const name = String(product.name || "").toLowerCase();

    if (category.includes("gaming") || name.includes("gaming")) {
        return "gaming";
    }

    return Object.keys(productImageMap).find((key) => (
        category.includes(key) ||
        name.includes(key)
    )) || "default";
};

export const getProductImagesByCategory = (product = {}) => {
    const imageCategory = getImageCategory(product);

    return productImageMap[imageCategory] || productImageMap.default;
};

export const normalizeProductImages = (product = {}) => {
    const productData = product.toObject ? product.toObject() : product;
    const images = Array.isArray(productData.images) ? productData.images : [];
    const usableImages = images.filter(isUsableImageUrl);

    if (usableImages.length > 0) {
        return {
            ...productData,
            images: usableImages
        };
    }

    return {
        ...productData,
        images: getProductImagesByCategory(productData)
    };
};
