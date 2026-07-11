import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import "./AISearch.css";

import {
  FaSearch,
  FaStar
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { searchProductsWithAI } from "../../services/aiApi";
import {
  getProductImage,
  handleProductImageError
} from "../../utils/productImage";

function AISearch() {

  const [searchParams] = useSearchParams();

  const urlQuery = searchParams.get("query") || "";

  const [query, setQuery] = useState(urlQuery);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const products = result?.products || [];

  const runSearch = async (searchQuery) => {

    if (!searchQuery.trim()) {

      setError("Search query is required.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const response = await searchProductsWithAI(searchQuery);

      setResult(response);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to search products."

      );

    }

    finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    if (urlQuery) {

      setQuery(urlQuery);

      runSearch(urlQuery);

    }

  }, [urlQuery]);

  const handleSearch = async (event) => {

    event.preventDefault();

    await runSearch(query);

  };

  return (
    <>
      <Navbar />

      <main className="ai-search-page">

        <section className="ai-search-hero">

          <span>
            AI Search Engine
          </span>

          <h1>
            Search products with shopping intent
          </h1>

          <form className="ai-search-form" onSubmit={handleSearch}>

            <div className="ai-search-input">

              <FaSearch />

              <input
                type="text"
                placeholder="Try: best wireless headphones under 3000 with good battery"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />

            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>

          </form>

        </section>

        {error && (

          <section className="ai-search-state ai-search-error">
            {error}
          </section>

        )}

        {result?.aiSummary && (

          <section className="ai-search-summary">

            <h2>
              AI Summary
            </h2>

            <p>
              {result.aiSummary}
            </p>

          </section>

        )}

        {result?.intent && (

          <section className="ai-search-intent">

            {Object.entries(result.intent).map(([key, value]) => (

              <div key={key}>

                <strong>
                  {key}
                </strong>

                <span>
                  {String(value || "Any")}
                </span>

              </div>

            ))}

          </section>

        )}

        {result && (

          <section className="ai-search-results">

            <div className="ai-search-results-head">

              <h2>
                Products
              </h2>

              <span>
                {result.totalProducts || products.length} found
              </span>

            </div>

            {products.length === 0 && (

              <div className="ai-search-state">
                No products found.
              </div>

            )}

            <div className="ai-search-grid">

              {products.map((product) => (

                <article className="ai-search-card" key={product._id || product.id}>

                  <div className="ai-search-image">

                    <img
                      src={getProductImage(product)}
                      alt={product.name || "Product"}
                      loading="lazy"
                      onError={(event) => handleProductImageError(event, product)}
                    />

                  </div>

                  <div className="ai-search-card-body">

                    <h3>
                      {product.name}
                    </h3>

                    <p>
                      {product.brand} • {product.category}
                    </p>

                    <div className="ai-search-meta">

                      <strong>
                        ₹{product.price}
                      </strong>

                      <span>
                        <FaStar /> {product.rating || 0}
                      </span>

                    </div>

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

export default AISearch;
