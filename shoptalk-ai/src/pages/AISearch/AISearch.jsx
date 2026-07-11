import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import "./AISearch.css";

import {
  FaSearch,
  FaShoppingCart,
  FaStar
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { searchProductsWithAI } from "../../services/aiApi";
import {
  getProductImage,
  handleProductImageError
} from "../../utils/productImage";
import {
  addProductToWishlist,
  saveCurrentProduct
} from "../../utils/shoppingStore";

function AISearch() {

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const urlQuery = searchParams.get("query") || "";

  const [query, setQuery] = useState(urlQuery);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const products = result?.products || [];

  const intentLabels = {
    keyword: "Search",
    category: "Category",
    brand: "Brand",
    minPrice: "Min price",
    maxPrice: "Max price",
    minRating: "Min rating",
    inStockOnly: "Stock",
    sortBy: "Sort"
  };

  const visibleIntent = Object.entries(result?.intent || {}).filter(([, value]) => (
    value &&
    value !== 0 &&
    value !== false &&
    value !== ""
  ));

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

  const openProduct = (product) => {
    const savedProduct = saveCurrentProduct(product);

    navigate(`/products/${encodeURIComponent(savedProduct._id || savedProduct.id || savedProduct.name)}`);
  };

  const buyProduct = (product) => {
    const savedProduct = saveCurrentProduct(product);

    navigate(`/checkout/${encodeURIComponent(savedProduct._id || savedProduct.id || savedProduct.name)}?quantity=1`);
  };

  const watchProduct = (product) => {
    addProductToWishlist(product);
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

        {visibleIntent.length > 0 && (

          <section className="ai-search-intent">

            {visibleIntent.map(([key, value]) => (

              <div key={key}>

                <strong>
                  {intentLabels[key] || key}
                </strong>

                <span>
                  {key === "inStockOnly" ? "In stock only" : String(value)}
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

                  <button className="ai-search-image" type="button" onClick={() => openProduct(product)}>

                    <img
                      src={getProductImage(product)}
                      alt={product.name || "Product"}
                      loading="lazy"
                      onError={(event) => handleProductImageError(event, product)}
                    />

                  </button>

                  <div className="ai-search-card-body">

                    <button className="ai-search-title-button" type="button" onClick={() => openProduct(product)}>
                      {product.name}
                    </button>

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

                    <div className="ai-search-actions">

                      <button type="button" onClick={() => watchProduct(product)}>
                        Watchlist
                      </button>

                      <button type="button" onClick={() => buyProduct(product)}>
                        <FaShoppingCart /> Buy Now
                      </button>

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
