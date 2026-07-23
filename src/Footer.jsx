import React, { useState } from "react";
import { Link } from "react-router";
import { FOOTER_SHOP_LINKS, ROUTES } from "./routes";

const FooterToggle = ({ id, title, openSection, onToggle, children }) => {
    const isOpen = openSection === id;

    return (
        <div className={`footer-col footer-toggle-col${isOpen ? " is-open" : ""}`}>
            <button
                type="button"
                className="footer-toggle"
                aria-expanded={isOpen}
                aria-controls={`footer-panel-${id}`}
                onClick={() => onToggle(isOpen ? "" : id)}
            >
                <span>{title}</span>
                <span className="footer-toggle-icon" aria-hidden="true">+</span>
            </button>
            <div className="footer-toggle-panel" id={`footer-panel-${id}`}>
                {children}
            </div>
        </div>
    );
};

const Footer = () => {
    const [openSection, setOpenSection] = useState("");

    return (
        <div className="footer-main">
            <div className="footer-container">
                <div className="footer-inner">
                    <div className="footer-col footer-brand-col">
                        <div className="footer-image">
                            <Link to={ROUTES.home}>
                                <img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="JashnKurta" />
                            </Link>
                        </div>
                        <div className="web-info">
                            Kurtas for corporate events, weddings, hospitality, and festive celebrations - where style meets tradition.
                        </div>
                    </div>

                    <FooterToggle id="shop" title="Shop" openSection={openSection} onToggle={setOpenSection}>
                        <ul>
                            {FOOTER_SHOP_LINKS.map((item) => (
                                <li key={item.path}><Link to={item.path}>{item.label}</Link></li>
                            ))}
                        </ul>
                    </FooterToggle>

                    <FooterToggle id="information" title="Information" openSection={openSection} onToggle={setOpenSection}>
                        <ul>
                            <li><Link to={ROUTES.contact}>My Account</Link></li>
                            <li><Link to={ROUTES.contact}>Order History</Link></li>
                            <li><Link to={ROUTES.wishlist}>Wishlists</Link></li>
                        </ul>
                    </FooterToggle>

                    <FooterToggle id="services" title="Customer Services" openSection={openSection} onToggle={setOpenSection}>
                        <ul>
                            <li><Link to={ROUTES.privacyPolicy}>Privacy Policy</Link></li>
                            <li><Link to={ROUTES.terms}>Term & Conditions</Link></li>
                            <li><Link to={ROUTES.shippingPolicy}>Shipping Policy</Link></li>
                            <li><Link to={ROUTES.refundPolicy}>Refund Policy</Link></li>
                            <li><Link to={ROUTES.aboutUs}>About Us</Link></li>
                        </ul>
                    </FooterToggle>

                    <FooterToggle id="contact" title="Contact Us" openSection={openSection} onToggle={setOpenSection}>
                        <ul>
                            <li>JashnKurta</li>
                            <li>
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M18.2139 4.48242C19.019 4.48242 19.792 4.80179 20.3613 5.37109C20.9306 5.9404 21.25 6.71343 21.25 7.51855V16.6611C21.25 17.4661 20.9305 18.2384 20.3613 18.8076C19.792 19.3769 19.019 19.6963 18.2139 19.6963H6.78613C5.98101 19.6963 5.20798 19.3769 4.63867 18.8076C4.06953 18.2384 3.75004 17.4661 3.75 16.6611V7.51855C3.75 6.71343 4.06936 5.9404 4.63867 5.37109C5.20798 4.80179 5.98101 4.48242 6.78613 4.48242H18.2139Z"
                                        stroke="#ffffff"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M6.78613 8.66113L12.5004 12.0897L18.2147 8.66113"
                                        stroke="#ffffff"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <a href="mailto:jashnkurta@gmail.com">jashnkurta@gmail.com</a>
                            </li>
                            <li>
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M13.06 21.4098C12.8966 21.5265 12.7008 21.5892 12.5 21.5892C12.2992 21.5892 12.1034 21.5265 11.94 21.4098C7.111 17.9678 1.986 10.8878 7.167 5.77185C8.58886 4.37196 10.5047 3.58811 12.5 3.58985C14.5 3.58985 16.419 4.37485 17.833 5.77085C23.014 10.8868 17.889 17.9658 13.06 21.4098Z"
                                        stroke="#ffffff"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M12.5 12.5898C13.0304 12.5898 13.5391 12.3791 13.9142 12.0041C14.2893 11.629 14.5 11.1203 14.5 10.5898C14.5 10.0594 14.2893 9.5507 13.9142 9.17563C13.5391 8.80056 13.0304 8.58984 12.5 8.58984C11.9696 8.58984 11.4609 8.80056 11.0858 9.17563C10.7107 9.5507 10.5 10.0594 10.5 10.5898C10.5 11.1203 10.7107 11.629 11.0858 12.0041C11.4609 12.3791 11.9696 12.5898 12.5 12.5898Z"
                                        stroke="#ffffff"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                Surat, Gujarat
                            </li>
                        </ul>
                    </FooterToggle>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-container">
                    <div className="footer-inner-2">
                        <div className="footer-copy-right-image">
                            <img src={`${process.env.PUBLIC_URL}/images/footer_image.png`} alt="" />
                        </div>
                        <div className="footer-copy-right-text">
                            <div className="copy-right-text">
                                © 2026,
                                <Link to={ROUTES.home}> JashnKurta. </Link>
                                All rights reserved.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
