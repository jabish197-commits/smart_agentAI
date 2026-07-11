import {
  FaGoogle,
  FaGithub,
  FaMicrosoft,
} from "react-icons/fa";

function SocialSignup() {
  return (
    <div className="social-signup">

      <div className="signup-divider">
        <span>OR SIGN UP WITH</span>
      </div>

      <div className="signup-buttons">

        <button className="signup-google">

          <FaGoogle />

          <span>Continue with Google</span>

        </button>

        <button className="signup-github">

          <FaGithub />

          <span>Continue with GitHub</span>

        </button>

        <button className="signup-microsoft">

          <FaMicrosoft />

          <span>Continue with Microsoft</span>

        </button>

      </div>

    </div>
  );
}

export default SocialSignup;