import {
  FaMicrophoneAlt,
  FaCamera,
  FaBarcode,
  FaRobot,
  FaBell
} from "react-icons/fa";

function FeaturesList() {
  return (
    <div className="app-features">

      <div className="feature-item">
        <FaMicrophoneAlt />
        <span>AI Voice Shopping</span>
      </div>

      <div className="feature-item">
        <FaCamera />
        <span>Image Search</span>
      </div>

      <div className="feature-item">
        <FaBarcode />
        <span>Barcode Scanner</span>
      </div>

      <div className="feature-item">
        <FaRobot />
        <span>AI Shopping Chatbot</span>
      </div>

      <div className="feature-item">
        <FaBell />
        <span>Price Drop Alerts</span>
      </div>

    </div>
  );
}

export default FeaturesList;