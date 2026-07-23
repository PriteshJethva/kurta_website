import React from "react";
import { Link } from "react-router";

const Breadcrumb = ({ items, className = "site-breadcrumb" }) => (
    <nav className={className} aria-label="Breadcrumb">
        {items.map((item, index) => (
            <React.Fragment key={`${item.label}-${index}`}>
                {index > 0 ? <span className="site-breadcrumb-separator">/</span> : null}
                {item.to ? (
                    <Link to={item.to}>{item.label}</Link>
                ) : (
                    <span aria-current="page">{item.label}</span>
                )}
            </React.Fragment>
        ))}
    </nav>
);

export default Breadcrumb;
