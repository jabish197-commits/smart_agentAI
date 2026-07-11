import { useState } from "react";

import "./ImageRecognition.css";

import {
  FaCamera,
  FaStar,
  FaTags
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { recognizeImage } from "../../services/aiApi";

function ImageRecognition() {

  const [imageUrl, setImageUrl] = useState("");

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const analysis = result?.analysis;

  const products = result?.products || [];

  const handleRecognize = async (event) => {

    event.preventDefault();

    if (!imageUrl.trim()) {

      setError("Image URL is required.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const response = await recognizeImage({

        imageUrl: imageUrl.trim()

      });

      setResult(response.result);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to recognize image."

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="image-recognition-page">

        <section className="image-recognition-hero">

          <span>
            AI Image Recognition
          </span>

          <h1>
            Identify products from images
          </h1>

          <form className="image-recognition-form" onSubmit={handleRecognize}>

            <input
              type="url"
              placeholder="Paste product image URL"
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Recognizing..." : "Recognize"}
            </button>

          </form>

        </section>

        {error && (

          <section className="image-recognition-state image-recognition-error">
            {error}
          </section>

        )}

        {result && (

          <section className="image-recognition-result">

            <div className="image-recognition-preview">

              <img src={imageUrl} alt="Recognized product" />

            </div>

            <div className="image-recognition-details">

              <div className="image-recognition-title">

                <FaCamera />

                <div>

                  <h2>
                    {analysis?.productName || "Detected Product"}
                  </h2>

                  <p>
                    {analysis?.description || "AI image recognition completed."}
                  </p>

                </div>

              </div>

              <div className="image-recognition-meta">

                <div>
                  <strong>{analysis?.brand || "Unknown"}</strong>
                  <span>Brand</span>
                </div>

                <div>
                  <strong>{analysis?.category || "Unknown"}</strong>
                  <span>Category</span>
                </div>

                <div>
                  <strong>{analysis?.confidence || 0}%</strong>
                  <span>Confidence</span>
                </div>

              </div>

              <div className="image-recognition-tags">

                {(analysis?.tags || []).map((tag) => (

                  <span key={tag}>
                    <FaTags /> {tag}
                  </span>

                ))}

              </div>

            </div>

          </section>

        )}

        {products.length > 0 && (

          <section className="image-recognition-products">

            <h2>
              Matched Products
            </h2>

            <div className="image-recognition-grid">

              {products.map((product) => (

                <article className="image-recognition-card" key={product._id || product.id}>

                  <div>

                    <h3>
                      {product.name}
                    </h3>

                    <p>
                      {product.brand} • {product.category}
                    </p>

                  </div>

                  <div className="image-recognition-card-meta">

                    <strong>
                      ₹{product.price}
                    </strong>

                    <span>
                      <FaStar /> {product.rating || 0}
                    </span>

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

export default ImageRecognition;
