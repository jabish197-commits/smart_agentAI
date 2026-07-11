import "./Newsletter.css";
import { FaPaperPlane } from "react-icons/fa";

function Newsletter() {
  return (
    <section className="newsletter">

      <div className="newsletter-container">

        <div className="newsletter-content">

          <span className="newsletter-badge">
            📩 Stay Updated
          </span>

          <h2>
            Never Miss the Best Shopping Deals
          </h2>

          <p>
            Subscribe to ShopTalk AI and receive price drop alerts,
            AI shopping tips, exclusive offers, and the latest product updates.
          </p>

          <div className="newsletter-form">

            <input
              type="email"
              placeholder="Enter your email address"
            />

            <button>
              <FaPaperPlane />
              Subscribe
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Newsletter;