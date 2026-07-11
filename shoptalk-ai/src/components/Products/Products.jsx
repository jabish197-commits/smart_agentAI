import "./Products.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaStar,
  FaShoppingCart,
} from "react-icons/fa";
import {
  getProductImage,
  handleProductImageError
} from "../../utils/productImage";
import {
  addProductToWishlist,
  saveCurrentProduct
} from "../../utils/shoppingStore";

const products = [
  {
    id: 1,
    name: "Nike Air Max",
    price: "₹3,999",
    oldPrice: "₹5,499",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    discount: "30% OFF",
    brand: "Nike",
    category: "Shoes",
    stock: 18,
    description: "Comfortable daily sneakers with lightweight cushioning and street-ready styling.",
  },
  {
    id: 2,
    name: "Apple Watch",
    price: "₹28,999",
    oldPrice: "₹34,999",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600",
    discount: "18% OFF",
    brand: "Apple",
    category: "Smartwatches",
    stock: 9,
    description: "A premium smartwatch for fitness, calls, notifications, and everyday health tracking.",
  },
  {
    id: 3,
    name: "Gaming Laptop",
    price: "₹74,999",
    oldPrice: "₹84,999",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    discount: "12% OFF",
    brand: "Lenovo",
    category: "Laptops",
    stock: 7,
    description: "A powerful laptop for work, study, streaming, and smooth everyday performance.",
  },
  {
    id: 4,
    name: "Sony Headphones",
    price: "₹8,999",
    oldPrice: "₹10,999",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    discount: "20% OFF",
    brand: "Sony",
    category: "Headphones",
    stock: 14,
    description: "Wireless headphones with immersive sound, comfortable fit, and long battery backup.",
  },
];

function Products() {
  const navigate = useNavigate();

  const [wishlistItems, setWishlistItems] = useState(() => {

    const savedItems = localStorage.getItem("featuredWishlist");

    return savedItems ? JSON.parse(savedItems) : [];

  });

  const handleWishlist = (item) => {

    addProductToWishlist(item);

    const exists = wishlistItems.some((product) => product.id === item.id);

    const updatedItems = exists

      ? wishlistItems.filter((product) => product.id !== item.id)

      : [...wishlistItems, item];

    setWishlistItems(updatedItems);

    localStorage.setItem("featuredWishlist", JSON.stringify(updatedItems));

  };

  const handleAdd = (item) => {

    const product = saveCurrentProduct(item);

    navigate(`/checkout/${encodeURIComponent(product.id || product.name)}?quantity=1`);

  };

  const handleOpenProduct = (item) => {

    const product = saveCurrentProduct(item);

    navigate(`/products/${encodeURIComponent(product.id || product.name)}`);

  };

  return (
    <section className="products">

      <div className="product-title">

        <h2>🔥 Featured Products</h2>

        <p>
          AI recommends these products based on popularity.
        </p>

      </div>

      <div className="product-grid">

        {products.map((item) => (

          <article className="product-card" key={item.id}>

            <span className="discount">

              {item.discount}

            </span>

            <button
              className={`wishlist ${wishlistItems.some((product) => product.id === item.id) ? "active" : ""}`}
              onClick={(event) => {
                event.stopPropagation();
                handleWishlist(item);
              }}
              type="button"
              aria-label="Add to watchlist"
            >

              <FaHeart />

            </button>

            <button className="product-image-button" type="button" onClick={() => handleOpenProduct(item)}>

              <img
                src={getProductImage(item)}
                alt={item.name}
                loading="lazy"
                onError={(event) => handleProductImageError(event, item)}
              />

            </button>

            <button className="product-name-button" type="button" onClick={() => handleOpenProduct(item)}>
              {item.name}
            </button>

            <div className="rating">

              <FaStar />

              {item.rating}

            </div>

            <div className="price">

              <span className="new-price">

                {item.price}

              </span>

              <span className="old-price">

                {item.oldPrice}

              </span>

            </div>

            <p className="delivery">

              🚚 Free Delivery

            </p>

            <div className="buttons">

              <button className="compare" onClick={() => handleWishlist(item)} type="button">

                <FaHeart />

                Watchlist

              </button>

              <button className="cart" onClick={() => handleAdd(item)} type="button">

                <FaShoppingCart />

                Buy Now

              </button>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Products;
