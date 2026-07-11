import "./Home.css";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import Products from "../components/Products/Products";
import Deals from "../components/Deals/Deals";
import AIFeatures from "../components/AIFeatures/AIFeatures";
import Testimonials from "../components/Testimonials/Testimonials";
import TrustedBrands from "../components/TrustedBrands/TrustedBrands";
import Statistics from "../components/Statistics/Statistics";
import DownloadApp from "../components/DownloadApp/DownloadApp";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <main className="home-page">
        <Hero />

        <section className="home-value-strip">
          <div>
            <strong>AI Price Match</strong>
            <span>Compare smarter before checkout</span>
          </div>

          <div>
            <strong>Voice Shopping</strong>
            <span>Speak and discover products instantly</span>
          </div>

          <div>
            <strong>Smart Memory</strong>
            <span>Personalized results from your activity</span>
          </div>
        </section>

        <Categories />
        <Products />
        <Deals />
        <AIFeatures />
        <Testimonials/>
        <TrustedBrands/>
        <Statistics/>
        <DownloadApp/>
        <Newsletter/>
      </main>
      <Footer/>
    </>
  );
}

export default Home;
