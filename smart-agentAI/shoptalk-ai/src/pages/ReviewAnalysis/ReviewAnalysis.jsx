import { useState } from "react";

import "./ReviewAnalysis.css";

import {
  FaChartPie,
  FaCheckCircle,
  FaExclamationTriangle,
  FaStar
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { analyzeReviews } from "../../services/aiApi";

function ReviewAnalysis() {

  const [productId, setProductId] = useState("");

  const [analysis, setAnalysis] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleAnalyze = async (event) => {

    event.preventDefault();

    if (!productId.trim()) {

      setError("Product id is required.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const response = await analyzeReviews(productId);

      setAnalysis(response.analysis);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to analyze reviews."

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="review-analysis-page">

        <section className="review-analysis-hero">

          <span>
            AI Review Analysis
          </span>

          <h1>
            Understand product reviews before buying
          </h1>

          <form className="review-analysis-form" onSubmit={handleAnalyze}>

            <input
              type="text"
              placeholder="Enter product id"
              value={productId}
              onChange={(event) => setProductId(event.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Analyzing..." : "Analyze"}
            </button>

          </form>

        </section>

        {error && (

          <section className="review-analysis-state review-analysis-error">
            {error}
          </section>

        )}

        {analysis && (

          <section className="review-analysis-result">

            <div className="review-analysis-summary">

              <div className="review-analysis-icon">
                <FaChartPie />
              </div>

              <div>

                <h2>
                  {analysis.product?.name || "Product Review Summary"}
                </h2>

                <p>
                  {analysis.aiSummary}
                </p>

              </div>

            </div>

            <div className="review-analysis-metrics">

              <div>

                <strong>
                  {analysis.sentiment || "neutral"}
                </strong>

                <span>
                  Sentiment
                </span>

              </div>

              <div>

                <strong>
                  {analysis.totalReviews || 0}
                </strong>

                <span>
                  Reviews
                </span>

              </div>

              <div>

                <strong>
                  <FaStar /> {analysis.averageRating || 0}
                </strong>

                <span>
                  Rating
                </span>

              </div>

            </div>

            <div className="review-analysis-grid">

              <article>

                <h3>
                  <FaCheckCircle /> Positive Points
                </h3>

                {(analysis.positivePoints || []).map((point) => (

                  <p key={point}>
                    {point}
                  </p>

                ))}

              </article>

              <article>

                <h3>
                  <FaExclamationTriangle /> Negative Points
                </h3>

                {(analysis.negativePoints || []).map((point) => (

                  <p key={point}>
                    {point}
                  </p>

                ))}

              </article>

            </div>

            <section className="review-analysis-advice">

              <h3>
                Buying Advice
              </h3>

              <p>
                {analysis.buyingAdvice}
              </p>

            </section>

          </section>

        )}

      </main>

      <Footer />
    </>
  );
}

export default ReviewAnalysis;
