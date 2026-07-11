import "./Products.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaStar,
  FaShoppingCart,
  FaBalanceScale,
} from "react-icons/fa";
import {
  getProductImage,
  handleProductImageError
} from "../../utils/productImage";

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
  },
];

function Products() {
  const navigate = useNavigate();

  const [wishlistItems, setWishlistItems] = useState(() => {

    const savedItems = localStorage.getItem("featuredWishlist");

    return savedItems ? JSON.parse(savedItems) : [];

  });

  const handleWishlist = (item) => {

    const exists = wishlistItems.some((product) => product.id === item.id);

    const updatedItems = exists

      ? wishlistItems.filter((product) => product.id !== item.id)

      : [...wishlistItems, item];

    setWishlistItems(updatedItems);

    localStorage.setItem("featuredWishlist", JSON.stringify(updatedItems));

  };

  const handleCompare = (item) => {

    navigate(`/similar-products?product=${encodeURIComponent(item.name)}`);

  };

  const handleAdd = (item) => {

    navigate(`/ai-search?query=${encodeURIComponent(item.name)}`);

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

          <div className="product-card" key={item.id}>

            <span className="discount">

              {item.discount}

            </span>

            <button
              className={`wishlist ${wishlistItems.some((product) => product.id === item.id) ? "active" : ""}`}
              onClick={() => handleWishlist(item)}
              type="button"
            >

              <FaHeart />

            </button>

            <img
              src={getProductImage(item)}
              alt={item.name}
              loading="lazy"
              onError={(event) => handleProductImageError(event, item)}
            />

            <h3>{item.name}</h3>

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

              <button className="compare" onClick={() => handleCompare(item)} type="button">

                <FaBalanceScale />

                Compare

              </button>

              <button className="cart" onClick={() => handleAdd(item)} type="button">

                <FaShoppingCart />

                Add

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Products;
