import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCamera
} from "react-icons/fa";

import SocialSignup from "./SocialSignup";
import { register } from "../../services/authApi";

function RegisterForm() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    fullName: "",

    email: "",

    phone: "",

    password: "",

    confirmPassword: ""

  });

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileImage, setProfileImage] = useState(null);

  const [preview, setPreview] = useState("");

  const [agree, setAgree] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleImage = (e) => {

    const file = e.target.files[0];

    if(file){

      setProfileImage(file);

      setPreview(URL.createObjectURL(file));

    }

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {

      setError("Passwords do not match.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      await register({

        fullName: formData.fullName,

        email: formData.email,

        phone: formData.phone,

        password: formData.password,

        profileImage: preview

      });

      navigate("/login");

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Registration failed."

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="register-form">

      <h1>Create Account 🚀</h1>

      <p>

        Join thousands of smart shoppers using ShopTalk AI.

      </p>

      <form onSubmit={handleSubmit}>

        {error && (

          <p className="register-error">

            {error}

          </p>

        )}

        {/* Full Name */}

        <div className="register-input">

          <FaUser className="register-icon"/>

          <input

            type="text"

            name="fullName"

            placeholder="Full Name"

            value={formData.fullName}

            onChange={handleChange}

            required

          />

        </div>

        {/* Email */}

        <div className="register-input">

          <FaEnvelope className="register-icon"/>

          <input

            type="email"

            name="email"

            placeholder="Email Address"

            value={formData.email}

            onChange={handleChange}

            required

          />

        </div>

        {/* Phone */}

        <div className="register-input">

          <FaPhone className="register-icon"/>

          <input

            type="tel"

            name="phone"

            placeholder="Phone Number"

            value={formData.phone}

            onChange={handleChange}

            required

          />

        </div>

        {/* Password */}

        <div className="register-input">

          <FaLock className="register-icon"/>

          <input

            type={showPassword ? "text" : "password"}

            name="password"

            placeholder="Password"

            value={formData.password}

            onChange={handleChange}

            required

          />

          <span

            className="password-eye"

            onClick={() => setShowPassword(!showPassword)}

          >

            {showPassword ? <FaEyeSlash/> : <FaEye/>}

          </span>

        </div>

        {/* Confirm Password */}

        <div className="register-input">

          <FaLock className="register-icon"/>

          <input

            type={showConfirmPassword ? "text" : "password"}

            name="confirmPassword"

            placeholder="Confirm Password"

            value={formData.confirmPassword}

            onChange={handleChange}

            required

          />

          <span

            className="password-eye"

            onClick={() =>

              setShowConfirmPassword(!showConfirmPassword)

            }

          >

            {showConfirmPassword ? <FaEyeSlash/> : <FaEye/>}

          </span>

        </div>

        {/* Upload */}

        <div className="upload-box">

          <label>

            <FaCamera/>

            Upload Profile Picture

          </label>

          <input

            type="file"

            accept="image/*"

            onChange={handleImage}

          />

        </div>

        {

          preview &&

          <div className="image-preview">

            <img

              src={preview}

              alt="Preview"

            />

          </div>

        }

        {/* Terms */}

        <div className="terms">

          <label>

            <input

              type="checkbox"

              checked={agree}

              onChange={() => setAgree(!agree)}

            />

            I agree to Terms & Conditions

          </label>

        </div>

        <button

          className="register-btn"

          disabled={!agree || loading}

        >

          {loading ? "Creating..." : "Create Account"}

        </button>

      </form>

      <SocialSignup/>

      <div className="login-link">

        Already have an account?

        <Link to="/login">

          Login

        </Link>

      </div>

    </div>

  );

}

export default RegisterForm;
