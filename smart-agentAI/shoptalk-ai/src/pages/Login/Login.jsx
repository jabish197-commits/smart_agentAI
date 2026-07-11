import "./Login.css";

import LoginForm from "./LoginForm";
import LoginIllustration from "./LoginIllustration";

function Login() {
  return (
    <section className="login-page">

      <div className="login-container">

        <div className="login-left">
          <LoginIllustration />
        </div>

        <div className="login-right">
          <LoginForm />
        </div>

      </div>

    </section>
  );
}

export default Login;