import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Footer from "../Footer";
import Header from "../Header";
import Breadcrumb from "../Breadcrumb";
import Filter from "./Filter";
import BestSellerCard from "./BestSellerCard";
import bestSellerProducts from "./bestSellerProducts";
import { getBestSellersBreadcrumb, getCollectionBreadcrumb } from "../routes";
import { getProductSlug } from "../products/productUtils";

const PRODUCTS_PER_BATCH = 12;

const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "most-relevant", label: "Most relevant" },
    { value: "best-selling", label: "Best selling" },
    { value: "alpha-asc", label: "Alphabetically, A-Z" },
    { value: "alpha-desc", label: "Alphabetically, Z-A" },
    { value: "price-asc", label: "Price, low to high" },
    { value: "price-desc", label: "Price, high to low" },
    { value: "date-asc", label: "Date, old to new" },
    { value: "date-desc", label: "Date, new to old" },
];

const parsePrice = (value) => Number(value.replaceAll(",", ""));

const clamp = (value, min, max) => {
    if (Number.isNaN(value)) {
        return min;
    }

    return Math.min(Math.max(value, min), max);
};

const BestSeller = ({
    products = bestSellerProducts,
    heading = "BEST SELLERS",
    breadcrumbItems: customBreadcrumbItems,
    emptyTitle,
    emptyText,
} = {}) => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("q")?.trim().toLowerCase() || "";

    const prices = products.map((product) => parsePrice(product.newPrice));
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    const [availability, setAvailability] = useState({
        inStock: false,
        soldOut: false,
    });
    const [priceRange, setPriceRange] = useState({
        min: minPrice,
        max: maxPrice,
    });
    const [sortBy, setSortBy] = useState("featured");
    const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_BATCH);

    const isPriceFiltered = priceRange.min !== minPrice || priceRange.max !== maxPrice;
    const activeFilterCount = Number(availability.inStock) + Number(availability.soldOut) + Number(isPriceFiltered);

    let filteredProducts = products.filter((product) => {
        const currentPrice = parsePrice(product.newPrice);
        const matchesPrice = currentPrice >= priceRange.min && currentPrice <= priceRange.max;
        const searchableText = [
            product.title,
            getProductSlug(product),
            product.description?.colour,
            product.description?.fabric,
            product.description?.work,
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
        const matchesSearch = !searchQuery || searchableText.includes(searchQuery);

        if (!matchesPrice || !matchesSearch) {
            return false;
        }

        if (!availability.inStock && !availability.soldOut) {
            return true;
        }

        if (availability.inStock && product.available) {
            return true;
        }

        if (availability.soldOut && !product.available) {
            return true;
        }

        return false;
    });

    if (sortBy === "most-relevant") {
        filteredProducts = [...filteredProducts].sort((left, right) => {
            const leftScore = Number(left.rating) * Number(left.reviews);
            const rightScore = Number(right.rating) * Number(right.reviews);

            return rightScore - leftScore;
        });
    } else if (sortBy === "best-selling") {
        filteredProducts = [...filteredProducts].sort((left, right) => Number(right.reviews) - Number(left.reviews));
    } else if (sortBy === "alpha-asc") {
        filteredProducts = [...filteredProducts].sort((left, right) => left.title.localeCompare(right.title));
    } else if (sortBy === "alpha-desc") {
        filteredProducts = [...filteredProducts].sort((left, right) => right.title.localeCompare(left.title));
    } else if (sortBy === "price-asc") {
        filteredProducts = [...filteredProducts].sort((left, right) => parsePrice(left.newPrice) - parsePrice(right.newPrice));
    } else if (sortBy === "price-desc") {
        filteredProducts = [...filteredProducts].sort((left, right) => parsePrice(right.newPrice) - parsePrice(left.newPrice));
    } else if (sortBy === "date-asc") {
        filteredProducts = [...filteredProducts].reverse();
    } else if (sortBy === "date-desc") {
        filteredProducts = [...filteredProducts];
    }

    useEffect(() => {
        setVisibleCount(PRODUCTS_PER_BATCH);
    }, [availability, priceRange, sortBy, searchQuery]);

    const visibleProducts = filteredProducts.slice(0, visibleCount);

    const handleAvailabilityChange = (key) => {
        setAvailability((currentAvailability) => ({
            ...currentAvailability,
            [key]: !currentAvailability[key],
        }));
    };

    const handleMinPriceChange = (value) => {
        const numericValue = clamp(Number(value), minPrice, priceRange.max);

        setPriceRange((currentRange) => ({
            ...currentRange,
            min: numericValue,
        }));
    };

    const handleMaxPriceChange = (value) => {
        const numericValue = clamp(Number(value), priceRange.min, maxPrice);

        setPriceRange((currentRange) => ({
            ...currentRange,
            max: numericValue,
        }));
    };

    const handleReset = () => {
        setAvailability({
            inStock: false,
            soldOut: false,
        });
        setPriceRange({
            min: minPrice,
            max: maxPrice,
        });
    };

    const breadcrumbItems = customBreadcrumbItems || (heading === "BEST SELLERS"
        ? getBestSellersBreadcrumb()
        : getCollectionBreadcrumb(heading));

    return (
        <>
            <Header />
            <main className="best-seller-page">
                <div className="best-seller-page__heading">
                    <div className="container">
                        <Breadcrumb items={breadcrumbItems} />
                        <h1>{heading}</h1>
                    {searchQuery ? <p>Showing results for &ldquo;{searchParams.get("q")}&rdquo;</p> : null}
                    </div>
                </div>
                    <div className="container">
                        <div className="best-seller-page__layout">
                            <div className="best-seller-toolbar">
                                <Filter
                                    availability={availability}
                                    bounds={{ min: minPrice, max: maxPrice }}
                                    priceRange={priceRange}
                                    activeFilterCount={activeFilterCount}
                                    onAvailabilityChange={handleAvailabilityChange}
                                    onMinPriceChange={handleMinPriceChange}
                                    onMaxPriceChange={handleMaxPriceChange}
                                    onReset={handleReset}
                                />

                                <div className="best-seller-toolbar__right">
                                    <label className="best-seller-toolbar__sort">
                                        <span>Sort by:</span>
                                        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                                            {sortOptions.map((option) => (
                                                <option key={option.value} value={option.value}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <span className="best-seller-toolbar__count">
                                        {filteredProducts.length} Products
                                    </span>
                                </div>
                            </div>

                            <div className="best-seller-page__results">
                                {visibleProducts.length > 0 ? (
                                    <>
                                        <div className="best-seller-grid">
                                            {visibleProducts.map((product) => (
                                                <BestSellerCard key={product.href} {...product} />
                                            ))}
                                        </div>

                                        <div className="best-seller-page__footer">
                                            <p>
                                                You've viewed {visibleProducts.length} of {filteredProducts.length} products
                                            </p>

                                            {visibleCount < filteredProducts.length ? (
                                                <button
                                                    type="button"
                                                    className="best-seller-page__load-more"
                                                    onClick={() => setVisibleCount((currentCount) => currentCount + PRODUCTS_PER_BATCH)}
                                                >
                                                    Load More
                                                </button>
                                            ) : null}
                                        </div>
                                    </>
                                ) : (
                                    <div className="best-seller-page__empty">
                                        <h2>{searchQuery ? emptyTitle || "No products match your search" : "No products match those filters"}</h2>
                                        <p>{searchQuery ? emptyText || "Try a different keyword or browse the full collection." : "Try widening the price range or resetting the availability filter."}</p>
                                        <button type="button" onClick={handleReset}>
                                            Reset filters
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                
            </main>
            <Footer />
        </>
    );
};

export default BestSeller;
