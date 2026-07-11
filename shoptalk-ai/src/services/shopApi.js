import aiApi from "./aiApi";

export const getProductById = async (productId) => {
  const response = await aiApi.get(`/products/${encodeURIComponent(productId)}`);

  return response.data;
};

export const addWishlistProduct = async (productId) => {
  const response = await aiApi.post("/wishlist", {
    productId
  });

  return response.data;
};

export const getWishlistProducts = async () => {
  const response = await aiApi.get("/wishlist");

  return response.data;
};

export const removeWishlistProduct = async (wishlistId) => {
  const response = await aiApi.delete(`/wishlist/${encodeURIComponent(wishlistId)}`);

  return response.data;
};

export const createProductOrder = async (payload) => {
  const response = await aiApi.post("/orders", payload);

  return response.data;
};
