import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./VoiceRecognition.css";

import {
  FaMicrophone,
  FaRobot,
  FaSearch,
  FaShoppingCart,
  FaStar,
  FaStop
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

function VoiceRecognition() {

  const navigate = useNavigate();

  const recognitionRef = useRef(null);

  const transcriptRef = useRef("");

  const [transcript, setTranscript] = useState("");

  const [searchResult, setSearchResult] = useState(null);

  const [listening, setListening] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const products = searchResult?.products || [];

  const runProductSearch = async (voiceText) => {

    if (!voiceText.trim()) {

      setError("Please speak a product name or shopping request.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const response = await searchProductsWithAI(voiceText);

      setSearchResult(response);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to search products from voice."

      );

    }

    finally {

      setLoading(false);

    }

  };

  const handleStartListening = () => {

    const SpeechRecognition =

      window.SpeechRecognition ||

      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      setError("Voice search is not supported in this browser. Please use Chrome or Edge.");

      return;

    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";

    recognition.interimResults = true;

    recognition.continuous = false;

    recognition.onstart = () => {

      setListening(true);

      setError("");

      setTranscript("");

      setSearchResult(null);

    };

    recognition.onresult = (event) => {

      const text = Array.from(event.results)

        .map((result) => result[0].transcript)

        .join(" ");

      setTranscript(text);

      transcriptRef.current = text;

    };

    recognition.onerror = (event) => {

      setListening(false);

      setError(event.error === "not-allowed"

        ? "Microphone permission is blocked. Please allow microphone access."

        : "Unable to listen right now. Please try again."

      );

    };

    recognition.onend = async () => {

      setListening(false);

      const finalText = transcriptRef.current || "";

      if (finalText.trim()) {

        await runProductSearch(finalText);

      }

    };

    recognitionRef.current = recognition;

    recognition.start();

  };

  const handleStopListening = () => {

    recognitionRef.current?.stop();

    setListening(false);

  };

  const handleManualSearch = async (event) => {

    event.preventDefault();

    await runProductSearch(transcript);

  };

  const openProduct = (product) => {
    const savedProduct = saveCurrentProduct(product);

    navigate(`/products/${encodeURIComponent(savedProduct._id || savedProduct.id || savedProduct.name)}`);
  };

  const buyProduct = (product) => {
    const savedProduct = saveCurrentProduct(product);

    navigate(`/checkout/${encodeURIComponent(savedProduct._id || savedProduct.id || savedProduct.name)}?quantity=1`);
  };

  return (
    <>
      <Navbar />

      <main className="voice-recognition-page">

        <section className="voice-recognition-hero">

          <span>
            AI Voice Search
          </span>

          <h1>
            Speak what you want to buy
          </h1>

          <p className="voice-recognition-copy">
            Tap the mic, say a product name or shopping request, and SmartBuy AI will turn your voice into product results.
          </p>

          <div className="voice-mic-panel">

            <button
              className={`voice-mic-button ${listening ? "listening" : ""}`}
              onClick={listening ? handleStopListening : handleStartListening}
              type="button"
              disabled={loading}
            >
              {listening ? <FaStop /> : <FaMicrophone />}
            </button>

            <strong>
              {listening ? "Listening..." : "Tap mic to speak"}
            </strong>

          </div>

          <form className="voice-recognition-form" onSubmit={handleManualSearch}>

            <input
              type="text"
              placeholder="Your voice text will appear here"
              value={transcript}
              onChange={(event) => setTranscript(event.target.value)}
            />

            <button type="submit" disabled={loading}>
              <FaSearch /> {loading ? "Searching..." : "Search Products"}
            </button>

          </form>

        </section>

        {error && (

          <section className="voice-recognition-state voice-recognition-error">
            {error}
          </section>

        )}

        {transcript && (

          <section className="voice-recognition-result">

            <div className="voice-recognition-summary">

              <FaRobot />

              <div>

                <h2>
                  Converted Text
                </h2>

                <p>
                  {transcript}
                </p>

              </div>

            </div>

          </section>

        )}

        {searchResult && (

          <section className="voice-products-section">

            <div className="voice-products-head">

              <h2>
                Products Found
              </h2>

              <span>
                {searchResult.totalProducts || products.length} results
              </span>

            </div>

            {products.length === 0 && (

              <div className="voice-recognition-state">
                No products found for this voice search.
              </div>

            )}

            <div className="voice-products-grid">

              {products.map((product) => (

                <article className="voice-product-card" key={product._id || product.id || product.name}>

                  <button className="voice-product-image" type="button" onClick={() => openProduct(product)}>

                    <img
                      src={getProductImage(product)}
                      alt={product.name || "Product"}
                      loading="lazy"
                      onError={(event) => handleProductImageError(event, product)}
                    />

                  </button>

                  <button className="voice-product-title-button" type="button" onClick={() => openProduct(product)}>
                    {product.name}
                  </button>

                  <p>
                    {product.brand || "SmartBuy"} | {product.category || "Product"}
                  </p>

                  <div className="voice-product-meta">

                    <strong>
                      Rs {product.price || "Best price"}
                    </strong>

                    <span>
                      <FaStar /> {product.rating || 0}
                    </span>

                  </div>

                  <div className="voice-product-actions">
                    <button type="button" onClick={() => addProductToWishlist(product)}>
                      Watchlist
                    </button>

                    <button type="button" onClick={() => buyProduct(product)}>
                      <FaShoppingCart /> Buy Now
                    </button>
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

export default VoiceRecognition;
