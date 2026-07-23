import React from 'react'
import { Link } from 'react-router';
import Header from '../Header';
import Footer from '../Footer';
import { ROUTES } from '../routes';

const RefundPolicy = () => {
  const location = [
    {
      locat: "Home"
    },
    {
      locat: "/"
    },
    {
      locat: "Refund policy"
    }
  ];

  const pageHeading = "Refund policy";

  const sections = [
    {
      heading: "Return & Exchange Policy",
      paragraphs: [
        <>
          At <strong>JashnKurta</strong>, all sales are final. We do not offer returns or exchanges once an order has
          been placed and delivered.
        </>,
        "Please review the details below carefully before making a purchase.",
      ],
    },
    {
      heading: "All Sales Are Final",
      paragraphs: ["We do not accept returns or exchanges for any products, including but not limited to:"],
      list: [
        "Change of mind",
        "Size or fit issues",
        "Color or design preference (Actual product color may vary slightly from images due to lighting and photography.)",
        "Sale items or discounted products",
        "Gift cards or promotional purchases",
      ],
    },
    {
      heading: "Damaged or Incorrect Items",
      paragraphs: [
        <>
          We take quality seriously. If you receive an item that is defective, damaged, or incorrect, please contact
          us within <strong>48 hours of delivery</strong> at{" "}
          jashnkurta@gmail.com with:
        </>,
      ],
      list: ["Your order number", "Clear photos or videos of the issue"],
      paragraphsAfter: [
        "After verification, we will assess the issue and provide a suitable resolution at our discretion. Claims made after 48 hours of delivery will not be accepted.",
      ],
    },
    {
      heading: "Return Shipping Charges",
      paragraphs: [
        <>
          If a return is approved, a return shipping fee of <strong>₹150</strong> will be charged from the customer.
          This amount will be deducted from the refund value at the time of processing the refund.
        </>,
      ],
    },
    {
      heading: "Order Cancellation",
      paragraphs: ["Orders cannot be cancelled or modified once they have been confirmed and processed."],
    },
    {
      heading: "Contact Us",
      paragraphs: [
        <>
          If you have any questions regarding this policy or need clarification before placing an order, please
          contact us at: <a href="mailto:jashnkurta@gmail.com">jashnkurta@gmail.com</a>
        </>,
      ],
    },
  ];

  return (
    <div>
      <Header />
      <div className="policy-main">
        <div className="policy-inner">
          <h3>
            <Link to={ROUTES.home}>{location[0].locat}</Link> <span>{location[1].locat}</span> <span>{location[2].locat}</span>
          </h3>
          <h1>{pageHeading}</h1>

          {sections.map((section, sectionIndex) => (
            <React.Fragment key={sectionIndex}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.paragraphsAfter
                ? section.paragraphsAfter.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))
                : null}
            </React.Fragment>
          ))}

          <p>
            By completing a purchase on our website, you agree to this <strong>No Return / No Exchange Policy</strong>.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default RefundPolicy