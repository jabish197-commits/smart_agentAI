import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./ProductDetails.css";

import {
  FaBolt,
  FaHeart,
  FaMinus,
  FaPlus,
  FaShieldAlt,
  FaStar,
  FaTruck
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { getProductById, addWishlistProduct } from "../../services/shopApi";
import {
  addProductToWishlist,
  formatDate,
  getCurrentProduct,
  getDeliveryWindow,
  normalizeProductForStore,
  saveCurrentProduct
} from "../../utils/shoppingStore";
import {
  getProductImage,
  handleProductImageError
} from "../../utils/productImage";

function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(() => getCurrentProduct());
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [zoom, setZoom] = useState({
    active: false,
    x: 50,
    y: 50
  });

  const stock = Number(product?.stock || 0);
  const isOutOfStock = stock <= 0;
  const price = Number(product?.price || 0);
  const total = price * quantity;

  const delivery = useMemo(() => getDeliveryWindow(), []);

  useEffect(() => {
    const loadProduct = async () => {
      const looksLikeMongoId = /^[a-f\d]{24}$/i.test(productId || "");

      if (!looksLikeMongoId) {
        return;
      }

      try {
        setLoading(true);

        const response = await getProductById(productId);
        const apiProduct = normalizeProductForStore(response.product || response.data?.product || response);

        setProduct(apiProduct);
        saveCurrentProduct(apiProduct);
      }

      catch {
        setMessage("Product details are opening from saved shopping data.");
      }

      finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  const handleQuantity = (type) => {
    setQuantity((currentQuantity) => {
      if (type === "minus") {
        return Math.max(1, currentQuantity - 1);
      }

      return Math.min(stock || 10, currentQuantity + 1);
    });
  };

  const handleWishlist = async () => {
    if (!product) {
      return;
    }

    addProductToWishlist(product);

    if (product._id) {
      try {
        await addWishlistProduct(product._id);
      }

      catch {
        setMessage("Saved to wishlist on this device.");
        return;
      }
    }

    setMessage("Saved to wishlist.");
  };

  const handleBuyNow = () => {
    if (!product || isOutOfStock) {
      return;
    }

    saveCurrentProduct(product);
    navigate(`/checkout/${encodeURIComponent(productId || product.id || product.name)}?quantity=${quantity}`);
  };

  const productImage = product ? getProductImage(product) : "";

  const handleZoomMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    setZoom({
      active: true,
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y))
    });
  };

  if (!product && !loading) {
    return (
      <>
        <Navbar />
        <main className="product-details-page">
          <section className="product-details-empty">
            <h1>Product not found</h1>
            <button type="button" onClick={() => navigate("/")}>
              Back to shopping
            </button>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="product-details-page">
        <section className="product-details-shell">
          <div className="product-details-media">
            {product && (
              <>
                <div
                  className={`product-zoom-frame ${zoom.active ? "zooming" : ""}`}
                  onMouseMove={handleZoomMove}
                  onMouseEnter={() => setZoom((currentZoom) => ({ ...currentZoom, active: true }))}
                  onMouseLeave={() => setZoom((currentZoom) => ({ ...currentZoom, active: false }))}
                >
                  <img
                    src={productImage}
                    alt={product.name}
                    onError={(event) => handleProductImageError(event, product)}
                  />

                  <span
                    className="product-zoom-lens"
                    style={{
                      left: `${zoom.x}%`,
                      top: `${zoom.y}%`
                    }}
                  />
                </div>

                <p className="product-zoom-hint">
                  Move cursor over image to zoom
                </p>
              </>
            )}
          </div>

          {product && (
            <aside
              className={`product-zoom-preview ${zoom.active ? "active" : ""}`}
              style={{
                backgroundImage: `url("${productImage}")`,
                backgroundPosition: `${zoom.x}% ${zoom.y}%`
              }}
              aria-hidden="true"
            />
          )}

          <div className="product-details-info">
            <span className="product-details-brand">
              {product?.brand || "SmartBuy"}
            </span>

            <h1>
              {product?.name || "Loading product..."}
            </h1>

            <p className="product-details-description">
              {product?.description}
            </p>

            <div className="product-details-rating">
              <FaStar /> {product?.rating || 0} rating
            </div>

            <div className="product-details-price-row">
              <strong>
                Rs {price.toLocaleString("en-IN")}
              </strong>

              {product?.originalPrice > price && (
                <span>
                  Rs {Number(product.originalPrice).toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <div className={`product-stock-pill ${isOutOfStock ? "out" : ""}`}>
              {isOutOfStock ? "Out of stock" : `${stock} items in stock`}
            </div>

            <div className="product-quantity-card">
              <span>Quantity</span>

              <div>
                <button type="button" onClick={() => handleQuantity("minus")} disabled={quantity === 1}>
                  <FaMinus />
                </button>

                <strong>{quantity}</strong>

                <button type="button" onClick={() => handleQuantity("plus")} disabled={isOutOfStock || quantity >= stock}>
                  <FaPlus />
                </button>
              </div>
            </div>

            <div className="product-delivery-card">
              <FaTruck />

              <div>
                <strong>
                  Delivery by {formatDate(delivery.deliveryDate)}
                </strong>

                <span>
                  Ships by {formatDate(delivery.shippedDate)} from {product?.seller || "verified seller"}
                </span>
              </div>
            </div>

            <div className="product-details-actions">
              <button className="buy-now-button" type="button" onClick={handleBuyNow} disabled={isOutOfStock}>
                <FaBolt /> Buy Now
              </button>

              <button className="wishlist-button-large" type="button" onClick={handleWishlist}>
                <FaHeart /> Add to Watchlist
              </button>
            </div>

            <div className="product-total-preview">
              <FaShieldAlt />
              <span>Total payable now: <strong>Rs {total.toLocaleString("en-IN")}</strong></span>
            </div>

            {message && (
              <p className="product-details-message">
                {message}
              </p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ProductDetails;
