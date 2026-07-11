import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

function PhoneMockup() {
  return (
    <div className="phone">

      <div className="phone-notch"></div>

      <div className="phone-screen">

        <div className="phone-header">
          ShopTalk AI
        </div>

        <div className="phone-body">

          <FaShoppingCart className="phone-icon" />

          <h3>AI Shopping</h3>

          <p>Find the best deals instantly.</p>

          <Link to="/ai-tools">Start Shopping</Link>

        </div>

      </div>

    </div>
  );
}

export default PhoneMockup;
