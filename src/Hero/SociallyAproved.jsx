import React from "react";
import { Link } from "react-router";
import { ROUTES } from "../routes";

const SociallyAproved = () => {
    const sociallyAproved = [
        {
            image: "https://jashnkurta.com/cdn/shop/files/image-1.png?v=1756880310&width=535",
            title: "Socially approved look 1",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/image-2.png?v=1756880309&width=535",
            title: "Socially approved look 2",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/image-3.png?v=1756880309&width=535",
            title: "Socially approved look 3",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/image-4.png?v=1756880308&width=535",
            title: "Socially approved look 4",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/image-5.png?v=1756880309&width=535",
            title: "Socially approved look 5",
        },
    ];

    return (
        <section className="socially-section">
            <div className="container">
                <div className="socially-title">
                    Socially Approved
                </div>
                <div className="socially-grid">
                    {sociallyAproved.map((item) => (
                        <Link className="socially-card" to={ROUTES.bestSellers} key={item.title}>
                            <img src={item.image} alt={item.title} />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SociallyAproved;
