import { useState } from "react";

import "./ProductRanking.css";

import {
  FaCrown,
  FaFilter,
  FaStar
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { rankProducts } from "../../services/aiApi";

function ProductRanking() {

  const [filters, setFilters] = useState({

    category: "",

    brand: "",

    minPrice: "",

    maxPrice: "",

    purpose: "",

    limit: 20

  });

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const products = result?.products || [];

  const handleChange = (event) => {

    setFilters({

      ...filters,

      [event.target.name]: event.target.value

    });

  };

  const handleRank = async (event) => {

    event.preventDefault();

    try {

      setLoading(true);

      setError("");

      const response = await rankProducts(filters);

      setResult(response);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to rank products."

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="product-ranking-page">

        <section className="product-ranking-hero">

          <span>
            AI Product Ranking
          </span>

          <h1>
            Rank the best products for each shopper
          </h1>

          <form className="product-ranking-form" onSubmit={handleRank}>

            <input name="category" placeholder="Category" value={filters.category} onChange={handleChange} />

            <input name="brand" placeholder="Brand" value={filters.brand} onChange={handleChange} />

            <input name="minPrice" type="number" placeholder="Min price" value={filters.minPrice} onChange={handleChange} />

            <input name="maxPrice" type="number" placeholder="Max price" value={filters.maxPrice} onChange={handleChange} />

            <input name="purpose" placeholder="Purpose" value={filters.purpose} onChange={handleChange} />

            <input name="limit" type="number" min="1" max="50" placeholder="Limit" value={filters.limit} onChange={handleChange} />

            <button type="submit" disabled={loading}>
              <FaFilter /> {loading ? "Ranking..." : "Rank Products"}
            </button>

          </form>

        </section>

        {error && (

          <section className="product-ranking-state product-ranking-error">
            {error}
          </section>

        )}

        {result?.aiSummary && (

          <section className="product-ranking-summary">

            <FaCrown />

            <div>

              <h2>
                AI Ranking Summary
              </h2>

              <p>
                {result.aiSummary}
              </p>

            </div>

          </section>

        )}

        {result && (

          <section className="product-ranking-results">

            <div className="product-ranking-head">

              <h2>
                Ranked Products
              </h2>

              <span>
                {result.totalProducts || products.length} products
              </span>

            </div>

            {products.length === 0 && (

              <div className="product-ranking-state">
                No ranked products found.
              </div>

            )}

            <div className="product-ranking-grid">

              {products.map((product) => (

                <article className="product-ranking-card" key={product._id || product.id}>

                  <div className="product-ranking-badge">
                    #{product.rank}
                  </div>

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.brand} • {product.category}
                  </p>

                  <div className="product-ranking-meta">

                    <strong>
                      ₹{product.price}
                    </strong>

                    <span>
                      <FaStar /> {product.rating || 0}
                    </span>

                  </div>

                  <div className="product-ranking-score">
                    Rank Score: {product.rankScore}
                  </div>

                </article>

              ))}

            </div>

          </section>

        )}

      </main>

      <Footer />
    </>
  );
}

export default ProductRanking;
