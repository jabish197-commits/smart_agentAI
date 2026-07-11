import "./Deals.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBolt, FaTag, FaCopy } from "react-icons/fa";

const deals = [
  {
    id: 1,
    title: "Apple AirPods Pro",
    price: "₹18,999",
    oldPrice: "₹24,999",
    discount: "70% OFF",
  },
  {
    id: 2,
    title: "Samsung Galaxy S25",
    price: "₹62,999",
    oldPrice: "₹71,999",
    discount: "40% OFF",
  },
  {
    id: 3,
    title: "Sony WH-1000XM5",
    price: "₹21,999",
    oldPrice: "₹28,999",
    discount: "35% OFF",
  },
];

const coupons = [
  {
    code: "SAVE500",
    value: "₹500 OFF",
  },
  {
    code: "SHOP10",
    value: "10% OFF",
  },
  {
    code: "FREESHIP",
    value: "Free Delivery",
  },
];

function Deals() {
  const [copiedCode, setCopiedCode] = useState("");

  const handleCopyCoupon = async (code) => {

    await navigator.clipboard.writeText(code);

    setCopiedCode(code);

  };

  return (
    <section className="deals-section">

      <div className="deals-title">

        <h2>
          🔥 Today's Best Deals
        </h2>

        <p>Limited-time AI selected offers</p>

      </div>

      <div className="countdown">

        <span>02</span>

        <span>:</span>

        <span>15</span>

        <span>:</span>

        <span>30</span>

      </div>

      <div className="deal-grid">

        {deals.map((deal) => (

          <div className="deal-card" key={deal.id}>

            <div className="deal-badge">

              <FaBolt />

              {deal.discount}

            </div>

            <h3>{deal.title}</h3>

            <div className="deal-price">

              <span className="price">

                {deal.price}

              </span>

              <span className="old-price">

                {deal.oldPrice}

              </span>

            </div>

            <Link to={`/ai-search?query=${encodeURIComponent(deal.title)}`}>

              Grab Deal

            </Link>

          </div>

        ))}

      </div>

      <div className="coupon-section">

        <h2>

          <FaTag />

          AI Recommended Coupons

        </h2>

        <div className="coupon-grid">

          {coupons.map((coupon) => (

            <div className="coupon-card" key={coupon.code}>

              <h3>{coupon.code}</h3>

              <p>{coupon.value}</p>

              <button onClick={() => handleCopyCoupon(coupon.code)} type="button">

                <FaCopy />

                {copiedCode === coupon.code ? "Copied" : "Copy"}

              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Deals;
