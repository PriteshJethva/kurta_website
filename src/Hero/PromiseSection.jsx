import React from 'react'

const PromiseSection = () => {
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

  return (
    <section className="promise-section">
      <div className="container">
        <div className="promise-shell">
          <div className="promise-copy">
            <h2>Jashn Kurta Promise</h2>
            <p>Your Trust. Our Promise. Comfort Perfected with Jashn Kurta.</p>
          </div>

          <div className="promise-features">
            {trustFeatures.map((feature) => (
              <div className="promise-feature" key={feature.title}>
                <img src={feature.icon} alt="" aria-hidden="true" />
                <h3>{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PromiseSection
