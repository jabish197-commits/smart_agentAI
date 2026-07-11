import {
  FaStar,
  FaQuoteLeft
} from "react-icons/fa";

function TestimonialCard({
  image,
  name,
  role,
  company,
  review
}) {

  return (

    <div className="testimonial-card">

      <div className="quote-icon">
        <FaQuoteLeft />
      </div>

      <div className="stars">

        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />

      </div>

      <p className="review">

        "{review}"

      </p>

      <div className="user">

        <img
          src={image}
          alt={name}
        />

        <div>

          <h3>{name}</h3>

          <span>{role}</span>

          <small>{company}</small>

        </div>

      </div>

    </div>

  );

}

export default TestimonialCard;