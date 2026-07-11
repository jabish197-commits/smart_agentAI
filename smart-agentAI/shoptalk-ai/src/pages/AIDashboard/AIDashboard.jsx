import { useEffect, useMemo, useState } from "react";

import "./AIDashboard.css";

import {
  FaBrain,
  FaCamera,
  FaChartLine,
  FaComments,
  FaMicrophone,
  FaSearch,
  FaShoppingBag,
  FaStar,
  FaSyncAlt
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import {
  getAIDashboard,
  syncProductPrices
} from "../../services/aiApi";

const fallbackStats = [
  {
    key: "searches",
    label: "AI Searches",
    value: 0,
    icon: <FaSearch />
  },
  {
    key: "recommendations",
    label: "Recommendations",
    value: 0,
    icon: <FaStar />
  },
  {
    key: "voiceCommands",
    label: "Voice Commands",
    value: 0,
    icon: <FaMicrophone />
  },
  {
    key: "imageSearches",
    label: "Image Searches",
    value: 0,
    icon: <FaCamera />
  }
];

const tools = [
  {
    title: "AI Search Engine",
    description: "Find products with smarter shopping intent.",
    icon: <FaSearch />
  },
  {
    title: "Product Ranking",
    description: "Sort products by value, reviews, and price signals.",
    icon: <FaChartLine />
  },
  {
    title: "Shopping Memory",
    description: "Keep user preferences ready for better suggestions.",
    icon: <FaShoppingBag />
  },
  {
    title: "Chat Memory",
    description: "Continue shopping conversations with context.",
    icon: <FaComments />
  }
];

function AIDashboard() {

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [syncingPrices, setSyncingPrices] = useState(false);

  const [priceSyncMessage, setPriceSyncMessage] = useState("");

  const [priceSyncError, setPriceSyncError] = useState("");

  useEffect(() => {

    const loadDashboard = async () => {

      try {

        setLoading(true);

        setError("");

        const response = await getAIDashboard();

        setDashboard(response.dashboard || response.result || response.data || response);

      }

      catch (apiError) {

        setError(

          apiError.response?.data?.message ||

          apiError.message ||

          "Unable to load AI dashboard."

        );

      }

      finally {

        setLoading(false);

      }

    };

    loadDashboard();

  }, []);

  const stats = useMemo(() => {

    const source = dashboard?.stats || dashboard?.summary || dashboard || {};

    return fallbackStats.map((item) => ({

      ...item,

      value: source[item.key] || source[item.label] || item.value

    }));

  }, [dashboard]);

  const handlePriceSync = async () => {

    try {

      setSyncingPrices(true);

      setPriceSyncError("");

      setPriceSyncMessage("");

      const response = await syncProductPrices({

        limit: 200

      });

      const result = response.result || {};

      setPriceSyncMessage(

        `${result.updatedProducts || 0} products synced using ${result.priceSource || "market pricing"}.`

      );

    }

    catch (apiError) {

      setPriceSyncError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to sync product prices."

      );

    }

    finally {

      setSyncingPrices(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="ai-dashboard-page">

        <section className="ai-dashboard-hero">

          <div>

            <span className="ai-dashboard-badge">
              SmartBuy AI
            </span>

            <h1>
              AI Dashboard
            </h1>

            <p>
              Track intelligent shopping activity, user memory, product discovery,
              and AI powered buying tools from one place.
            </p>

          </div>

          <div className="ai-dashboard-hero-icon">
            <FaBrain />
          </div>

        </section>

        <section className="ai-dashboard-actions">

          <div>

            <h2>
              Product Price Sync
            </h2>

            <p>
              Refresh product prices and platform offers from Google Shopping when configured, or from the market estimate engine.
            </p>

            {priceSyncMessage && (

              <span className="ai-dashboard-action-success">
                {priceSyncMessage}
              </span>

            )}

            {priceSyncError && (

              <span className="ai-dashboard-action-error">
                {priceSyncError}
              </span>

            )}

          </div>

          <button
            type="button"
            onClick={handlePriceSync}
            disabled={syncingPrices}
          >
            <FaSyncAlt className={syncingPrices ? "syncing" : ""} />
            {syncingPrices ? "Syncing..." : "Sync Product Prices"}
          </button>

        </section>

        {loading && (

          <section className="ai-dashboard-state">
            Loading AI dashboard...
          </section>

        )}

        {!loading && error && (

          <section className="ai-dashboard-state ai-dashboard-error">
            {error}
          </section>

        )}

        {!loading && !error && (

          <>
            <section className="ai-dashboard-stats">

              {stats.map((item) => (

                <article className="ai-dashboard-stat" key={item.key}>

                  <div className="ai-dashboard-stat-icon">
                    {item.icon}
                  </div>

                  <div>

                    <strong>
                      {item.value}
                    </strong>

                    <span>
                      {item.label}
                    </span>

                  </div>

                </article>

              ))}

            </section>

            <section className="ai-dashboard-tools">

              {tools.map((tool) => (

                <article className="ai-dashboard-tool" key={tool.title}>

                  <div className="ai-dashboard-tool-icon">
                    {tool.icon}
                  </div>

                  <h2>
                    {tool.title}
                  </h2>

                  <p>
                    {tool.description}
                  </p>

                </article>

              ))}

            </section>
          </>

        )}

      </main>

      <Footer />
    </>
  );
}

export default AIDashboard;
