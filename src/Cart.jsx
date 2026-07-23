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

const Cart = () => {
    const { cartItems, cartTotal, removeFromCart, updateCartQuantity } = useShop();

    return (
        <>
            <Header />
            <main className="shop-list-page">
                <section className="shop-list-heading">
                    <div className="container">
                        <Breadcrumb
                            items={[
                                { label: "Home", to: ROUTES.home },
                                { label: "Shopping Cart" },
                            ]}
                        />
                        <h1>Shopping Cart</h1>
                        <p>{cartItems.length} {cartItems.length === 1 ? "item" : "items"} ready for checkout</p>
                    </div>
                </section>

                <section className="shop-list-section">
                    <div className="container">
                        {cartItems.length > 0 ? (
                            <div className="cart-layout">
                                <div className="shop-list-items">
                                    {cartItems.map((item) => (
                                        <article className="shop-list-item" key={item.id}>
                                            <Link to={getProductPath(item)} className="shop-list-image">
                                                <img src={item.image} alt={item.title} />
                                            </Link>

                                            <div className="shop-list-details">
                                                <Link to={getProductPath(item)}>
                                                    {item.title}
                                                </Link>
                                                <div className="shop-list-price">
                                                    <span>{formatPrice(item.newPrice)}</span>
                                                    {item.oldPrice ? <del>{formatPrice(item.oldPrice)}</del> : null}
                                                </div>
                                                <div className="cart-quantity">
                                                    <button
                                                        type="button"
                                                        aria-label={`Decrease quantity for ${item.title}`}
                                                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                                    >
                                                        -
                                                    </button>
                                                    <span>{item.quantity}</span>
                                                    <button
                                                        type="button"
                                                        aria-label={`Increase quantity for ${item.title}`}
                                                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="shop-list-actions">
                                                <strong>{formatPrice(Number(String(item.newPrice).replaceAll(",", "")) * item.quantity)}</strong>
                                                <button type="button" onClick={() => removeFromCart(item.id)}>
                                                    Remove
                                                </button>
                                            </div>
                                        </article>
                                    ))}
                                </div>

                                <aside className="cart-summary">
                                    <h2>Order Summary</h2>
                                    <div>
                                        <span>Subtotal</span>
                                        <strong>{formatPrice(cartTotal)}</strong>
                                    </div>
                                    <div>
                                        <span>Delivery</span>
                                        <strong>Free</strong>
                                    </div>
                                    <div className="cart-summary-total">
                                        <span>Total</span>
                                        <strong>{formatPrice(cartTotal)}</strong>
                                    </div>
                                    <Link className="cart-checkout-link" to={ROUTES.checkout}>Checkout</Link>
                                    <Link to={ROUTES.bestSellers}>Continue Shopping</Link>
                                </aside>
                            </div>
                        ) : (
                            <div className="shop-empty-state">
                                <h2>Your cart is empty</h2>
                                <p>Add your favorite kurtas and they will appear here.</p>
                                <Link to={ROUTES.bestSellers}>Shop Best Sellers</Link>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default Cart;
