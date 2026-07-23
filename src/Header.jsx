import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { useShop } from "./ShopContext";
import { COLLECTION_LINKS, NAV_LINKS, ROUTES } from "./routes";
import allProducts from "./products/allProducts";
import { formatProductPrice, getProductPath } from "./products/productUtils";

const Header = () => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileCollectionsOpen, setIsMobileCollectionsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const searchInputRef = useRef(null);
    const { cartCount, wishlistCount } = useShop();
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const searchSuggestions = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) {
            return [];
        }

        return allProducts
            .filter((product) => product.title.toLowerCase().includes(query))
            .slice(0, 5);
    }, [searchQuery]);

    useEffect(() => {
        if (!isSearchOpen) {
            return undefined;
        }

        const focusTimer = window.setTimeout(() => {
            searchInputRef.current?.focus();
        }, 120);

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeSearch();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.clearTimeout(focusTimer);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isSearchOpen]);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsMobileCollectionsOpen(false);
        closeSearch();
    }, [pathname]);

    const getNavClassName = (link) => ({ isActive }) => {
        const active = link.match ? link.match(pathname) : isActive;

        return active ? "is-active" : undefined;
    };

    const toggleSearch = () => {
        setIsSearchOpen((currentState) => !currentState);
        setIsMobileMenuOpen(false);
    };

    const closeSearch = () => {
        setIsSearchOpen(false);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen((currentState) => !currentState);
        setIsSearchOpen(false);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const toggleMobileCollections = () => {
        setIsMobileCollectionsOpen((currentState) => !currentState);
    };

    const handleSearchSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const query = String(formData.get("q") || "").trim();

        closeSearch();
        navigate(query ? `${ROUTES.search}?q=${encodeURIComponent(query)}` : ROUTES.search);
    };

    const handleSuggestionClick = () => {
        closeSearch();
        setSearchQuery("");
    };

    return (

        <>

            <div className="announcement-bar" aria-label="Store offers">
                <div className="announcement-track">
                    <span>Free Delivery on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                    <span>5% Discount on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                    <span>Free Delivery on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                    <span>5% Discount on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                    <span>Free Delivery on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                    <span>5% Discount on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                    <span>Free Delivery on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                    <span>5% Discount on Prepaid Orders</span>
                    <i aria-hidden="true"></i>
                </div>
            </div>

            <div className="header-main">
                <div className="container">
                    <div className="header-inner">
                        <button
                            type="button"
                            className="mobile-menu-toggle"
                            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                            aria-expanded={isMobileMenuOpen}
                            aria-controls="site-navigation"
                            onClick={toggleMobileMenu}
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>

                        <div className="logo" >
                            <Link to={ROUTES.home}>
                                <img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="JashnKurta home" />
                            </Link>
                        </div>

                        <div
                            id="site-navigation"
                            className={`main-menu${isMobileMenuOpen ? " is-open" : ""}`}
                        >
                            <ul>
                                {NAV_LINKS.map((link) => (
                                    link.label === "Collections" ? (
                                        <li className={`dropdown-menu${isMobileCollectionsOpen ? " is-open" : ""}`} key={link.path}>
                                            <NavLink to={link.path} className={getNavClassName(link)}>
                                                <span>{link.label}</span>
                                                <svg aria-hidden="true" focusable="false" role="presentation" className="icon icon-caret" viewBox="0 0 10 6" width="10" height="6">
                                                    <g transform="rotate(180 5 3)">
                                                        <path fillRule="evenodd" clipRule="evenodd"
                                                            d="M9.354.646a.5.5 0 00-.708 0L5 4.293 1.354.646a.5.5 0 00-.708.708l4 4a.5.5 0 00.708 0l4-4a.5.5 0 000-.708z"
                                                            fill="currentColor"></path>
                                                    </g>
                                                </svg>
                                            </NavLink>

                                            <button
                                                type="button"
                                                className="mobile-collection-toggle"
                                                aria-expanded={isMobileCollectionsOpen}
                                                aria-controls="mobile-collection-menu"
                                                onClick={toggleMobileCollections}
                                            >
                                                <span>{link.label}</span>
                                                <svg aria-hidden="true" focusable="false" role="presentation" className="icon icon-caret" viewBox="0 0 10 6" width="10" height="6">
                                                    <g transform="rotate(180 5 3)">
                                                        <path fillRule="evenodd" clipRule="evenodd"
                                                            d="M9.354.646a.5.5 0 00-.708 0L5 4.293 1.354.646a.5.5 0 00-.708.708l4 4a.5.5 0 00.708 0l4-4a.5.5 0 000-.708z"
                                                            fill="currentColor"></path>
                                                    </g>
                                                </svg>
                                            </button>

                                            <ul className="sub-menu" id="mobile-collection-menu">
                                                {COLLECTION_LINKS.map((item) => (
                                                    <li key={item.path}>
                                                        <NavLink
                                                            to={item.path}
                                                            className={({ isActive }) => (isActive ? "is-active" : undefined)}
                                                        >
                                                            {item.label}
                                                        </NavLink>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                    ) : (
                                        <li key={link.path}>
                                            <NavLink to={link.path} end={link.end} className={getNavClassName(link)}>
                                                <span>{link.label}</span>
                                            </NavLink>
                                        </li>
                                    )
                                ))}
                            </ul>
                        </div>

                        <div className="header-icon" >
                            <div className="icon">
                                <button
                                    type="button"
                                    className="icon-button search-toggle"
                                    aria-label={isSearchOpen ? "Close search" : "Open search"}
                                    aria-expanded={isSearchOpen}
                                    aria-controls="header-search-drawer"
                                    onClick={toggleSearch}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className="svg-search"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M10.364 3a7.364 7.364 0 1 0 0 14.727 7.364 7.364 0 0 0 0-14.727Z"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                        />
                                        <path
                                            d="M15.857 15.858 21 21.001"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </button>

                            </div>

                            <div className="icon">
                                <Link to={ROUTES.contact} aria-label="Login">
                                    <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="svg-user"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M16.125 8.75c-.184 2.478-2.063 4.5-4.125 4.5s-3.944-2.021-4.125-4.5c-.187-2.578 1.64-4.5 4.125-4.5 2.484 0 4.313 1.969 4.125 4.5Z"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />

                                    <path
                                        d="M3.017 20.747C3.783 16.5 7.922 14.25 12 14.25s8.217 2.25 8.984 6.497"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                </svg></Link>
                            </div>

                            <div className="icon">
                                <Link
                                    to={ROUTES.wishlist}
                                    className={`header-action-button${wishlistCount > 0 ? " is-active" : ""}`}
                                    aria-label={`Wishlist items: ${wishlistCount}`}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className="svg-heart"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M16.5429 4C13.4999 4 12 6.99984 12 6.99984C12 6.99984 10.5001 4 7.45712 4C4.98412 4 3.02579 6.06895 3.00048 8.53772C2.94892 13.6623 7.06573 17.3066 11.5782 20.3693C11.7026 20.4539 11.8495 20.4992 12 20.4992C12.1505 20.4992 12.2975 20.4539 12.4219 20.3693C16.9338 17.3066 21.0506 13.6623 20.9995 8.53772C20.9742 6.06895 19.0159 4 16.5429 4Z"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <span className="wishlist-counter">{wishlistCount}</span>
                                </Link>
                            </div>

                            <div className="icon">
                                <Link
                                    to={ROUTES.cart}
                                    className={`header-action-button${cartCount > 0 ? " is-active" : ""}`}
                                    aria-label={`Cart items: ${cartCount}`}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className="svg-cart"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M17.5727 7.45459H6.42926C5.47205 7.45459 4.67878 8.19674 4.61511 9.15183L3.94845 19.1519C3.87848 20.2012 4.71085 21.091 5.76259 21.091H18.2393C19.2912 21.091 20.1235 20.2012 20.0535 19.1519L19.3869 9.15183C19.3232 8.19674 18.5299 7.45459 17.5727 7.45459Z"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                        />

                                        <path
                                            d="M15.638 10.1818V6.54542C15.638 4.53711 14.0099 2.90906 12.0016 2.90906C9.99329 2.90906 8.36523 4.53711 8.36523 6.54542V10.1818"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="square"
                                        />
                                    </svg>
                                    <span className="cart-counter">{cartCount}</span>
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>

                {isMobileMenuOpen && (
                    <button
                        type="button"
                        className="mobile-menu-backdrop"
                        aria-label="Close navigation menu"
                        onClick={closeMobileMenu}
                    ></button>
                )}

                {isSearchOpen && (
                    <button
                        type="button"
                        className="search-backdrop"
                        aria-label="Close search"
                        onClick={closeSearch}
                    ></button>
                )}

                <div
                    id="header-search-drawer"
                    className={`search-drawer ${isSearchOpen ? "is-open" : ""}`}
                    aria-hidden={!isSearchOpen}
                >
                    <div className="container">
                        <div className="search-drawer-inner">
                            <div className="search-drawer-heading">
                                <p>WHAT ARE YOU LOOKING FOR?</p>
                                <button
                                    type="button"
                                    className="search-close"
                                    aria-label="Close search"
                                    onClick={closeSearch}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M4 4L16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                        <path d="M16 4L4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                    </svg>
                                </button>
                            </div>
                            <form className="search-form" role="search" onSubmit={handleSearchSubmit}>
                                <input
                                    ref={searchInputRef}
                                    type="search"
                                    name="q"
                                    placeholder="Search kurtas, colors, styles"
                                    aria-label="Search products"
                                    autoComplete="off"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                />
                                <button type="submit">Search</button>
                            </form>
                            {searchSuggestions.length > 0 ? (
                                <div className="search-suggestions" aria-label="Search suggestions">
                                    {searchSuggestions.map((product) => (
                                        <Link
                                            className="search-suggestion"
                                            to={getProductPath(product)}
                                            key={product.slug || product.href}
                                            onClick={handleSuggestionClick}
                                        >
                                            <img src={product.image} alt="" loading="lazy" />
                                            <span>
                                                <strong>{product.title}</strong>
                                                <small>{formatProductPrice(product.newPrice)}</small>
                                            </span>
                                        </Link>
                                    ))}
                                    <Link
                                        className="search-view-all"
                                        to={`${ROUTES.search}?q=${encodeURIComponent(searchQuery.trim())}`}
                                        onClick={handleSuggestionClick}
                                    >
                                        View all results
                                    </Link>
                                </div>
                            ) : searchQuery.trim() ? (
                                <div className="search-empty">No quick matches. Press Search to see more results.</div>
                            ) : null}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header
