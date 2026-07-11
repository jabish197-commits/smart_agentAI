import "./AIFeatures.css";

import {
  FaMicrophone,
  FaBalanceScale,
  FaChartLine,
  FaRobot,
  FaBell,
  FaCamera,
  FaBarcode,
  FaBullseye,
} from "react-icons/fa";

import VoicePreview from "./PreviewComponents/VoicePreview";
import ComparePreview from "./PreviewComponents/ComparePreview";
import PredictionPreview from "./PreviewComponents/PredictionPreview";
import ChatbotPreview from "./PreviewComponents/ChatbotPreview";
import AlertPreview from "./PreviewComponents/AlertPreview";
import ImagePreview from "./PreviewComponents/ImagePreview";
import BarcodePreview from "./PreviewComponents/BarcodePreview";
import RecommendationPreview from "./PreviewComponents/RecommendationPreview";

const features = [
  {
    id: 1,
    icon: <FaMicrophone />,
    title: "AI Voice Shopping",
    description:
      "Speak naturally and let AI search products instantly.",
    preview: <VoicePreview />,
  },

  {
    id: 2,
    icon: <FaBalanceScale />,
    title: "Price Comparison",
    description:
      "Compare prices across Amazon, Flipkart, Myntra and Ajio.",
    preview: <ComparePreview />,
  },

  {
    id: 3,
    icon: <FaChartLine />,
    title: "Price Prediction",
    description:
      "AI predicts whether prices may increase or decrease.",
    preview: <PredictionPreview />,
  },

  {
    id: 4,
    icon: <FaRobot />,
    title: "AI Shopping Chatbot",
    description:
      "Ask shopping questions and receive instant AI answers.",
    preview: <ChatbotPreview />,
  },

  {
    id: 5,
    icon: <FaBell />,
    title: "Price Drop Alerts",
    description:
      "Receive notifications whenever prices become cheaper.",
    preview: <AlertPreview />,
  },

  {
    id: 6,
    icon: <FaCamera />,
    title: "Image Search",
    description:
      "Upload a product image and discover similar items.",
    preview: <ImagePreview />,
  },

  {
    id: 7,
    icon: <FaBarcode />,
    title: "Barcode Scanner",
    description:
      "Scan a barcode to compare prices across stores.",
    preview: <BarcodePreview />,
  },

  {
    id: 8,
    icon: <FaBullseye />,
    title: "Smart Recommendation",
    description:
      "AI recommends products based on your shopping interests.",
    preview: <RecommendationPreview />,
  },
];

function AIFeatures() {
  return (
    <section className="ai-features">

      <div className="section-title">

        <span className="ai-badge">
          🤖 AI Powered
        </span>

        <h2>
          Smart AI Features
        </h2>

        <p>
          Experience the future of online shopping with intelligent AI tools
          designed to help you save time and money.
        </p>

      </div>

      <div className="feature-grid">

        {features.map((feature) => (

          <div className="feature-card" key={feature.id}>

            <div className="feature-icon">

              {feature.icon}

            </div>

            <h3>

              {feature.title}

            </h3>

            <p>

              {feature.description}

            </p>

            <div className="feature-preview">

              {feature.preview}

            </div>

            <div className="coming">

              Coming Soon

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default AIFeatures;