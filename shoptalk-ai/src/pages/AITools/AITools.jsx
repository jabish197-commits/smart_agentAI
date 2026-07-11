import { Link } from "react-router-dom";

import "./AITools.css";

import {
  FaBrain,
  FaCamera,
  FaChartPie,
  FaClone,
  FaCrown,
  FaComments,
  FaMicrophone,
  FaRobot,
  FaSearch,
  FaSearchDollar,
  FaShoppingBag
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const tools = [
  {
    title: "AI Dashboard",
    description: "Track AI shopping activity and intelligent insights.",
    path: "/ai-dashboard",
    icon: <FaBrain />
  },
  {
    title: "AI Search",
    description: "Search products with natural shopping intent.",
    path: "/ai-search",
    icon: <FaSearch />
  },
  {
    title: "Product Ranking",
    description: "Rank products by value, reviews, price, and AI memory.",
    path: "/product-ranking",
    icon: <FaCrown />
  },
  {
    title: "Cheapest Price",
    description: "Compare offers and find the lowest available product price.",
    path: "/cheapest-price",
    icon: <FaSearchDollar />
  },
  {
    title: "Similar Products",
    description: "Find related products with AI similarity scoring.",
    path: "/similar-products",
    icon: <FaClone />
  },
  {
    title: "Review Analysis",
    description: "Understand product reviews with AI summaries.",
    path: "/review-analysis",
    icon: <FaChartPie />
  },
  {
    title: "Shopping Memory",
    description: "Manage learned preferences and product interactions.",
    path: "/shopping-memory",
    icon: <FaShoppingBag />
  },
  {
    title: "Chat Memory",
    description: "Review and manage saved shopping chat context.",
    path: "/chat-memory",
    icon: <FaComments />
  },
  {
    title: "OpenAI Chat",
    description: "Ask the OpenAI assistant for shopping help and JSON output.",
    path: "/openai-chat",
    icon: <FaRobot />
  },
  {
    title: "Image Recognition",
    description: "Detect products from image URLs and find matches.",
    path: "/image-recognition",
    icon: <FaCamera />
  },
  {
    title: "Voice Recognition",
    description: "Transcribe shopping audio and process commands.",
    path: "/voice-recognition",
    icon: <FaMicrophone />
  }
];

function AITools() {

  return (
    <>
      <Navbar />

      <main className="ai-tools-page">

        <section className="ai-tools-hero">

          <span>
            SmartBuy AI
          </span>

          <h1>
            AI Tools
          </h1>

          <p>
            Open each AI shopping tool from one place and connect directly to
            the completed backend services.
          </p>

        </section>

        <section className="ai-tools-grid">

          {tools.map((tool) => (

            <Link className="ai-tools-card" to={tool.path} key={tool.path}>

              <div className="ai-tools-icon">
                {tool.icon}
              </div>

              <h2>
                {tool.title}
              </h2>

              <p>
                {tool.description}
              </p>

            </Link>

          ))}

        </section>

      </main>

      <Footer />
    </>
  );
}

export default AITools;
