import "./DownloadApp.css";

import FeaturesList from "./FeaturesList";
import PhoneMockup from "./PhoneMockup";

function DownloadApp() {
  return (
    <section className="download-app">

      <div className="download-container">

        <div className="download-left">

          <span className="download-badge">
            📱 Mobile App
          </span>

          <h2>
            Shop Anywhere with ShopTalk AI
          </h2>

          <p>
            Compare prices, search by voice, scan barcodes,
            and receive AI-powered shopping recommendations
            from your phone.
          </p>

          <FeaturesList />

          <div className="download-buttons">

            <a
              className="android-btn"
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
            >
              🤖 Download for Android
            </a>

            <a
              className="ios-btn"
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
            >
              🍎 Download for iPhone
            </a>

          </div>

        </div>

        <div className="download-right">

          <PhoneMockup />

        </div>

      </div>

    </section>
  );
}

export default DownloadApp;
