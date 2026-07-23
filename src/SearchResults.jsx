import React from "react";
import BestSeller from "./BestSeller/BestSeller";
import allProducts from "./products/allProducts";
import { getSearchBreadcrumb } from "./routes";

const SearchResults = () => (
    <BestSeller
        products={allProducts}
        heading="SEARCH RESULTS"
        breadcrumbItems={getSearchBreadcrumb()}
        emptyTitle="No products match your search"
        emptyText="Try another keyword, product color, or style."
    />
);

export default SearchResults;
