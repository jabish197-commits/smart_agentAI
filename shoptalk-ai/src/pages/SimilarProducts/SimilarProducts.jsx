import { useState } from "react";

import "./SimilarProducts.css";

import {
  FaClone,
  FaSearch,
  FaStar,
  FaTags
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { findSimilarProducts } from "../../services/aiApi";

function SimilarProducts() {

  const [productId, setProductId] = useState("");

  const [limit, setLimit] = useState(10);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const products = result?.products || [];

  const handleSearch = async (event) => {

    event.preventDefault();

    if (!productId.trim()) {

      setError("Product id is required.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const response = await findSimilarProducts({

        productId,

        limit

      });

      setResult(response);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to find similar products."

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="similar-products-page">

        <section className="similar-products-hero">

          <span>
            AI Similar Products
          </span>

          <h1>
            Discover products that match what shoppers like
          </h1>

          <form className="similar-products-form" onSubmit={handleSearch}>

            <input
              type="text"
              placeholder="Enter product id"
              value={productId}
              onChange={(event) => setProductId(event.target.value)}
            />

            <input
              type="number"
              min="1"
              max="50"
              placeholder="Limit"
              value={limit}
              onChange={(event) => setLimit(event.target.value)}
            />

            <button type="submit" disabled={loading}>
              <FaSearch /> {loading ? "Finding..." : "Find Similar"}
            </button>

          </form>

        </section>

        {error && (

          <section className="similar-products-state similar-products-error">
            {error}
          </section>

        )}

        {result?.sourceProduct && (

          <section className="similar-products-source">

            <FaClone />

            <div>

              <h2>
                {result.sourceProduct.name}
              </h2>

              <p>
                {result.sourceProduct.brand} • {result.sourceProduct.category} • ₹{result.sourceProduct.price}
              </p>

              {result.aiSummary && (

                <span>
                  {result.aiSummary}
                </span>

              )}

            </div>

          </section>

        )}

        {result && (

          <section className="similar-products-results">

            <div className="similar-products-head">

              <h2>
                Similar Products
              </h2>

              <span>
                {result.totalProducts || products.length} products
              </span>

            </div>

            {products.length === 0 && (

              <div className="similar-products-state">
                No similar products found.
              </div>

            )}

            <div className="similar-products-grid">

              {products.map((product) => (

                <article className="similar-products-card" key={product._id || product.id}>

                  <div className="similar-products-icon">
                    <FaTags />
                  </div>

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.brand} • {product.category}
                  </p>

                  <div className="similar-products-meta">

                    <strong>
                      ₹{product.price}
                    </strong>

                    <span>
                      <FaStar /> {product.rating || 0}
                    </span>

                  </div>

                  <div className="similar-products-score">
                    Similarity Score: {product.similarityScore}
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

export default SimilarProducts;
