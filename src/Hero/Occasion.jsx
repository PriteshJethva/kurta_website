import React from "react";
import { Link } from "react-router";
import { ROUTES } from "../routes";

const Occasion = () => {
    const occasionCollections = [
        {
            image: "https://jashnkurta.com/cdn/shop/files/wedding-kurta.jpg?v=1756799870&width=720",
            title: "Wedding Kurta",
            href: ROUTES.collections.kurtaPajamaDupatta,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/festival-kurta.jpg?v=1756799870&width=720",
            title: "Festival Kurta",
            href: ROUTES.collections.newArrival,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/group-kurta.jpg?v=1756799870&width=720",
            title: "Group Kurta",
            href: ROUTES.collection,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/cultural-events.jpg?v=1756799870&width=720",
            title: "Cultural Events",
            href: ROUTES.collections.embrodaryKurtaSet,
        },
    ];

    return (
        <section className="occasion-section">
            <div className="container">
                <div className="occasion-title">
                    Kurtas for Every Occasion
                </div>
                <div className="occasion-grid">
                    {occasionCollections.map((item) => (
                        <Link className="occasion-card" to={item.href} key={item.title}>
                            <img src={item.image} alt={item.title} />
                            <span className="occasion-card-cta">{item.title}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Occasion;
