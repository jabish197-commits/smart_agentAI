import "./Testimonials.css";
import TestimonialCard from "./TestimonialCard";
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Rahul Kumar",
    role: "Software Engineer",
    company: "Infosys",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "ShopTalk AI saved me more than ₹8,000 by comparing prices across multiple shopping websites."
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "UI Designer",
    company: "TCS",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The AI Voice Shopping feature is incredibly fast and makes online shopping effortless."
  },
  {
    id: 3,
    name: "Arjun Patel",
    role: "Student",
    company: "Anna University",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "I use ShopTalk AI every week to compare Amazon and Flipkart prices before buying anything."
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "Business Analyst",
    company: "Accenture",
    image: "https://i.pravatar.cc/150?img=45",
    review:
      "Price prediction helped me save money by waiting for the right time to purchase."
  }
];

function Testimonials() {

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="testimonials">

      <div className="testimonials-container">

        <div className="testimonial-header">

          <span className="testimonial-badge">
            ❤️ Customer Reviews
          </span>

          <h2>
            Loved by Thousands of Smart Shoppers
          </h2>

          <p>
            Discover why thousands of users trust ShopTalk AI every day.
          </p>

        </div>

        <div className="carousel">

          <button
            className="nav-btn left"
            onClick={prevSlide}
          >
            <FaChevronLeft />
          </button>

          <TestimonialCard
            {...testimonials[current]}
          />

          <button
            className="nav-btn right"
            onClick={nextSlide}
          >
            <FaChevronRight />
          </button>

        </div>

        <div className="dots">

          {testimonials.map((item, index) => (

            <span
              key={item.id}
              className={
                current === index
                  ? "dot active"
                  : "dot"
              }
              onClick={() => setCurrent(index)}
            />

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;