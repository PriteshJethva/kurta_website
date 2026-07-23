import React, { useState } from "react";
import { Link } from "react-router";
import { useShop } from "../ShopContext";
import { getProductPath } from "../products/productUtils";

const BestSellerCard = ({
    href,
    image,
    hoverImage,
    title,
    rating,
    reviews,
    oldPrice,
    newPrice,
    available = true,
}) => {
    const [hovered, setHovered] = useState(false);
    const { addToCart, addToWishlist, getCartQuantity, isInWishlist } = useShop();
    const badge = available ? "Sale" : "Sold Out";
    const product = {
        href,
        image,
        hoverImage,
        title,
        rating,
        reviews,
        oldPrice,
        newPrice,
        available,
    };
    const isWishlisted = isInWishlist(product);
    const cartQuantity = getCartQuantity(product);
    const productPath = getProductPath(product);

    const handleWishlistClick = (event) => {
        event.stopPropagation();
        addToWishlist(product);
    };

    const handleCartClick = (event) => {
        event.stopPropagation();

        if (available) {
            addToCart(product);
        }
    };

    return (
        <article className={`bestseller-main${available ? "" : " is-sold-out"}`}>
            <div className="bestseller-inner">
                <div
                    className={`bestseller-image-link${hovered ? " is-hovered" : ""}`}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                >
                    <Link className="bestseller-media-link" to={productPath} aria-label={title}>
                        <span className="bestseller-badge">{badge}</span>

                        <img className="bestseller-main-img" src={image} alt={title} loading="lazy" />

                        {hoverImage ? (
                            <img
                                src={hoverImage}
                                alt=""
                                aria-hidden="true"
                                className="bestseller-hover-img"
                                loading="lazy"
                            />
                        ) : null}
                    </Link>

                    <div className="bestseller-actions-top">
                        <button
                            type="button"
                            className={`bestseller-icon-btn${isWishlisted ? " is-added" : ""}`}
                            aria-label={isWishlisted ? "Already in wishlist" : "Add to wishlist"}
                            onClick={handleWishlistClick}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                        </button>
                    </div>

                    <button
                        type="button"
                        className={`bestseller-atc-bar${cartQuantity > 0 ? " is-added" : ""}`}
                        disabled={!available}
                        aria-disabled={!available}
                        onClick={handleCartClick}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        <span>{available ? (cartQuantity > 0 ? `ADDED (${cartQuantity})` : "ADD TO CART") : "SOLD OUT"}</span>
                    </button>
                </div>

                <div className="bestseller-text">
                    <Link className="bestseller-title" to={productPath}>
                        {title}
                    </Link>

                    <div className="bestseller-reviews" aria-label={`${rating} stars from ${reviews} reviews`}>
                        <span className="bestseller-star" aria-hidden="true">&#9733;</span>
                        <span>{rating}</span>
                        <span>({reviews} Reviews)</span>
                    </div>

                    <div className="price">
                        <span className="old">Rs. {oldPrice}</span>
                        <span className="new"> Rs. {newPrice}</span>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default BestSellerCard;
