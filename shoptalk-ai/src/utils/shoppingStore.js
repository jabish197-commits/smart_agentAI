export const getProductKey = (product) => String(product?._id || product?.id || product?.name || "");

export const normalizeProductForStore = (product = {}) => {
  const numericPrice = Number(String(product.price || "0").replace(/[^\d.]/g, ""));
  const numericOriginalPrice = Number(String(product.originalPrice || product.oldPrice || "0").replace(/[^\d.]/g, ""));

  return {
    ...product,
    _id: product._id || "",
    id: product.id || product._id || product.name,
    name: product.name || "SmartBuy Product",
    brand: product.brand || "SmartBuy",
    category: product.category || "Product",
    description: product.description || "A quality product selected for SmartBuy AI shoppers.",
    price: numericPrice || 0,
    originalPrice: numericOriginalPrice || 0,
    rating: Number(product.rating || 0),
    stock: Number(product.stock ?? 12),
    images: product.images || (product.image ? [product.image] : []),
    image: product.image || product.images?.[0] || "",
    seller: product.seller || "ShopTalk Verified Seller",
    discount: product.discount || 0
  };
};

export const saveCurrentProduct = (product) => {
  const normalizedProduct = normalizeProductForStore(product);

  localStorage.setItem("selectedProduct", JSON.stringify(normalizedProduct));

  return normalizedProduct;
};

export const getCurrentProduct = () => {
  const savedProduct = localStorage.getItem("selectedProduct");

  return savedProduct ? normalizeProductForStore(JSON.parse(savedProduct)) : null;
};

export const getWishlistItems = () => {
  const savedItems = localStorage.getItem("smartBuyWishlist");

  return savedItems ? JSON.parse(savedItems).map(normalizeProductForStore) : [];
};

export const saveWishlistItems = (items) => {
  localStorage.setItem("smartBuyWishlist", JSON.stringify(items.map(normalizeProductForStore)));
};

export const addProductToWishlist = (product) => {
  const normalizedProduct = normalizeProductForStore(product);
  const items = getWishlistItems();
  const exists = items.some((item) => getProductKey(item) === getProductKey(normalizedProduct));

  if (!exists) {
    saveWishlistItems([normalizedProduct, ...items]);
  }

  return {
    added: !exists,
    items: exists ? items : [normalizedProduct, ...items]
  };
};

export const removeProductFromWishlist = (productId) => {
  const items = getWishlistItems().filter((item) => getProductKey(item) !== String(productId));

  saveWishlistItems(items);

  return items;
};

export const getDeliveryWindow = () => {
  const shippedDate = new Date();
  const deliveryDate = new Date();

  shippedDate.setDate(shippedDate.getDate() + 1);
  deliveryDate.setDate(deliveryDate.getDate() + 4);

  return {
    shippedDate,
    deliveryDate
  };
};

export const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short"
  }).format(date);
};
