import { useState } from "react";

import "./CheapestPrice.css";

import {
  FaSearchDollar,
  FaStar,
  FaTags
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { findCheapestPrice } from "../../services/aiApi";

function CheapestPrice() {

  const [productId, setProductId] = useState("");

  const [filters, setFilters] = useState({

    keyword: "",

    category: "",

    brand: "",

    limit: 20

  });

  const [priceResult, setPriceResult] = useState(null);

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleFilterChange = (event) => {

    setFilters({

      ...filters,

      [event.target.name]: event.target.value

    });

  };

  const handleFindProductPrice = async (event) => {

    event.preventDefault();

    if (!productId.trim()) {

      setError("Product id is required.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const response = await findCheapestPrice(productId);

      setPriceResult(response.result);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to find cheapest price."

      );

    }

    finally {

      setLoading(false);

    }

  };

  const handleFindProducts = async (event) => {

    event.preventDefault();

    try {

      setLoading(true);

      setError("");

      const response = await findCheapestPrice(filters);

      setProducts(response.products || []);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to find cheapest products."

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="cheapest-price-page">

        <section className="cheapest-price-hero">

          <span>
            AI Cheapest Price
          </span>

          <h1>
            Find the best price across product offers
          </h1>

          <form className="cheapest-price-id-form" onSubmit={handleFindProductPrice}>

            <input
              type="text"
              placeholder="Enter product id"
              value={productId}
              onChange={(event) => setProductId(event.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Checking..." : "Check Price"}
            </button>

          </form>

        </section>

        {error && (

          <section className="cheapest-price-state cheapest-price-error">
            {error}
          </section>

        )}

        {priceResult && (

          <section className="cheapest-price-result">

            <div className="cheapest-price-summary">

              <FaSearchDollar />

              <div>

                <h2>
                  {priceResult.product?.name}
                </h2>

                <p>
                  {priceResult.aiSummary}
                </p>

              </div>

            </div>

            <div className="cheapest-price-metrics">

              <div>
                <strong>₹{priceResult.cheapestOffer?.price}</strong>
                <span>Cheapest Price</span>
              </div>

              <div>
                <strong>₹{priceResult.savings || 0}</strong>
                <span>Savings</span>
              </div>

              <div>
                <strong>{priceResult.savingsPercent || 0}%</strong>
                <span>Savings Percent</span>
              </div>

            </div>

            <div className="cheapest-price-offers">

              {(priceResult.offers || []).map((offer) => (

                <article key={`${offer.platform}-${offer.price}`}>

                  <strong>
                    {offer.platform}
                  </strong>

                  <span>
                    ₹{offer.price}
                  </span>

                </article>

              ))}

            </div>

          </section>

        )}

        <section className="cheapest-price-discovery">

          <h2>
            Cheapest Product Finder
          </h2>

          <form className="cheapest-price-filter-form" onSubmit={handleFindProducts}>

            <input name="keyword" placeholder="Keyword" value={filters.keyword} onChange={handleFilterChange} />

            <input name="category" placeholder="Category" value={filters.category} onChange={handleFilterChange} />

            <input name="brand" placeholder="Brand" value={filters.brand} onChange={handleFilterChange} />

            <input name="limit" type="number" min="1" max="50" placeholder="Limit" value={filters.limit} onChange={handleFilterChange} />

            <button type="submit" disabled={loading}>
              Search Cheapest
            </button>

          </form>

          <div className="cheapest-price-grid">

            {products.map((product) => (

              <article className="cheapest-price-card" key={product._id || product.id}>

                <div className="cheapest-price-card-icon">
                  <FaTags />
                </div>

                <h3>
                  {product.name}
                </h3>

                <p>
                  {product.brand} • {product.category}
                </p>

                <div className="cheapest-price-card-meta">

                  <strong>
                    ₹{product.cheapestOffer?.price}
                  </strong>

                  <span>
                    <FaStar /> {product.rating || 0}
                  </span>

                </div>

              </article>

            ))}

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default CheapestPrice;
