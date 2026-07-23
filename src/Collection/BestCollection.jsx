import React, { useEffect, useRef, useState } from "react";
import BestSeller from "../Hero/BestSeller";


const BestCollection = () => {
    const bestCollection = [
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
    ];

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
            <section className="bestseller-section" style={{ padding: "60px 0px" }}>
                <div className="container">
                    <div className="bestseller-title-main">
                        <span className="title-2">Best Collection</span>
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
                            <div
                                className="bestseller-track"
                                style={{ "--cards-visible": 4, gap: "30px" }}
                            >
                                {bestCollection.map((product) => (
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
                </div>
            </section>
        </>
    )
}

export default BestCollection;
