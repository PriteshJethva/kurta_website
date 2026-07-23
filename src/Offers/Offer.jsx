import React from "react";
import offerProducts from "./offerProducts";
import BestSeller from "../BestSeller/BestSeller";

const Offer = () => {
    return <BestSeller products={offerProducts} heading="OFFER" />;
};

export default Offer;