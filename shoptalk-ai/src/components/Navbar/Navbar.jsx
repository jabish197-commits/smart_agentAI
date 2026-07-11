import "./Navbar.css";
import { FaSearch, FaMicrophone, FaShoppingBag } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  let user = {};

  try {

    user = JSON.parse(localStorage.getItem("user") || "{}");

  }
  catch {

    user = {};

  }

  const isAdmin = user?.role === "admin";

  const handleNavbarSearch = (event) => {

    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) {

      return;

    }

    navigate(`/ai-search?query=${encodeURIComponent(query)}`);

  };

  return (
    <nav className="navbar">

      <div className="logo">

        <FaShoppingBag className="logo-icon"/>

        <h2>ShopTalk AI</h2>

      </div>

      <form className="search-box" onSubmit={handleNavbarSearch}>

        <FaSearch className="search-icon"/>

        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />

      </form>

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
          <Link to="/wishlist">Wishlist</Link>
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
