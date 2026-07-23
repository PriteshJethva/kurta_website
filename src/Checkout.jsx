import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import Breadcrumb from "./Breadcrumb";
import Footer from "./Footer";
import Header from "./Header";
import { useShop } from "./ShopContext";
import { ROUTES } from "./routes";
import { formatProductPrice, getProductPath } from "./products/productUtils";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";
const RAZORPAY_KEY_ID = process.env.REACT_APP_RAZORPAY_KEY_ID;
const hasRazorpayKey = Boolean(RAZORPAY_KEY_ID && !RAZORPAY_KEY_ID.includes("your_key_id_here"));

const loadRazorpayScript = () =>
    new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");
        script.src = RAZORPAY_SCRIPT_URL;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useShop();
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [paymentError, setPaymentError] = useState("");
    const [paymentId, setPaymentId] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const orderNumber = useMemo(() => `JK${Date.now().toString().slice(-6)}`, []);

    const confirmOrder = (nextPaymentId = "") => {
        setPaymentId(nextPaymentId);
        setIsOrderPlaced(true);
        clearCart();
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setPaymentError("");

        if (paymentMethod !== "razorpay") {
            confirmOrder();
            return;
        }

        if (!hasRazorpayKey) {
            setPaymentError("Razorpay is not configured yet. Please choose Cash on Delivery.");
            return;
        }

        setIsSubmitting(true);
        const isLoaded = await loadRazorpayScript();
        setIsSubmitting(false);

        if (!isLoaded) {
            setPaymentError("Unable to load Razorpay. Please check your connection and try again.");
            return;
        }

        const formData = new FormData(event.currentTarget);
        const customerName = String(formData.get("name") || "");
        const customerEmail = String(formData.get("email") || "");
        const customerPhone = String(formData.get("phone") || "");

        const razorpay = new window.Razorpay({
            key: RAZORPAY_KEY_ID,
            amount: Math.round(cartTotal * 100),
            currency: "INR",
            name: "JashnKurta",
            description: `Order ${orderNumber}`,
            image: `${window.location.origin}${process.env.PUBLIC_URL}/images/logo.png`,
            prefill: {
                name: customerName,
                email: customerEmail,
                contact: customerPhone,
            },
            notes: {
                order_number: orderNumber,
            },
            theme: {
                color: "#262626",
            },
            handler: (response) => {
                confirmOrder(response.razorpay_payment_id);
            },
            modal: {
                ondismiss: () => {
                    setPaymentError("Payment was cancelled. You can try Razorpay again or choose Cash on Delivery.");
                },
            },
        });

        razorpay.on("payment.failed", (response) => {
            setPaymentError(response.error?.description || "Payment failed. Please try again.");
        });

        razorpay.open();
    };

    if (isOrderPlaced) {
        return (
            <>
                <Header />
                <main className="checkout-page">
                    <section className="shop-list-heading">
                        <div className="container">
                            <Breadcrumb
                                items={[
                                    { label: "Home", to: ROUTES.home },
                                    { label: "Checkout" },
                                ]}
                            />
                            <h1>Order Confirmed</h1>
                            <p>Your order request has been received.</p>
                        </div>
                    </section>
                    <section className="checkout-section">
                        <div className="container">
                            <div className="checkout-success">
                                <span>Order #{orderNumber}</span>
                                <h2>Thank you for shopping with JashnKurta.</h2>
                                <p>
                                    {paymentId
                                        ? `Payment received through Razorpay. Payment ID: ${paymentId}.`
                                        : "Our team will contact you shortly to confirm delivery details and payment."}
                                </p>
                                <Link to={ROUTES.bestSellers}>Continue Shopping</Link>
                            </div>
                        </div>
                    </section>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="checkout-page">
                <section className="shop-list-heading">
                    <div className="container">
                        <Breadcrumb
                            items={[
                                { label: "Home", to: ROUTES.home },
                                { label: "Shopping Cart", to: ROUTES.cart },
                                { label: "Checkout" },
                            ]}
                        />
                        <h1>Checkout</h1>
                        <p>Complete your details to place the order</p>
                    </div>
                </section>

                <section className="checkout-section">
                    <div className="container">
                        {cartItems.length > 0 ? (
                            <form className="checkout-layout" onSubmit={handleSubmit}>
                                <div className="checkout-form">
                                    <section className="checkout-panel">
                                        <h2>Contact Details</h2>
                                        <div className="checkout-field-grid">
                                            <label>
                                                Full Name *
                                                <input type="text" name="name" autoComplete="name" required />
                                            </label>
                                            <label>
                                                Phone Number *
                                                <input type="tel" name="phone" autoComplete="tel" required />
                                            </label>
                                        </div>
                                        <label>
                                            Email Address *
                                            <input type="email" name="email" autoComplete="email" required />
                                        </label>
                                    </section>

                                    <section className="checkout-panel">
                                        <h2>Delivery Address</h2>
                                        <label>
                                            Address *
                                            <textarea name="address" rows="3" autoComplete="street-address" required />
                                        </label>
                                        <div className="checkout-field-grid">
                                            <label>
                                                City *
                                                <input type="text" name="city" autoComplete="address-level2" required />
                                            </label>
                                            <label>
                                                State *
                                                <input type="text" name="state" autoComplete="address-level1" required />
                                            </label>
                                            <label>
                                                PIN Code *
                                                <input type="text" name="pincode" inputMode="numeric" autoComplete="postal-code" required />
                                            </label>
                                            <label>
                                                Country
                                                <input type="text" name="country" defaultValue="India" autoComplete="country-name" />
                                            </label>
                                        </div>
                                    </section>

                                    <section className="checkout-panel">
                                        <h2>Payment Method</h2>
                                        <div className="checkout-payment-options">
                                            <label>
                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    value="cod"
                                                    checked={paymentMethod === "cod"}
                                                    onChange={(event) => setPaymentMethod(event.target.value)}
                                                />
                                                Cash on Delivery
                                            </label>
                                            <label>
                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    value="razorpay"
                                                    disabled={!hasRazorpayKey}
                                                    checked={paymentMethod === "razorpay"}
                                                    onChange={(event) => setPaymentMethod(event.target.value)}
                                                />
                                                Razorpay
                                            </label>
                                        </div>
                                        {!hasRazorpayKey ? (
                                            <p className="checkout-payment-note">
                                                Razorpay will be available soon.
                                            </p>
                                        ) : paymentMethod === "razorpay" ? (
                                            <p className="checkout-payment-note">
                                                Pay securely with UPI, cards, net banking, and wallets through Razorpay.
                                            </p>
                                        ) : null}
                                        <label>
                                            Order Notes
                                            <textarea name="notes" rows="3" placeholder="Size notes, delivery instructions, or occasion details" />
                                        </label>
                                    </section>
                                </div>

                                <aside className="checkout-summary">
                                    <h2>Order Summary</h2>
                                    <div className="checkout-summary-items">
                                        {cartItems.map((item) => (
                                            <article className="checkout-summary-item" key={item.id}>
                                                <Link to={getProductPath(item)}>
                                                    <img src={item.image} alt={item.title} />
                                                </Link>
                                                <div>
                                                    <Link to={getProductPath(item)}>{item.title}</Link>
                                                    <span>Qty: {item.quantity}</span>
                                                </div>
                                                <strong>
                                                    {formatProductPrice(Number(String(item.newPrice).replaceAll(",", "")) * item.quantity)}
                                                </strong>
                                            </article>
                                        ))}
                                    </div>
                                    <div className="checkout-total-row">
                                        <span>Subtotal</span>
                                        <strong>{formatProductPrice(cartTotal)}</strong>
                                    </div>
                                    <div className="checkout-total-row">
                                        <span>Delivery</span>
                                        <strong>Free</strong>
                                    </div>
                                    <div className="checkout-total-row checkout-grand-total">
                                        <span>Total</span>
                                        <strong>{formatProductPrice(cartTotal)}</strong>
                                    </div>
                                    {paymentError ? <p className="checkout-payment-error">{paymentError}</p> : null}
                                    <button type="submit" disabled={isSubmitting}>
                                        {isSubmitting
                                            ? "Opening Payment..."
                                            : paymentMethod === "razorpay"
                                                ? "Pay With Razorpay"
                                                : "Place Order"}
                                    </button>
                                    <Link className="checkout-edit-cart" to={ROUTES.cart}>Edit Cart</Link>
                                </aside>
                            </form>
                        ) : (
                            <div className="shop-empty-state">
                                <h2>Your cart is empty</h2>
                                <p>Add items to your cart before checkout.</p>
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

export default Checkout;
