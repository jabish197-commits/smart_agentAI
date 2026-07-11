import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import SocialLogin from "./SocialLogin";
import { login } from "../../services/authApi";

function LoginForm() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      setError("");

      await login({

        email,

        password

      });

      navigate("/ai-tools");

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Login failed."

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="login-form">

      <h1>Welcome Back 👋</h1>

      <p>

        Login to continue your AI shopping journey.

      </p>

      <form onSubmit={handleLogin}>

        {error && (

          <p className="login-error">

            {error}

          </p>

        )}

        <div className="input-box">

          <FaEnvelope className="input-icon"/>

          <input

            type="email"

            placeholder="Enter your email"

            value={email}

            onChange={(e)=>setEmail(e.target.value)}

            required

          />

        </div>

        <div className="input-box">

          <FaLock className="input-icon"/>

          <input

            type={showPassword ? "text" : "password"}

            placeholder="Enter your password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

            required

          />

          <span

            className="password-toggle"

            onClick={()=>setShowPassword(!showPassword)}

          >

            {

              showPassword

              ?

              <FaEyeSlash/>

              :

              <FaEye/>

            }

          </span>

        </div>

        <div className="login-options">

          <label>

            <input

              type="checkbox"

              checked={rememberMe}

              onChange={()=>setRememberMe(!rememberMe)}

            />

            Remember Me

          </label>

          <a href="#">

            Forgot Password?

          </a>

        </div>

        <button

          className="login-btn"

          type="submit"

          disabled={loading}

        >

          {loading ? "Logging in..." : "Login"}

        </button>

      </form>

      <SocialLogin/>

      <div className="register-link">

        Don't have an account?

        <Link to="/register">

          Register

        </Link>

      </div>

    </div>

  );

}

export default LoginForm;
