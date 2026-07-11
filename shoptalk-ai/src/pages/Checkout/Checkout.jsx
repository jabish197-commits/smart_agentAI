import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import "./Checkout.css";

import {
  FaCheckCircle,
  FaCreditCard,
  FaMinus,
  FaPlus,
  FaTruck
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { createProductOrder } from "../../services/shopApi";
import {
  formatDate,
  getCurrentProduct,
  getDeliveryWindow
} from "../../utils/shoppingStore";
import {
  getProductImage,
  handleProductImageError
} from "../../utils/productImage";

const initialAddress = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: ""
};

function Checkout() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const product = getCurrentProduct();
  const startingQuantity = Number(searchParams.get("quantity") || 1);

  const [quantity, setQuantity] = useState(startingQuantity);
  const [address, setAddress] = useState(initialAddress);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [message, setMessage] = useState("");
  const [order, setOrder] = useState(null);

  const delivery = useMemo(() => getDeliveryWindow(), []);
  const price = Number(product?.price || 0);
  const stock = Number(product?.stock || 0);
  const subtotal = price * quantity;
  const shippingCharge = subtotal >= 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shippingCharge + tax;
  const isOutOfStock = stock <= 0;

  const handleQuantity = (type) => {
    setQuantity((currentQuantity) => {
      if (type === "minus") {
        return Math.max(1, currentQuantity - 1);
      }

      return Math.min(stock || 10, currentQuantity + 1);
    });
  };

  const handleAddressChange = (event) => {
    const { name, value } = event.target;

    setAddress((currentAddress) => ({
      ...currentAddress,
      [name]: value
    }));
  };

  const isAddressComplete = Object.values(address).every((value) => value.trim());

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (!product || isOutOfStock) {
      setMessage("This product is out of stock.");
      return;
    }

    if (!isAddressComplete) {
      setMessage("Please fill the full delivery address.");
      return;
    }

    try {
      setPlacingOrder(true);
      setMessage("");

      if (product._id) {
        const response = await createProductOrder({
          products: [
            {
              product: product._id,
              quantity
            }
          ],
          shippingAddress: address,
          paymentMethod
        });

        setOrder(response.order || response.data?.order || response);
      }

      else {
        setOrder({
          orderNumber: `LOCAL-${Date.now()}`,
          totalAmount: total,
          paymentStatus: paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
          orderStatus: "Pending"
        });
      }

      setMessage("Order placed successfully.");
    }

    catch (apiError) {
      setMessage(
        apiError.response?.data?.message ||
        apiError.message ||
        "Unable to place order."
      );
    }

    finally {
      setPlacingOrder(false);
    }
  };

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="checkout-page">
          <section className="checkout-empty">
            <h1>No product selected</h1>
            <button type="button" onClick={() => navigate("/")}>
              Continue shopping
            </button>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="checkout-page">
        <section className="checkout-head">
          <span>Secure checkout</span>
          <h1>Confirm your order</h1>
          <p>Review quantity, stock, payment, and delivery before placing the order.</p>
        </section>

        <section className="checkout-layout">
          <form className="checkout-form" onSubmit={handlePlaceOrder}>
            <h2>Delivery address</h2>

            <div className="checkout-address-grid">
              {Object.keys(initialAddress).map((field) => (
                <input
                  key={field}
                  name={field}
                  value={address[field]}
                  onChange={handleAddressChange}
                  placeholder={field.replace(/([A-Z])/g, " $1")}
                />
              ))}
            </div>

            <h2>Payment option</h2>

            <div className="checkout-payment-options">
              {["Cash on Delivery", "Razorpay"].map((method) => (
                <label key={method}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>

            <button className="place-order-button" type="submit" disabled={placingOrder || isOutOfStock}>
              <FaCreditCard /> {placingOrder ? "Placing..." : "Place Order"}
            </button>

            {message && (
              <p className={order ? "checkout-success" : "checkout-message"}>
                {message}
              </p>
            )}
          </form>

          <aside className="checkout-summary">
            <div className="checkout-product-card">
              <img
                src={getProductImage(product)}
                alt={product.name}
                onError={(event) => handleProductImageError(event, product)}
              />

              <div>
                <h2>{product.name}</h2>
                <p>{product.brand} | {product.category}</p>
                <strong>Rs {price.toLocaleString("en-IN")}</strong>
              </div>
            </div>

            <div className={`checkout-stock ${isOutOfStock ? "out" : ""}`}>
              {isOutOfStock ? "Out of stock" : `${stock} available`}
            </div>

            <div className="checkout-quantity">
              <span>Quantity</span>
              <div>
                <button type="button" onClick={() => handleQuantity("minus")} disabled={quantity === 1}>
                  <FaMinus />
                </button>
                <strong>{quantity}</strong>
                <button type="button" onClick={() => handleQuantity("plus")} disabled={isOutOfStock || quantity >= stock}>
                  <FaPlus />
                </button>
              </div>
            </div>

            <div className="checkout-delivery">
              <FaTruck />
              <div>
                <strong>Delivery by {formatDate(delivery.deliveryDate)}</strong>
                <span>Shipping starts {formatDate(delivery.shippedDate)}</span>
              </div>
            </div>

            <div className="checkout-price-list">
              <div><span>Subtotal</span><strong>Rs {subtotal.toLocaleString("en-IN")}</strong></div>
              <div><span>Shipping</span><strong>{shippingCharge ? `Rs ${shippingCharge}` : "Free"}</strong></div>
              <div><span>Tax</span><strong>Rs {tax.toLocaleString("en-IN")}</strong></div>
              <div className="checkout-total"><span>Total</span><strong>Rs {total.toLocaleString("en-IN")}</strong></div>
            </div>

            {order && (
              <div className="checkout-order-done">
                <FaCheckCircle />
                <strong>{order.orderNumber}</strong>
                <span>{order.orderStatus || "Pending"} | {order.paymentStatus || "Pending"}</span>
              </div>
            )}
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Checkout;
