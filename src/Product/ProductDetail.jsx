import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import Footer from "../Footer";
import Header from "../Header";
import PromiseSection from "../Hero/PromiseSection";
import { useShop } from "../ShopContext";
import { getProductBySlug } from "../products/allProducts";
import Breadcrumb from "../Breadcrumb";
import { getProductBreadcrumb, ROUTES } from "../routes";
import {
    formatProductPrice,
    getDefaultSizes,
    getProductDescription,
    getProductImages,
} from "../products/productUtils";

const trustBadges = [
    { icon: "↩", label: "3 Day Return/Exchange" },
    { icon: "🚚", label: "Free Doorstep Delivery" },
    { icon: "🔒", label: "Safe & Secure Payments" },
    { icon: "✓", label: "Premium Quality Guarantee" },
];

const premiumFeatures = [
    {
        number: "01",
        title: "Premium Fabric",
        text: "Luxurious silk and cotton blend offering the perfect mix of shine, softness, and breathability—ideal for both festive evenings and daily wear.",
        note: "Crafted to keep you stylish without compromising on comfort.",
    },
    {
        number: "02",
        title: "Unique Prints & Designs",
        text: "Inspired by traditional artistry with a modern twist, from subtle motifs to bold statement patterns that make you stand out.",
        note: "Each design tells a story of culture blended with modern elegance.",
    },
    {
        number: "03",
        title: "Fine Tailoring",
        text: "Expert craftsmanship with clean cuts, reinforced stitching, and attention to detail for a perfect fit and long-lasting durability.",
        note: "Every stitch is made to ensure timeless wear and sophistication.",
    },
    {
        number: "04",
        title: "Skin-Friendly Comfort",
        text: "Lightweight, breathable, and gentle on skin—keeps you comfortable through long celebrations or casual outings.",
        note: "Ideal for day-long wear without irritation or discomfort.",
    },
];

const faqs = [
    {
        question: "What fabric are the kurtas made of?",
        answer: "Our kurtas are crafted from premium fabrics like silk, cotton, linen, and blended materials. Each product description clearly mentions the fabric used.",
    },
    {
        question: "How do I choose the right size?",
        answer: "We provide a detailed size chart on every product page. Please measure your chest and shoulder to select the best fit. If you are in between sizes, we recommend choosing one size larger for comfort.",
    },
    {
        question: "Are the colors exactly as shown in the photos?",
        answer: "We use professional photography under natural lighting, but slight variations in shade may occur due to screen resolution or lighting.",
    },
    {
        question: "How should I wash and care for my kurta?",
        answer: "Cotton kurtas: gentle machine wash or hand wash in cold water. Silk and embroidered kurtas: dry clean only. Always check the wash care label on the garment for best results.",
    },
    {
        question: "Can I wear these kurtas for both casual and festive occasions?",
        answer: "Yes. Our kurtas are designed for versatility—wear them casually with jeans or style them with churidar or pajama for weddings, festivals, and special events.",
    },
];

const sampleReviews = [
    { name: "Neeraj Iyer", title: "Good", text: "Great kurta. Fit is perfect. Quality is good. Color is good. Fabric is good. Good value." },
    { name: "Ishaan Jain", title: "Modern Premium Silk Design", text: "Silk fabric is made very well. I will recommend this to others. This is a very good purchase for me." },
    { name: "Shubham Bhat", title: "Nice", text: "Good color. Quality is good. Perfect fit. Very good value for money. Quality is excellent." },
    { name: "Pradeep Iyer", title: "Beautiful", text: "Nice silk fabric. Quality is excellent. Fit is perfect. Very happy. Worth the money." },
    { name: "Vikram Verma", title: "Outstanding", text: "Perfect kurta. Quality is very good. Fit is perfect. Perfect for special occasions." },
];

