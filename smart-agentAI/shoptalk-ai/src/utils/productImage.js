const fallbackLabels = {
  shoes: "Shoes",
  mobiles: "Smartphone",
  mobile: "Smartphone",
  laptops: "Laptop",
  laptop: "Laptop",
  watches: "Watch",
  watch: "Watch",
  smartwatches: "Smartwatch",
  smartwatch: "Smartwatch",
  fashion: "Fashion",
  audio: "Audio",
  headphones: "Headphones",
  furniture: "Furniture",
  gaming: "Gaming",
  default: "SmartBuy AI"
};

const fallbackImages = {
  shoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  mobiles: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
  mobile: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
  laptops: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
  laptop: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
  watches: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
  watch: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
  smartwatches: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  smartwatch: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  fashion: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80",
  audio: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  headphones: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  furniture: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
  gaming: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80",
  default: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80"
};

const escapeSvgText = (text) => String(text || "")

  .replace(/&/g, "&amp;")

  .replace(/</g, "&lt;")

  .replace(/>/g, "&gt;")

  .replace(/"/g, "&quot;");

const createFallbackImage = (label) => {

  const safeLabel = escapeSvgText(label || fallbackLabels.default).slice(0, 26);

  const svg = `
    <svg width="720" height="720" viewBox="0 0 720 720" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="720" rx="36" fill="#EFF6FF"/>
      <rect x="96" y="96" width="528" height="528" rx="32" fill="#DBEAFE"/>
      <circle cx="360" cy="290" r="86" fill="#2563EB" fill-opacity=".18"/>
      <path d="M248 427c18-72 71-112 112-112s94 40 112 112" stroke="#2563EB" stroke-width="34" stroke-linecap="round"/>
      <path d="M264 474h192" stroke="#0F172A" stroke-width="24" stroke-linecap="round" opacity=".78"/>
      <text x="360" y="558" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#0F172A">${safeLabel}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

};

const getFallbackLabel = (product = {}) => {

  const category = String(product.category || "").toLowerCase();

  const name = String(product.name || "").toLowerCase();

  const imageKey = Object.keys(fallbackLabels).find((key) => (

    category.includes(key) ||

    name.includes(key)

  ));

  return fallbackLabels[imageKey] || product.name || fallbackLabels.default;

};

const getImageKey = (product = {}) => {

  const category = String(product.category || "").toLowerCase();

  const name = String(product.name || "").toLowerCase();

  return Object.keys(fallbackImages).find((key) => (

    category.includes(key) ||

    name.includes(key)

  ));

};

export const getProductImageFallback = (product = {}) => {

  const imageKey = getImageKey(product);

  return fallbackImages[imageKey] || fallbackImages.default;

};

export const getProductImagePlaceholder = (product = {}) => createFallbackImage(getFallbackLabel(product));

export const handleProductImageError = (event, product = {}) => {

  const fallbackImage = getProductImageFallback(product);

  const currentImage = event.currentTarget.src;

  if (currentImage !== fallbackImage) {

    event.currentTarget.src = fallbackImage;

    return;

  }

  event.currentTarget.src = getProductImagePlaceholder(product);

  event.currentTarget.alt = "";

};

export const getProductImage = (product = {}) => {

  if (product.images?.[0]) {

    return product.images[0];

  }

  if (product.image) {

    return product.image;

  }

  return getProductImageFallback(product);

};
