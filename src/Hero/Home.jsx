import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import BestSeller from "./BestSeller";
import Occasion from "./Occasion";
import TopPicks from "./TopPicks";
import CategoryShowcase from "./CategoryShowcase";
import FreshArrivals from "./FreshArrivals";
import SociallyAproved from "./SociallyAproved";
import Header from "../Header";
import Footer from "../Footer";
import PromiseSection from "./PromiseSection";
import { ROUTES } from "../routes";

const heroImages = {
    desktop: "https://jashnkurta.com/cdn/shop/files/main-banner.png?v=1756791735&width=2000",
    mobile: `${process.env.PUBLIC_URL}/images/hero-mobile-kurta.png`,
};

const bestSellerProducts = [
    {
        image: "https://jashnkurta.com/cdn/shop/files/545345088-832635775934657_2510885989841283755_n.jpg?v=1759131351&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/545018505-832635659268002_2928911492090754047_n.jpg?v=1759130811&width=720",
        title: "Ivory Embroidered Kurta Pajama Set For Men",
        rating: "5.0",
        reviews: "40",
        oldPrice: "7,999.00",
        newPrice: "2,999.00",
        href: "https://jashnkurta.com/products/ethnic-ivory-off-white-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_5096feed-4a27-4218-8f3d-e9fd2e048dc7.webp?v=1772630917&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_52531e91-f0fc-4513-b0d1-52040546f13c.webp?v=1772630917&width=720",
        title: "Elvish Yadav Adition Black Kurta Pajama With Dupatta",
        rating: "4.9",
        reviews: "90",
        oldPrice: "7,999.00",
        newPrice: "4,499.00",
        href: "https://jashnkurta.com/products/elvish-yadav-adition-black-kurta-pajama-with-dupatta",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/preview_images/7f6cc8d48cad4b49bced42fbc859b802.thumbnail.0000000000.jpg?v=1763041340&width=720",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_8e59f4a5-d88d-4296-b11c-5c4b82700845.jpg?v=1766683495&width=720",
        title: "BLACK VELVAT KURTA PAJAMA Ivory Dori With Embroidery",
        rating: "4.9",
        reviews: "73",
        oldPrice: "7,599.00",
        newPrice: "3,799.00",
        href: "https://jashnkurta.com/products/black-with-lvory-dori-embroidery-kurta-set",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/602925061-18083344733276751_8936950710824230106_n_0d48bd03-714f-4238-bb6c-a81f92b2f024.jpg?v=1769687138&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/603919106-18083344721276751_8808631138090395781_n.jpg?v=1769687138&width=720",
        title: "Kapil Sharma Adition Kurta Set With Embroidery",
        rating: "4.9",
        reviews: "84",
        oldPrice: "7,999.00",
        newPrice: "3,999.00",
        href: "https://jashnkurta.com/products/kapil-sharma-adition-kurta-set-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_855af5c4-0422-4d83-b769-44724d621e24.jpg?v=1765112684&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_fbd78846-06b3-4374-88b6-514eb67b4bfb.jpg?v=1765112684&width=720",
        title: "Black Ayushaman Adition Kurta Set With Dupatta Embroidery Work",
        rating: "4.9",
        reviews: "65",
        oldPrice: "4,999.00",
        newPrice: "3,199.00",
        href: "https://jashnkurta.com/products/black-embroidery-kurta-pajama-with-dupatta",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/preview_images/b9744d507e0e4732bc15ece5bef71cf6.thumbnail.0000000000.jpg?v=1768810932&width=720",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_a670265e-510e-4e6c-bd46-e3bd7fb049b1.jpg?v=1764929049&width=720",
        title: "Ranveer Singh Cream Ivory kurta pajama with Embroidery",
        rating: "5.0",
        reviews: "64",
        oldPrice: "4,999.00",
        newPrice: "3,299.00",
        href: "https://jashnkurta.com/products/off-white-kurta-set-with-embroidery-work",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_bcdec49d-2715-4972-9980-3216a839bfbf.jpg?v=1764929049&width=360",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_a670265e-510e-4e6c-bd46-e3bd7fb049b1.jpg?v=1764929049&width=533",
        title: "Off White Kurta Pajama Set With Embroidery Work",
        rating: "4.9",
        reviews: "65",
        oldPrice: "5,999.00",
        newPrice: "2,899.00",
        href: "https://jashnkurta.com/products/ethnic-white-art-kurta-emrordary-thread",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ec1bfb81-d3ef-40ad-a194-3f52a6b34563.png?v=1772634656&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_4784afc3-0164-4351-a185-b511d1b4572a.png?v=1772634656&width=533",
        title: "Armani Black Kurta Set Ranveer Singh Adition",
        rating: "4.9",
        reviews: "53",
        oldPrice: "4,999.00",
        newPrice: "2,699.00",
        href: "https://jashnkurta.com/products/olive-green-new-collection-emrordary-with-pajama",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_26e47f4a-237d-4741-94cb-ca17ede068d7.jpg?v=1772102475&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_1b30f1a2-1e1e-4b74-bb1e-09c2c247aa35.jpg?v=1772102475&width=533",
        title: "Black Kurta Cream Pajama With Dupatta Embroidery work",
        rating: "4.9",
        reviews: "51",
        oldPrice: "5,299.00",
        newPrice: "3,299.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_5f86d511-3e52-4caa-8a37-b5d2dabcca3b.jpg?v=1771677376&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_4e454f4d-9e22-4e9e-8d0a-7c5e5ace52c2.jpg?v=1771671749&width=533",
        title: "Yellow Ethnic Embroidered Kurta",
        rating: "5.0",
        reviews: "43",
        oldPrice: "4,999.00",
        newPrice: "3,299.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_46aa8145-4046-427f-99ae-900ba302d2c8.jpg?v=1762846908&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_10458c16-7ec8-4497-8292-33251be411a8.jpg?v=1762846908&width=533",
        title: "BLACK RAJARANI KURTA With Embroidery work",
        rating: "4.9",
        reviews: "65",
        oldPrice: "4,499.00",
        newPrice: "2,499.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ea8d2af5-6627-4558-97af-15089852d960.jpg?v=1768830336&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_5a108006-bfaa-4abd-9146-df837994f8f8.jpg?v=1768830336&width=533",
        title: "Z BLACK kurta pajama set with Embroidery",
        rating: "4.9",
        reviews: "69",
        oldPrice: "4,499.00",
        newPrice: "2,799.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/544070456-17951589669009297_583068890542017892_n_webp.jpg?v=1758308551&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/541963383-17951589642009297_82854912024355035_n_webp.jpg?v=1758308551&width=533",
        title: "White Hand Embroidery Cotton Kurta Pajama",
        rating: "4.9",
        reviews: "88",
        oldPrice: "3,999.00",
        newPrice: "1,999.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ed0f15f3-ce6c-4a51-b977-56be1d7d97d2.jpg?v=1772630966&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ac169a4f-433f-4538-9782-37f5d696e5d7.jpg?v=1772630966&width=533",
        title: "Vinay Rana Black kurta set With Embroidery work",
        rating: "4.9",
        reviews: "76",
        oldPrice: "4,999.00",
        newPrice: "2,899.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_e27a61a7-3169-42f8-ae2e-2e64e332efd8.jpg?v=1768830411&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_87b8fb8c-514b-4506-9444-e561b3f4cd8d.jpg?v=1768830871&width=533",
        title: "Arjun Addition Neavy Blue  Kurta  Dupata Set With Heavy Emroidary",
        rating: "4.9",
        reviews: "92",
        oldPrice: "4,999.00",
        newPrice: "3,299.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_46081380-ee05-4581-a29a-5ed6a774e13b.jpg?v=1768903950&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_f84d003f-5828-4750-9cd7-43973ad0e1fe.jpg?v=1768835984&width=533",
        title: "Neavy Blue  Kurta set  With dupata Embroidery work",
        rating: "4.9",
        reviews: "83",
        oldPrice: "4,999.00",
        newPrice: "2,899.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_967b2244-91fb-4517-8609-8a1c9ef547b7.jpg?v=1766031404&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_75585504-b90e-482f-86fa-7c7e7e8a56c1.png?v=1770952567&width=533",
        title: "Simmer Chiku kurta Pajama With Embroidery work",
        rating: "4.9",
        reviews: "69",
        oldPrice: "4,299.00",
        newPrice: "2,499.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/0ccc4e27a9adea8b9b9c2262252f258e.png?v=1758965271&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/0ccc4e27a9adea8b9b9c2262252f258e_6a5a3e6b-d1fe-4b32-baaa-edb109edd07b.png?v=1770222882&width=533",
        title: "Olive Green Embroidered Kurta Pajama Set",
        rating: "4.9",
        reviews: "91",
        oldPrice: "4,999.00",
        newPrice: "2,499.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_333277e5-15ae-4ebe-bcb0-bd8233b80cb4.jpg?v=1771843974&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_2fb9b8df-b512-46c9-acde-94f032a41b01.png?v=1771843974&width=533",
        title: "Ivory silk kurta set with Embroidery",
        rating: "4.9",
        reviews: "101",
        oldPrice: "4,499.00",
        newPrice: "2,999.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
    {
        image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_0ec20d2c-29f2-4b54-957b-6aedc5882ca0.jpg?v=1759252714&width=533",
        hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_83a14506-4fc8-4172-a90c-4cd3498fdbb2.jpg?v=1759252714&width=533",
        title: "Hot Red Kurta Pajama With Embroidery",
        rating: "5.0",
        reviews: "75",
        oldPrice: "3,999.00",
        newPrice: "2,499.00",
        href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
    },
];



const Home = () => {

    // BestSeller Slider
    const sliderRef = useRef(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(true);

    useEffect(() => {
        const slider = sliderRef.current;

        if (!slider) {
            return undefined;
        }

        const updateScrollState = () => {
            const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

            setCanScrollPrev(slider.scrollLeft > 4);
            setCanScrollNext(slider.scrollLeft < maxScrollLeft - 4);
        };

        const handleResize = () => {
            window.requestAnimationFrame(updateScrollState);
        };

        updateScrollState();

        slider.addEventListener("scroll", updateScrollState, { passive: true });
        window.addEventListener("resize", handleResize);

        return () => {
            slider.removeEventListener("scroll", updateScrollState);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleSliderMove = (direction) => {
        const slider = sliderRef.current;

        if (!slider) {
            return;
        }

        const firstCard = slider.querySelector(".bestseller-main");
        const track = slider.querySelector(".bestseller-track");

        if (!firstCard || !track) {
            return;
        }

        const gap = parseFloat(window.getComputedStyle(track).gap || "0");
        const distance = firstCard.getBoundingClientRect().width + gap;

        slider.scrollBy({
            left: direction * distance,
            behavior: "smooth",
        });
    };

    return (
        <>
        <Header/>
        <main className="home-page">

            {/* Hero Section Start */}
            <section className="hero-main">
                <div className="image">
                    <picture>
                        <source media="(max-width: 768px)" srcSet={heroImages.mobile} />
                        <img src={heroImages.desktop} alt="Jashn Kurta festive hero collection" />
                    </picture>
                </div>
                <div className="container">
                    <div className="hero-text">
                        <h1>Why Blend In When You Can Rule The Room?</h1>
                        <p>
                            Stand out with kurtas that scream confidence and class that own every moment.
                        </p>
                        <div className="hero-actions">
                           <Link to={ROUTES.bestSellers}>Shop Power Looks Now</Link> 
                        </div>
                    </div>
                </div>
            </section>
            {/* Hero Section End */}

            {/* Category Showcase Section Start */}
            <CategoryShowcase/>
            {/* Category Showcase Section End */}

            {/* BestSeller Start */}
            <section className="bestseller-section">
                <div className="container">
                    <div className="bestseller-title-main">
                        <span className="title-1">BUILT TO IMPRESS</span>
                        <span className="title-2">Best Sellers</span>
                    </div>
                    <div className="bestseller-shell">

                        <button
                            className="bestseller-arrow bestseller-arrow-left"
                            type="button"
                            aria-label="Show previous products"
                            onClick={() => handleSliderMove(-1)}
                            disabled={!canScrollPrev}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M14.5 5 8 12l6.5 7" />
                            </svg>
                        </button>

                        <div className="bestseller-slider" ref={sliderRef}>
                            <div className="bestseller-track">
                                {bestSellerProducts.map((product) => (
                                    <BestSeller
                                        key={product.href + product.title}
                                        href={product.href}
                                        image={product.image}
                                        hoverImage={product.hoverImage}
                                        title={product.title}
                                        rating={product.rating}
                                        reviews={product.reviews}
                                        oldPrice={product.oldPrice}
                                        newPrice={product.newPrice}
                                    />
                                ))}
                            </div>
                        </div>

                        <button
                            className="bestseller-arrow bestseller-arrow-right"
                            type="button"
                            aria-label="Show next products"
                            onClick={() => handleSliderMove(1)}
                            disabled={!canScrollNext}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M9.5 5 16 12l-6.5 7" />
                            </svg>
                        </button>
                    </div>
                    <div className="viewall-button">
                        <Link to={ROUTES.bestSellers}>View All</Link> 
                    </div>
                </div>
            </section>
            {/* BestSeller End */}


            {/* Occasion Start */}
            <Occasion/>
            {/* Occasion End */}


            {/* Top Pick Start */}
            <TopPicks/>
            {/* Top Pick End */}


            {/* ComboBanner Start */}
            <section className="combo-banner-section">
                <div className="combo-banner">
                    <img
                        src="https://jashnkurta.com/cdn/shop/files/offer-block-bg.png?v=1756959547&width=2000"
                        alt="Kurta combo spotlight"
                    />
                    <div className="container">
                        <div className="combo-banner-content">
                            <h2>Kurta Combos that Steal the Spotlight!</h2>
                            <p>Premium kurtas designed to impress — together.</p>
                            <div className="viewall-button">
                                <Link to={ROUTES.offers}>Get The Look</Link> 
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ComboBanner End */}


            {/* Fresh Arrival Start */}
            <FreshArrivals/>
            {/* Fresh Arrival Start */}


            {/* Socially Approved Start */}
            <SociallyAproved/>
            {/* Socially Approved End */}

            
            {/* Promise Section Start */}
            <PromiseSection/>
            {/* Promise Section End */}
        </main>
        <Footer/>
        </>
    );
};

export default Home;
