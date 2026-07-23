import React, { useState } from "react";
import Header from "../Header";
import Footer from "../Footer";

const introImage =
  "https://jashnkurta.com/cdn/shop/files/contact-us-bg.png?v=1757912905&width=720";

const faqItems = [
  {
    question: "How long will shipping take?",
    answer:
      "Orders are usually delivered within 5-7 business days. For faster delivery, choose our express shipping option (2-3 business days). You'll receive a tracking number once your order is shipped.",
  },
  {
    question: "How do I know if my order is confirmed?",
    answer:
      "Once your order is confirmed, you will receive an email and/or SMS confirmation with your order details. You can also check your order status in your account on our website.",
  },
  {
    question: "Can I change my shipping address after my order is placed?",
    answer:
      "No, once an order is placed, the shipping address cannot be changed. Please ensure your address is correct before completing your purchase.",
  },
];

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Contact form submitted:", formData);
    setSubmitted(true);
    setFormData(initialFormData);
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <>
      <Header />
      <main className="contact-page">
        <section className="contact-intro-section">
            <div className="contact-intro-shell">
              <div className="contact-intro-media">
                <img src={introImage} alt="Kurta collection on display" />
              </div>

              <div className="contact-intro-copy">
                <h1>Need Help Choosing the Perfect Kurta?</h1>
                <p>
                  Whether you're shopping for a festive celebration, wedding, or
                  everyday comfort wear, our team is here to assist. From size
                  and fit guidance to order updates, Jashnkurta is committed to
                  making your shopping experience smooth and enjoyable.
                </p>
              </div>
            </div>       
        </section>

        <section className="contact-form-section">
          <div className="container">
            <div className="contact-section-heading">
              <h2>Got Any Questions?</h2>
              <p>Use the form below to get in touch with the sales team</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              {submitted && (
                <p className="contact-form-success" role="status">
                  Thanks. Your question has been noted.
                </p>
              )}
              <div className="contact-form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone" className="sr-only">
                  Phone Number
                </label>
                <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Message *"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-actions">
                <button type="submit" className="submit-btn">
                  <span>Send Question</span>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M9 6L15 12L9 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <p className="contact-form-note">
                This site is protected by reCAPTCHA and the Google{" "}
                <a href="https://policies.google.com/privacy">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="https://policies.google.com/terms">
                  Terms of Service
                </a>{" "}
                apply.
              </p>

              
            </form>
          </div>
        </section>

        <section className="faq-section">
          <div className="container">
            <div className="contact-section-heading">
              <h2>FAQs</h2>
              <p>Below are some of our common questions</p>
            </div>

            <div className="faq-list">
              {faqItems.map((item, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <article
                    className={`faq-item ${isOpen ? "is-open" : ""}`}
                    key={item.question}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(index)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>

                    <div className="faq-answer" hidden={!isOpen}>
                      <p>{item.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
