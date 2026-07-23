import React from "react";
import { Link } from "react-router";
import Footer from "./Footer";
import Header from "./Header";
import { ROUTES } from "./routes";

const NotFound = () => (
    <>
        <Header />
        <main className="shop-list-page">
            <section className="shop-list-heading">
                <div className="container">
                    <h1>Page Not Found</h1>
                    <p>The page you requested does not exist or has been moved.</p>
                </div>
            </section>
            <section className="shop-list-section">
                <div className="container">
                    <div className="shop-empty-state">
                        <Link to={ROUTES.home}>Back to Home</Link>
                        <Link to={ROUTES.bestSellers}>Shop Best Sellers</Link>
                    </div>
                </div>
            </section>
        </main>
        <Footer />
    </>
);

export default NotFound;
