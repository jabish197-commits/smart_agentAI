import "./Hero.css";
import { FaMicrophone, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="hero">

            <div className="hero-left">

                <span className="badge">
                    🤖 AI Powered Shopping Assistant
                </span>

                <h1>
                    Shop Smarter,
                    <br />
                    Save More
                </h1>

                <p>
                    Compare prices across Amazon,
                    Flipkart, Myntra, Ajio and many more.
                    Find the best deals instantly using AI.
                </p>

                <div className="hero-buttons">

                    <Link className="voice-search" to="/voice-recognition">

                        <FaMicrophone />

                        Voice Search

                    </Link>

                    <Link className="shop-now" to="/ai-tools">

                        <FaShoppingCart />

                        Shop Now

                    </Link>

                </div>

                <div className="hero-stats">

                    <div>

                        <h2>50K+</h2>

                        <span>Users</span>

                    </div>

                    <div>

                        <h2>10K+</h2>

                        <span>Products</span>

                    </div>

                    <div>

                        <h2>500+</h2>

                        <span>Daily Deals</span>

                    </div>

                </div>

            </div>

            <div className="hero-right">

                <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"
                    alt="Shopping"
                />

            </div>

        </section>
    );
}

export default Hero;
