import "./Categories.css";
import { Link } from "react-router-dom";
import {
  FaShoePrints,
  FaMobileAlt,
  FaLaptop,
  FaClock,
  FaTshirt,
  FaHeadphones,
  FaCouch,
  FaGamepad,
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    icon: <FaShoePrints />,
    title: "Shoes",
    items: "2,450 Products",
  },
  {
    id: 2,
    icon: <FaMobileAlt />,
    title: "Mobiles",
    items: "1,120 Products",
  },
  {
    id: 3,
    icon: <FaLaptop />,
    title: "Laptops",
    items: "860 Products",
  },
  {
    id: 4,
    icon: <FaClock />,
    title: "Watches",
    items: "980 Products",
  },
  {
    id: 5,
    icon: <FaTshirt />,
    title: "Fashion",
    items: "5,600 Products",
  },
  {
    id: 6,
    icon: <FaHeadphones />,
    title: "Audio",
    items: "730 Products",
  },
  {
    id: 7,
    icon: <FaCouch />,
    title: "Furniture",
    items: "640 Products",
  },
  {
    id: 8,
    icon: <FaGamepad />,
    title: "Gaming",
    items: "540 Products",
  },
];

function Categories() {
  return (
    <section className="categories-section">

      <div className="section-header">

        <h2>Shop by Categories</h2>

        <p>
          Explore millions of products using AI-powered shopping.
        </p>

      </div>

      <div className="categories-grid">

        {categories.map((category) => (

          <div className="category-card" key={category.id}>

            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.title}</h3>

            <span>{category.items}</span>

            <Link to={`/ai-search?query=${encodeURIComponent(category.title)}`}>
              Explore →
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Categories;
