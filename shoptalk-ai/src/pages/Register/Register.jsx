import "./Register.css";

import RegisterForm from "./RegisterForm";
import RegisterIllustration from "./RegisterIllustration";

function Register() {
  return (
    <section className="register-page">

      <div className="register-container">

        <div className="register-left">
          <RegisterIllustration />
        </div>

        <div className="register-right">
          <RegisterForm />
        </div>

      </div>

    </section>
  );
}

export default Register;