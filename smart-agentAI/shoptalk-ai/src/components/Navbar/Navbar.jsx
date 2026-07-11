import "./Navbar.css";
import { FaSearch, FaMicrophone, FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  let user = {};

  try {

    user = JSON.parse(localStorage.getItem("user") || "{}");

  }
  catch {

    user = {};

  }

  const isAdmin = user?.role === "admin";

  return (
    <nav className="navbar">

      <div className="logo">

        <FaShoppingBag className="logo-icon"/>

        <h2>ShopTalk AI</h2>

      </div>

      <div className="search-box">

        <FaSearch className="search-icon"/>

        <input
          type="text"
          placeholder="Search products..."
        />

      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/ai-tools">AI Tools</Link>
        </li>

        <li>
          <Link to="/ai-search?query=categories">Categories</Link>
        </li>

        <li>
          <Link to="/ai-search?query=deals">Deals</Link>
        </li>

        <li>
          <Link to="/shopping-memory">Wishlist</Link>
        </li>

        {isAdmin && (

          <li>
            <Link to="/admin-dashboard">Admin</Link>
          </li>

        )}

      </ul>

      <div className="nav-buttons">

        <Link className="nav-voice-btn" to="/voice-recognition">

          <FaMicrophone />

          Voice Search

        </Link>

        <Link className="nav-login-btn" to="/login">

          Login

        </Link>

        <Link className="nav-register-btn" to="/register">

          Register

        </Link>

      </div>

    </nav>
  );
}

export default Navbar;
