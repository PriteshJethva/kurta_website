import React from "react";
import { Link } from "react-router";
import Header from "../Header";
import Footer from "../Footer";
import { ROUTES } from "../routes";

const heroImage =
  "https://jashnkurta.com/cdn/shop/files/about_us_bg.png?v=1757912268&width=3840";

const storyImages = [
  "https://jashnkurta.com/cdn/shop/files/about_us_1.png?v=1757912267&width=1066",
  "https://jashnkurta.com/cdn/shop/files/about_us_2.png?v=1757912267&width=1066",
];

const reasons = [
  {
    title: "Premium Quality Fabrics",
    text: "Every kurta is crafted from carefully selected silk, cotton, and blended fabrics that are breathable, durable, and luxurious to wear.",
  },
  {
    title: "Authentic Craftsmanship",
    text: "With fine tailoring and attention to detail, each piece reflects traditional artistry while embracing modern style.",
  },
  {
    title: "Style & Versatility",
    text: "From weddings and festive occasions to casual gatherings, our kurtas are designed to suit every mood, season, and celebration.",
  },
  {
    title: "Customer-Centric Approach",
    text: "Your satisfaction is our priority. From size guidance to styling support, we ensure a seamless shopping experience.",
  },
];

const testimonials = [
  {
    name: "Vivek Joshi",
    review:
      "Absolutely love the collection! The kurtas are stylish yet traditional. Every time I wear one, people ask me where I got it from. Highly recommended!",
  },
  {
    name: "Radhi Jain",
    review:
      "I've purchased multiple kurtas and I'm always satisfied. The quality is excellent, stitching is neat, and delivery is always on time. Thank you!!!",
  },
  {
    name: "Harsh Mehta",
    review:
      "The kurta exceeded my expectations - elegant, comfortable, and premium quality. Perfect for weddings and festivals. Will surely order again!",
  },
  {
    name: "Priya Patel",
    review:
      "Absolutely love the collection! The kurtas are stylish yet traditional. Every time I wear one, people ask me where I got it from. Highly recommended!",
  },
];

const trustFeatures = [
  {
    icon: "https://jashnkurta.com/cdn/shop/files/fast-delivery-icon.png?v=1758176246&width=300",
    title: "Fast Delivery",
  },
  {
    icon: "https://jashnkurta.com/cdn/shop/files/24supprt-icon.png?v=1758178325&width=150",
    title: "24/7 Support",
  },
  {
    icon: "https://jashnkurta.com/cdn/shop/files/return-icon.png?v=1758178325&width=300",
    title: "Free Returns",
  },
  {
    icon: "https://jashnkurta.com/cdn/shop/files/safe-payment-icon.png?v=1758176247&width=300",
    title: "Safe Payment",
  },
];

const AboutUs = () => {
  return (
    <>
      <Header />
      <main className="about-page">
        <div className="about-breadcrumb">
          <div className="container">
            <p>
              <Link to={ROUTES.home}>Home</Link>
              <span>/</span>
              <span>About Us</span>
            </p>
          </div>
        </div>

        <section className="about-hero">
          <img src={heroImage} alt="" className="about-hero-bg" />
          <div className="container">
            <div className="about-hero-content">
              <span>About</span>
              <h2>Jashnkurta</h2>
              <p>
                The Jashnkurta journey began with a vision to blend timeless
                Indian tradition with modern style. From a small collection of
                handpicked kurtas, we've grown into a trusted brand known for
                elegance, comfort, and authenticity. With skilled artisans and
                premium fabrics, we create kurtas that celebrate heritage,
                individuality, and the joy of every occasion.
              </p>
            </div>
          </div>
        </section>

        <section className="about-why-section">
          <div className="container">
            <div className="about-why-grid">
              <div className="about-image-stack" aria-label="Jashnkurta kurta collection">
                {storyImages.map((image) => (
                  <div className="about-stack-image" key={image}>
                    <img src={image} alt="" loading="lazy" />
                  </div>
                ))}
              </div>

              <div className="about-why-content">
                <h2>Why Jashnkurta?</h2>
                <ol>
                  {reasons.map((reason) => (
                    <li key={reason.title}>
                      <strong>{reason.title}</strong>
                      <span> - {reason.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="about-testimonials-section">
          <div className="container">
            <div className="about-section-heading">
              <div>
                <span>Proof</span>
                <h2>Our Customers Said It All.</h2>
              </div>
              <img
                src="https://jashnkurta.com/cdn/shop/files/google-review.png?v=1756883317&width=248"
                alt="Google reviews"
                loading="lazy"
              />
            </div>

            <div className="about-testimonials">
              {testimonials.map((testimonial) => (
                <article className="about-testimonial-card" key={testimonial.name}>
                  <div className="about-reviewer">
                    <h3>{testimonial.name}</h3>
                    <p>Customer</p>
                    <div className="about-stars" aria-label="5 star rating">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span key={index}>★</span>
                      ))}
                    </div>
                  </div>
                  <p>{testimonial.review}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-promise-section">
          <div className="container">
            <div className="about-promise-grid">
              <div className="about-promise-copy">
                <h2>Jashn Kurta Promise</h2>
                <p>Your Trust. Our Promise. Comfort Perfected with Jashn Kurta.</p>
              </div>

              <div className="about-promise-features">
                {trustFeatures.map((feature) => (
                  <div className="about-promise-feature" key={feature.title}>
                    <img src={feature.icon} alt="" loading="lazy" />
                    <h3>{feature.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutUs;
