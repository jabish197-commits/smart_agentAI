import { useEffect, useState } from "react";

import "./ShoppingMemory.css";

import {
  FaBrain,
  FaClock,
  FaRupeeSign,
  FaShoppingBag,
  FaSyncAlt
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import {
  getShoppingMemory,
  refreshShoppingMemory,
  saveShoppingMemory
} from "../../services/aiApi";

const actions = [
  "viewed",
  "searched",
  "cart",
  "wishlist",
  "ordered"
];

function ShoppingMemory() {

  const [memory, setMemory] = useState(null);

  const [productId, setProductId] = useState("");

  const [action, setAction] = useState("viewed");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const loadMemory = async () => {

    try {

      setLoading(true);

      setError("");

      const response = await getShoppingMemory();

      setMemory(response.memory);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to load shopping memory."

      );

    }

    finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadMemory();

  }, []);

  const handleInteraction = async (event) => {

    event.preventDefault();

    if (!productId.trim()) {

      setError("Product id is required.");

      return;

    }

    try {

      setSaving(true);

      setError("");

      const response = await saveShoppingMemory({

        productId: productId.trim(),

        action

      });

      setMemory(response.memory);

      setProductId("");

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to update shopping memory."

      );

    }

    finally {

      setSaving(false);

    }

  };

  const handleRefresh = async () => {

    try {

      setSaving(true);

      setError("");

      const response = await refreshShoppingMemory();

      setMemory(response.memory);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to refresh shopping memory."

      );

    }

    finally {

      setSaving(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="shopping-memory-page">

        <section className="shopping-memory-hero">

          <span>
            AI Shopping Memory
          </span>

          <h1>
            Personalize shopping with remembered preferences
          </h1>

          <button type="button" onClick={handleRefresh} disabled={saving}>
            <FaSyncAlt /> {saving ? "Updating..." : "Refresh Memory"}
          </button>

        </section>

        {error && (

          <section className="shopping-memory-state shopping-memory-error">
            {error}
          </section>

        )}

        {loading && (

          <section className="shopping-memory-state">
            Loading shopping memory...
          </section>

        )}

        {!loading && memory && (

          <>
            <section className="shopping-memory-summary">

              <div className="shopping-memory-summary-icon">
                <FaBrain />
              </div>

              <div>

                <h2>
                  AI Summary
                </h2>

                <p>
                  {memory.aiSummary || "Shopping memory is ready to learn from user activity."}
                </p>

              </div>

            </section>

            <section className="shopping-memory-metrics">

              <div>
                <FaShoppingBag />
                <strong>
                  {memory.recentInteractions?.length || 0}
                </strong>
                <span>
                  Interactions
                </span>
              </div>

              <div>
                <FaRupeeSign />
                <strong>
                  {memory.preferredBudget?.min || 0} - {memory.preferredBudget?.max || 0}
                </strong>
                <span>
                  Preferred Budget
                </span>
              </div>

              <div>
                <FaClock />
                <strong>
                  {memory.lastAnalyzedAt ? new Date(memory.lastAnalyzedAt).toLocaleDateString() : "Pending"}
                </strong>
                <span>
                  Last Analyzed
                </span>
              </div>

            </section>

            <form className="shopping-memory-form" onSubmit={handleInteraction}>

              <input
                type="text"
                placeholder="Enter product id"
                value={productId}
                onChange={(event) => setProductId(event.target.value)}
              />

              <select value={action} onChange={(event) => setAction(event.target.value)}>

                {actions.map((item) => (

                  <option key={item} value={item}>
                    {item}
                  </option>

                ))}

              </select>

              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Add Interaction"}
              </button>

            </form>

            <section className="shopping-memory-grid">

              <article>

                <h3>
                  Favorite Categories
                </h3>

                {(memory.favoriteCategories || []).map((item) => (

                  <p key={item.name}>
                    <span>{item.name}</span>
                    <strong>{item.score}</strong>
                  </p>

                ))}

              </article>

              <article>

                <h3>
                  Favorite Brands
                </h3>

                {(memory.favoriteBrands || []).map((item) => (

                  <p key={item.name}>
                    <span>{item.name}</span>
                    <strong>{item.score}</strong>
                  </p>

                ))}

              </article>

            </section>
          </>

        )}

      </main>

      <Footer />
    </>
  );
}

export default ShoppingMemory;
