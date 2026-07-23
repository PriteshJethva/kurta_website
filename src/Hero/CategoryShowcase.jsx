import React from "react";
import { Link } from "react-router";
import { ROUTES } from "../routes";

const CategoryShowcase = () => {
    const categoryCollections = [
        {
            image: "https://jashnkurta.com/cdn/shop/files/Screenshot_20251230-183737.Gallery.png?v=1767100086&width=720",
            label: "Kurta Set",
            href: ROUTES.collections.kurtaSet,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/Screenshot_20251230-182508.Chrome.png?v=1767099538&width=720",
            label: "Kurta Pajama Set",
            href: ROUTES.collections.embrodaryKurtaSet,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/Screenshot_20251217-224545.Gallery.png?v=1765991807&width=720",
            label: "Festival Kurta Set",
            href: ROUTES.collections.newArrival,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/Screenshot_20251230-183425.Gallery.png?v=1767099894&width=720",
            label: "Kurta Pajama Dupatta",
            href: ROUTES.collections.kurtaPajamaDupatta,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/Image_1765994595496.png?v=1765994621&width=720",
            label: "Neck Work Kurta",
            href: ROUTES.collections.neckWorkKurta,
        },
    ];

    return (
        <section className="category-showcase">
            <div className="category-grid">
                {categoryCollections.map((collection) => (
                    <Link className="category-card" to={collection.href} key={collection.label}>
                        <span className="category-card-media">
                            <img src={collection.image} alt={collection.label} />
                        </span>
                        <span className="category-card-title">{collection.label}</span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default CategoryShowcase;
