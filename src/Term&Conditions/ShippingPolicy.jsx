import React from 'react'
import { Link } from 'react-router';
import Header from '../Header';
import Footer from '../Footer';
import { ROUTES } from '../routes';

const ShippingPolicy = () => {
  const location = [
    {
      locat: "Home"
    },
    {
      locat: "/"
    },
    {
      locat: "Shipping policy"
    }
  ];

  const pageHeading = "Shipping policy";
  const lastUpdated = "Last updated on Sep 17 2025";

  const paragraphs = [
    <>
      For domestic buyers, orders are shipped through registered Indian courier companies and/or Speed Post only.
      Orders are generally dispatched within <strong>1–7 days</strong>, or as per the delivery timeline agreed upon
      at the time of order confirmation. Delivery time may vary depending on the courier partner and the buyer’s
      location.
    </>,
    "JASHN KURTA is not responsible for delays caused by courier companies or postal authorities. Our responsibility is limited to handing over the shipment to the courier or postal service within the committed dispatch time.",
    <>
      All orders will be delivered to the <strong>shipping address provided by the customer</strong> at the time of
      placing the order. Order and shipping updates will be sent to the email address provided during registration
      or checkout.
    </>,
    <>
      For any issues in utilizing our services you may contact our helpdesk on{" "}
      <a href="tel:+919274531392">(+91) 92745 31392</a> or{" "}
      <a href="mailto:Jashnkurta@gmail.com">Jashnkurta@gmail.com</a>
    </>,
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
          <p>{lastUpdated}</p>

          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default ShippingPolicy