const ProductDetail = () => {
    const { slug } = useParams();
    const product = getProductBySlug(slug);
    const { addToCart, addToWishlist, getCartQuantity, isInWishlist } = useShop();

    const images = useMemo(() => (product ? getProductImages(product) : []), [product]);
    const description = useMemo(() => (product ? getProductDescription(product) : {}), [product]);
    const sizes = useMemo(() => product?.sizes || getDefaultSizes(), [product]);

    const [activeImage, setActiveImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [openSection, setOpenSection] = useState("details");
    const [openFaq, setOpenFaq] = useState(0);
    const [formSubmitted, setFormSubmitted] = useState(false);

    useEffect(() => {
        setActiveImage(0);
        setSelectedSize("");
        setQuantity(1);
        setOpenSection("details");
        setFormSubmitted(false);

        if (product) {
            document.title = `${product.title} – JashnKurta`;
        }
    }, [slug, product]);

    if (!product) {
        return (
            <>
                <Header />
                <main className="shop-list-page">
                    <section className="shop-list-heading">
                        <div className="container">
                            <h1>Product Not Found</h1>
                            <p>The kurta you are looking for is unavailable or may have moved.</p>
                        </div>
                    </section>
                    <section className="shop-list-section">
                        <div className="container">
                            <div className="shop-empty-state">
                                <Link to={ROUTES.bestSellers}>Browse Best Sellers</Link>
                            </div>
                        </div>
                    </section>
                </main>
                <Footer />
            </>
        );
    }

    const isWishlisted = isInWishlist(product);
    const cartQuantity = getCartQuantity(product);
    const viewingCount = 12 + (product.reviews ? Number(product.reviews) % 17 : 5);
    const recentBuyers = 18 + (product.reviews ? Number(product.reviews) % 24 : 8);

    const handleAddToCart = () => {
        if (!product.available) {
            return;
        }

        for (let index = 0; index < quantity; index += 1) {
            addToCart(product);
        }
    };

    const handleWishlist = () => {
        addToWishlist(product);
    };

    const handleQuestionSubmit = (event) => {
        event.preventDefault();
        setFormSubmitted(true);
    };

    const toggleSection = (section) => {
        setOpenSection((current) => (current === section ? "" : section));
    };

    return (
        <>
            <Header />
            <main className="product-page">
                <section className="product-breadcrumb">
                    <div className="container">
                        <Breadcrumb items={getProductBreadcrumb(product.title)} />
                    </div>
                </section>
                <section className="product-main">
                    <div className="container">
                        <div className="product-layout">
                            <div className="product-gallery">
                                <div className="product-gallery-main">
                                    <img src={images[activeImage]} alt={product.title} />
                                </div>
                                {images.length > 1 ? (
                                    <div className="product-gallery-thumbs">
                                        {images.map((image, index) => (
                                            <button
                                                key={image}
                                                type="button"
                                                className={`product-thumb${activeImage === index ? " is-active" : ""}`}
                                                onClick={() => setActiveImage(index)}
                                                aria-label={`Show image ${index + 1}`}
                                            >
                                                <img src={image} alt="" />
                                            </button>
                                        ))}
                                    </div>
                                ) : null}
                            </div>

                            <div className="product-info">
                                <div className="product-meta">
                                    <span>{product.reviews} reviews</span>
                                    <span className="product-viewing">👁️ {viewingCount} people are viewing this product now</span>
                                </div>

                                <h1>{product.title}</h1>

                                <div className="product-price-block">
                                    <div className="product-price-row">
                                        {product.oldPrice ? (
                                            <del>{formatProductPrice(product.oldPrice)}</del>
                                        ) : null}
                                        <strong>{formatProductPrice(product.newPrice)}</strong>
                                        {product.available ? <span className="product-sale-badge">Sale</span> : null}
                                    </div>
                                    <p className="product-tax-note">(Incl. of all taxes)</p>
                                    <p className="product-prepaid-offer">Extra 5% off* — Get 5% off on order above 999 INR</p>
                                </div>

                                <p className="product-social-proof">✅ {recentBuyers} people bought this in the last 24 hours</p>

                                <div className="product-rating-row" aria-label={`${product.rating} stars from ${product.reviews} reviews`}>
                                    <span className="product-star">★</span>
                                    <span>{product.rating}</span>
                                    <span>({product.reviews} Reviews)</span>
                                </div>

                                <div className="product-option">
                                    <span className="product-option-label">Size :</span>
                                    <div className="product-size-grid">
                                        {sizes.map((size) => (
                                            <button
                                                key={size}
                                                type="button"
                                                className={`product-size-btn${selectedSize === size ? " is-selected" : ""}`}
                                                onClick={() => setSelectedSize(size)}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="product-option">
                                    <span className="product-option-label">Quantity</span>
                                    <div className="product-quantity">
                                        <button
                                            type="button"
                                            aria-label="Decrease quantity"
                                            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                                        >
                                            -
                                        </button>
                                        <span>{quantity}</span>
                                        <button
                                            type="button"
                                            aria-label="Increase quantity"
                                            onClick={() => setQuantity((current) => current + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="product-actions">
                                    <button
                                        type="button"
                                        className="product-add-cart"
                                        disabled={!product.available}
                                        onClick={handleAddToCart}
                                    >
                                        {product.available
                                            ? cartQuantity > 0
                                                ? `Add To Cart (${cartQuantity} in cart)`
                                                : "Add To Cart"
                                            : "Sold Out"}
                                    </button>
                                    <button
                                        type="button"
                                        className={`product-wishlist-btn${isWishlisted ? " is-added" : ""}`}
                                        onClick={handleWishlist}
                                    >
                                        {isWishlisted ? "In Wishlist" : "Wishlist"}
                                    </button>
                                </div>

                                <div className="product-timeline">
                                    <div><span>🛒</span><strong>Order Placed</strong></div>
                                    <div><span>🚚</span><strong>Order Shipped</strong></div>
                                    <div><span>📦</span><strong>Order Delivered</strong></div>
                                </div>

                                <div className="product-trust-grid">
                                    {trustBadges.map((badge) => (
                                        <div key={badge.label} className="product-trust-item">
                                            <span aria-hidden="true">{badge.icon}</span>
                                            <p>{badge.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="product-content-section">
                    <div className="container">
                        <div className="product-accordion">
                            <button
                                type="button"
                                className={`product-accordion-trigger${openSection === "details" ? " is-open" : ""}`}
                                onClick={() => toggleSection("details")}
                            >
                                Product Details
                            </button>
                            {openSection === "details" ? (
                                <div className="product-accordion-panel">
                                    <p>
                                        <strong>Disclaimer:</strong> This product draws inspiration from a celebrity-inspired style.
                                        We do not claim any official association, partnership, or endorsement.
                                    </p>
                                </div>
                            ) : null}

                            <button
                                type="button"
                                className={`product-accordion-trigger${openSection === "description" ? " is-open" : ""}`}
                                onClick={() => toggleSection("description")}
                            >
                                Product Description
                            </button>
                            {openSection === "description" ? (
                                <div className="product-accordion-panel">
                                    <table className="product-description-table">
                                        <tbody>
                                            <tr><th>COLOUR</th><td>{description.colour}</td></tr>
                                            <tr><th>SLEEVE LENGTH</th><td>{description.sleeveLength}</td></tr>
                                            <tr><th>NECK</th><td>{description.neck}</td></tr>
                                            <tr><th>FABRIC</th><td>{description.fabric}</td></tr>
                                            <tr><th>WORK</th><td>{description.work}</td></tr>
                                            <tr><th>ITEM INCLUDED</th><td>{description.itemIncluded}</td></tr>
                                            <tr><th>WASH CARE</th><td>{description.washCare}</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            ) : null}

                            <button
                                type="button"
                                className={`product-accordion-trigger${openSection === "size-guide" ? " is-open" : ""}`}
                                onClick={() => toggleSection("size-guide")}
                            >
                                Size Guide
                            </button>
                            {openSection === "size-guide" ? (
                                <div className="product-accordion-panel">
                                    <table className="product-description-table">
                                        <tbody>
                                            <tr><th>S/38</th><td>Chest 38&quot; | Shoulder 17&quot;</td></tr>
                                            <tr><th>M/40</th><td>Chest 40&quot; | Shoulder 18&quot;</td></tr>
                                            <tr><th>L/42</th><td>Chest 42&quot; | Shoulder 19&quot;</td></tr>
                                            <tr><th>XL/44</th><td>Chest 44&quot; | Shoulder 20&quot;</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            ) : null}
                        </div>

                        <div className="product-question-card">
                            <h3>Have Questions?</h3>
                            <p>Ask anything about this kurta and our team will get back to you.</p>
                            {formSubmitted ? (
                                <p className="product-form-success">Thank you. Your question has been submitted.</p>
                            ) : (
                                <form className="product-question-form" onSubmit={handleQuestionSubmit}>
                                    <label>
                                        Name
                                        <input type="text" name="name" required />
                                    </label>
                                    <label>
                                        Email *
                                        <input type="email" name="email" required />
                                    </label>
                                    <label>
                                        Phone Number
                                        <input type="tel" name="phone" />
                                    </label>
                                    <label>
                                        Message
                                        <textarea name="message" rows="4" required />
                                    </label>
                                    <button type="submit">Send Question</button>
                                </form>
                            )}
                        </div>
                    </div>
                </section>

                <section className="product-premium-section">
                    <div className="container">
                        <div className="product-premium-grid">
                            {premiumFeatures.map((feature) => (
                                <article key={feature.number} className="product-premium-card">
                                    <span>{feature.number}</span>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.text}</p>
                                    <em>{feature.note}</em>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="product-faq-section">
                    <div className="container">
                        <div className="product-section-heading">
                            <h2>FAQs</h2>
                            <p>Have a question? We are here to help.</p>
                        </div>
                        <div className="product-faq-list">
                            {faqs.map((faq, index) => (
                                <div key={faq.question} className="product-faq-item">
                                    <button
                                        type="button"
                                        className={`product-faq-trigger${openFaq === index ? " is-open" : ""}`}
                                        onClick={() => setOpenFaq((current) => (current === index ? -1 : index))}
                                    >
                                        {index + 1}. {faq.question}
                                    </button>
                                    {openFaq === index ? <p>{faq.answer}</p> : null}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="product-reviews-section">
                    <div className="container">
                        <div className="product-section-heading">
                            <h2>Customer Reviews</h2>
                            <p>Based on {product.reviews} reviews</p>
                        </div>

                        <div className="product-review-summary">
                            <strong>{product.rating}</strong>
                            <span>★ average rating</span>
                        </div>

                        <div className="product-review-list">
                            {sampleReviews.map((review) => (
                                <article key={review.name} className="product-review-card">
                                    <div className="product-review-head">
                                        <span>{review.name.charAt(0)}</span>
                                        <div>
                                            <strong>{review.name}</strong>
                                            <p>{review.title}</p>
                                        </div>
                                    </div>
                                    <p>{review.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <PromiseSection />
            <Footer />
        </>
    );
};

export default ProductDetail;
