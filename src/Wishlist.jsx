import React from "react";
import { Link } from "react-router";
import Footer from "./Footer";
import Header from "./Header";
import Breadcrumb from "./Breadcrumb";
import { useShop } from "./ShopContext";
import { getProductPath } from "./products/productUtils";
import { ROUTES } from "./routes";

const formatPrice = (value) => {
    const amount = Number(String(value).replaceAll(",", ""));

    return `Rs. ${amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
};

const Wishlist = () => {
    const { addToCart, removeFromWishlist, wishlistItems } = useShop();

    return (
        <>
            <Header />
            <main className="shop-list-page">
                <section className="shop-list-heading">
                    <div className="container">
                        <Breadcrumb
                            items={[
                                { label: "Home", to: ROUTES.home },
                                { label: "Wishlist" },
                            ]}
                        />
                        <h1>Wishlist</h1>
                        <p>{wishlistItems.length} saved {wishlistItems.length === 1 ? "style" : "styles"}</p>
                    </div>
                </section>

                <section className="shop-list-section">
                    <div className="container">
                        {wishlistItems.length > 0 ? (
                            <div className="wishlist-grid">
                                {wishlistItems.map((item) => (
                                    <article className="wishlist-card" key={item.id}>
                                        <Link to={getProductPath(item)} className="wishlist-card-image">
                                            <img src={item.image} alt={item.title} />
                                        </Link>

                                        <div className="wishlist-card-body">
                                            <Link to={getProductPath(item)}>
                                                {item.title}
                                            </Link>
                                            <div className="shop-list-price">
                                                <span>{formatPrice(item.newPrice)}</span>
                                                {item.oldPrice ? <del>{formatPrice(item.oldPrice)}</del> : null}
                                            </div>
                                            <div className="wishlist-card-actions">
                                                <button type="button" onClick={() => addToCart(item)} disabled={!item.available}>
                                                    {item.available ? "Add To Cart" : "Sold Out"}
                                                </button>
                                                <button type="button" onClick={() => removeFromWishlist(item.id)}>
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="shop-empty-state">
                                <h2>Your wishlist is empty</h2>
                                <p>Tap the heart icon on any kurta to save it here.</p>
                                <Link to={ROUTES.bestSellers}>Explore Kurtas</Link>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default Wishlist;
