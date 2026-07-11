import {
  FaRobot,
  FaMicrophoneAlt,
  FaCamera,
  FaBarcode,
  FaShoppingCart,
  FaChartLine,
} from "react-icons/fa";

function LoginIllustration() {
  return (
    <div className="illustration">

      <div className="glow-circle glow1"></div>
      <div className="glow-circle glow2"></div>

      <div className="robot-card">

        <div className="robot-icon">
          <FaRobot />
        </div>

        <h2>ShopTalk AI</h2>

        <p>
          Your Smart Shopping Assistant
        </p>

      </div>

      <div className="floating-icons">

        <div className="float-card one">
          <FaMicrophoneAlt />
          <span>Voice Search</span>
        </div>

        <div className="float-card two">
          <FaCamera />
          <span>Image Search</span>
        </div>

        <div className="float-card three">
          <FaBarcode />
          <span>Barcode Scan</span>
        </div>

        <div className="float-card four">
          <FaShoppingCart />
          <span>Best Deals</span>
        </div>

        <div className="float-card five">
          <FaChartLine />
          <span>Price Prediction</span>
        </div>

      </div>

    </div>
  );
}

export default LoginIllustration;