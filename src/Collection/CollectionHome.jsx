import React from "react";
import BestCollection from "./BestCollection";
import Header from "../Header";
import Footer from "../Footer";
import Breadcrumb from "../Breadcrumb";
import { Link } from "react-router";
import { ROUTES } from "../routes";

const CollectionHome = () => {
    const collections = [
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_46aa8145-4046-427f-99ae-900ba302d2c8.jpg?v=1762846908&width=540",
            title: "KURTA SET",
            item: "15 Items",
            href: ROUTES.collections.kurtaSet,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/602925061-18083344733276751_8936950710824230106_n_0d48bd03-714f-4238-bb6c-a81f92b2f024.jpg?v=1769687138&width=540",
            title: "EMRORDARY KURTA SET",
            item: "12 Items",
            href: ROUTES.collections.embrodaryKurtaSet,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/544070456-17951589669009297_583068890542017892_n_webp.jpg?v=1758308551&width=540",
            title: "KURTA PAJAMA SET",
            item: "20 Items",
            href: ROUTES.collections.kurtaPajamaSet,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/Screenshot-20251113-195031.Threads.png?v=1766683495&width=540",
            title: "NECK WORK KURTA",
            item: "16 Items",
            href: ROUTES.collections.neckWorkKurta,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_855af5c4-0422-4d83-b769-44724d621e24.jpg?v=1765112684&width=540",
            title: "KURTA PAJAMA DUPATTA",
            item: "15 Items",
            href: ROUTES.collections.kurtaPajamaDupatta,
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/0ccc4e27a9adea8b9b9c2262252f258e.png?v=1758965271&width=540",
            title: "NEW ARRIVALS",
            item: "18 Items",
            href: ROUTES.collections.newArrival,
        },
    ];

    return (
        <>
            <Header />
            <div className="main">
                <section className="collection-inner">
                    <div className="container">
                        <Breadcrumb
                            items={[
                                { label: "Home", to: ROUTES.home },
                                { label: "Collections" },
                            ]}
                        />
                        <div className="collection-grid">
                            {collections.map((item) => (
                                <Link to={item.href} className="collection-card" key={item.href}>
                                    <div className="collection-img-wrap">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            width={360}
                                            height={360}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="collection-content">
                                        <span className="collection-title">{item.title}</span>
                                        <span className="collection-count">{item.item}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
                <BestCollection />
            </div>
            <Footer />
        </>
    );
};

export default CollectionHome;
