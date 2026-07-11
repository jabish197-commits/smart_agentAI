import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Wishlist.css";

import {
  FaBolt,
  FaHeart,
  FaTrash
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { getWishlistProducts, removeWishlistProduct } from "../../services/shopApi";
import {
  getProductKey,
  getWishlistItems,
  normalizeProductForStore,
  removeProductFromWishlist,
  saveCurrentProduct
} from "../../utils/shoppingStore";
import {
  getProductImage,
  handleProductImageError
} from "../../utils/productImage";

function Wishlist() {
  const navigate = useNavigate();

  const [items, setItems] = useState(() => getWishlistItems());
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const response = await getWishlistProducts();
        const apiItems = response.wishlist || response.data?.wishlist || [];

        if (apiItems.length > 0) {
          setItems(apiItems.map((item) => ({
            wishlistId: item._id,
            ...normalizeProductForStore(item.product)
          })));
        }
      }

      catch {
        setMessage("Showing saved watchlist from this device.");
      }
    };

    loadWishlist();
  }, []);

  const handleOpenProduct = (product) => {
    const savedProduct = saveCurrentProduct(product);

    navigate(`/products/${encodeURIComponent(savedProduct._id || savedProduct.id || savedProduct.name)}`);
  };

  const handleBuyNow = (product) => {
    const savedProduct = saveCurrentProduct(product);

    navigate(`/checkout/${encodeURIComponent(savedProduct._id || savedProduct.id || savedProduct.name)}?quantity=1`);
  };

  const handleRemove = async (product) => {
    if (product.wishlistId) {
      try {
        await removeWishlistProduct(product.wishlistId);
      }

      catch {
        setMessage("Removed from this device watchlist.");
      }
    }

    setItems(removeProductFromWishlist(getProductKey(product)));
  };

  return (
    <>
      <Navbar />

      <main className="wishlist-page">
        <section className="wishlist-head">
          <span><FaHeart /> Watchlist</span>
          <h1>Saved products</h1>
          <p>Products you saved are ready for quick checkout.</p>
        </section>

        {message && (
          <section className="wishlist-message">
            {message}
          </section>
        )}

        {items.length === 0 ? (
          <section className="wishlist-empty">
            <h2>No watchlist products yet</h2>
            <p>Open any product and click Add to Watchlist.</p>
            <button type="button" onClick={() => navigate("/")}>
              Continue shopping
            </button>
          </section>
        ) : (
          <section className="wishlist-grid">
            {items.map((product) => (
              <article className="wishlist-card" key={getProductKey(product)}>
                <button
                  className="wishlist-remove"
                  type="button"
                  onClick={() => handleRemove(product)}
                  aria-label="Remove product"
                >
                  <FaTrash />
                </button>

                <button className="wishlist-image-button" type="button" onClick={() => handleOpenProduct(product)}>
                  <img
                    src={getProductImage(product)}
                    alt={product.name}
                    onError={(event) => handleProductImageError(event, product)}
                  />
                </button>

                <div className="wishlist-card-body">
                  <h2>{product.name}</h2>
                  <p>{product.brand} | {product.category}</p>
                  <strong>Rs {Number(product.price || 0).toLocaleString("en-IN")}</strong>
                  <span className={Number(product.stock || 0) > 0 ? "wishlist-stock" : "wishlist-stock out"}>
                    {Number(product.stock || 0) > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>

                  <button type="button" onClick={() => handleBuyNow(product)} disabled={Number(product.stock || 0) <= 0}>
                    <FaBolt /> Buy Now
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Wishlist;
