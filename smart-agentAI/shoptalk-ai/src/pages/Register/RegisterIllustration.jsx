import {
  FaRobot,
  FaUserPlus,
  FaShoppingCart,
  FaMicrophoneAlt,
  FaCamera,
  FaBarcode,
  FaChartLine
} from "react-icons/fa";

function RegisterIllustration() {

  return (

    <div className="register-illustration">

      <div className="register-glow glow-one"></div>
      <div className="register-glow glow-two"></div>

      <div className="register-ai-card">

        <div className="register-robot">

          <FaRobot />

        </div>

        <h2>Join ShopTalk AI</h2>

        <p>

          Create your free account and start shopping smarter with AI.

        </p>

      </div>

      <div className="register-floating">

        <div className="register-box one">

          <FaShoppingCart />

          <span>Best Deals</span>

        </div>

        <div className="register-box two">

          <FaMicrophoneAlt />

          <span>Voice Shopping</span>

        </div>

        <div className="register-box three">

          <FaCamera />

          <span>Image Search</span>

        </div>

        <div className="register-box four">

          <FaBarcode />

          <span>Barcode Scanner</span>

        </div>

        <div className="register-box five">

          <FaChartLine />

          <span>Price Prediction</span>

        </div>

        <div className="register-box six">

          <FaUserPlus />

          <span>Create Account</span>

        </div>

      </div>

    </div>

  );

}

export default RegisterIllustration;