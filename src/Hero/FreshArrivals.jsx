import React from "react";
import { Link } from "react-router";
import { ROUTES } from "../routes";

const FreshArrivals = () => {
    const freshArrivals = [
        {
            image: "https://jashnkurta.com/cdn/shop/files/Image-1763044024109.jpg?v=1766683495&width=1066",
            title: "Stylis Kurta Set",
            href: ROUTES.collections.kurtaPajamaSet,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/Image_1766466676173.png?v=1766466734&width=1066",
            title: "Elagant Kurta With Embroidery",
            href: ROUTES.collections.embrodaryKurtaSet,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/Image_1766737358757.png?v=1766737447&width=1066",
            title: "Designer Neck Work Kurta",
            href: ROUTES.collections.neckWorkKurta,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/473144597_18478869109053585_7206379649938547202_n_45d4eeda-8954-4ce9-b101-f45e01cd4cd3.jpg?v=1766737920&width=1066",
            title: "Kurta Set With Dupatta",
            href: ROUTES.collections.kurtaPajamaDupatta,
        },
    ];

    return (
        <section className="fresh-arrivals-section">
            <div className="fresh-arrivals-title">
                Fresh Arrivals
            </div>
            <div className="arrival-grid">
                {freshArrivals.map((item) => (
                    <Link className="arrival-card" to={item.href} key={item.title}>
                        <img src={item.image} alt={item.title} />
                        <span className="arrival-card-content">
                            <strong>{item.title}</strong>
                            <span>Shop Now</span>
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default FreshArrivals;
