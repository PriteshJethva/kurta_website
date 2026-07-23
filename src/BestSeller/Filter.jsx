import React, { useEffect, useRef, useState } from "react";

const Filter = ({
    availability,
    bounds,
    priceRange,
    activeFilterCount,
    onAvailabilityChange,
    onMinPriceChange,
    onMaxPriceChange,
    onReset,
}) => {
    const [openDropdown, setOpenDropdown] = useState(null);
    const wrapperRef = useRef(null);

    const availabilityCount = Number(availability.inStock) + Number(availability.soldOut);
    const isPriceFiltered = priceRange.min !== bounds.min || priceRange.max !== bounds.max;

    const priceSpan = bounds.max - bounds.min || 1;
    const minPercent = ((priceRange.min - bounds.min) / priceSpan) * 100;
    const maxPercent = ((priceRange.max - bounds.min) / priceSpan) * 100;

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setOpenDropdown(null);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setOpenDropdown(null);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const toggleDropdown = (name) => {
        setOpenDropdown((current) => (current === name ? null : name));
    };

    const handleResetAvailability = () => {
        if (availability.inStock) {
            onAvailabilityChange("inStock");
        }

        if (availability.soldOut) {
            onAvailabilityChange("soldOut");
        }
    };

    const handleResetPrice = () => {
        onMinPriceChange(bounds.min);
        onMaxPriceChange(bounds.max);
    };

    return (
        <div className="best-seller-toolbar__filters" ref={wrapperRef}>
            <span className="best-seller-toolbar__label">Filter:</span>

            <div className="best-seller-dropdown">
                <button
                    type="button"
                    className={`best-seller-dropdown__trigger${availabilityCount > 0 ? " is-active" : ""}`}
                    onClick={() => toggleDropdown("availability")}
                    aria-expanded={openDropdown === "availability"}
                >
                    <span>Availability</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </button>

                {openDropdown === "availability" ? (
                    <div className="best-seller-dropdown__panel">
                        <div className="best-seller-dropdown__panel-header">
                            <span>{availabilityCount} selected</span>
                            <button type="button" onClick={handleResetAvailability}>
                                Reset
                            </button>
                        </div>

                        <label className="best-seller-dropdown__option">
                            <input
                                type="checkbox"
                                checked={availability.inStock}
                                onChange={() => onAvailabilityChange("inStock")}
                            />
                            <span>In stock</span>
                        </label>

                        <label className="best-seller-dropdown__option">
                            <input
                                type="checkbox"
                                checked={availability.soldOut}
                                onChange={() => onAvailabilityChange("soldOut")}
                            />
                            <span>Sold out</span>
                        </label>
                    </div>
                ) : null}
            </div>

            <div className="best-seller-dropdown">
                <button
                    type="button"
                    className={`best-seller-dropdown__trigger${isPriceFiltered ? " is-active" : ""}`}
                    onClick={() => toggleDropdown("price")}
                    aria-expanded={openDropdown === "price"}
                >
                    <span>Price</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </button>

                {openDropdown === "price" ? (
                    <div className="best-seller-dropdown__panel best-seller-dropdown__panel--price">
                        <div className="best-seller-dropdown__panel-header">
                            <span>The highest price is Rs. {bounds.max.toLocaleString("en-IN")}</span>
                            <button type="button" onClick={handleResetPrice}>
                                Reset
                            </button>
                        </div>

                        <div className="best-seller-dropdown__range-track">
                            <div
                                className="best-seller-dropdown__range-fill"
                                style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
                            />
                            <input
                                type="range"
                                className="best-seller-dropdown__range-input"
                                style={{ zIndex: minPercent > 50 ? 5 : 3 }}
                                min={bounds.min}
                                max={bounds.max}
                                value={priceRange.min}
                                onChange={(event) => onMinPriceChange(event.target.value)}
                                aria-label="Minimum price"
                            />
                            <input
                                type="range"
                                className="best-seller-dropdown__range-input"
                                style={{ zIndex: minPercent > 50 ? 3 : 5 }}
                                min={bounds.min}
                                max={bounds.max}
                                value={priceRange.max}
                                onChange={(event) => onMaxPriceChange(event.target.value)}
                                aria-label="Maximum price"
                            />
                        </div>

                        <div className="best-seller-dropdown__price-fields">
                            <div className="best-seller-dropdown__price-field">
                                <span>₹</span>
                                <input
                                    type="number"
                                    min={bounds.min}
                                    max={priceRange.max}
                                    value={priceRange.min}
                                    onChange={(event) => onMinPriceChange(event.target.value)}
                                />
                            </div>

                            <div className="best-seller-dropdown__price-field">
                                <span>₹</span>
                                <input
                                    type="number"
                                    min={priceRange.min}
                                    max={bounds.max}
                                    value={priceRange.max}
                                    onChange={(event) => onMaxPriceChange(event.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>

            {activeFilterCount > 0 ? (
                <button type="button" className="best-seller-toolbar__clear" onClick={onReset}>
                    Clear all
                </button>
            ) : null}
        </div>
    );
};

export default Filter;