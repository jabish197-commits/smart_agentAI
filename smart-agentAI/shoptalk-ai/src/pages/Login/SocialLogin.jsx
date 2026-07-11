import {
  FaGoogle,
  FaGithub,
  FaMicrosoft
} from "react-icons/fa";

function SocialLogin() {

  return (

    <div className="social-login">

      <div className="divider">

        <span>OR CONTINUE WITH</span>

      </div>

      <div className="social-buttons">

        <button className="google-btn">

          <FaGoogle />

          Google

        </button>

        <button className="github-btn">

          <FaGithub />

          GitHub

        </button>

        <button className="microsoft-btn">

          <FaMicrosoft />

          Microsoft

        </button>

      </div>

    </div>

  );

}

export default SocialLogin;