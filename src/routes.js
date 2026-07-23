export const ROUTES = {
    home: "/",
    bestSellers: "/best-sellers",
    collection: "/collection",
    offers: "/offers",
    search: "/search",
    contact: "/contact",
    cart: "/cart",
    checkout: "/checkout",
    wishlist: "/wishlist",
    privacyPolicy: "/privacy-policy",
    terms: "/terms-and-conditions",
    shippingPolicy: "/shipping-policy",
    refundPolicy: "/refund-policy",
    aboutUs: "/about-us",
    collections: {
        kurtaSet: "/collections/kurta-set",
        embrodaryKurtaSet: "/collections/embrodary-kurta-set",
        kurtaPajamaSet: "/collections/kurta-pajama-set",
        neckWorkKurta: "/collections/neck-work-kurta",
        kurtaPajamaDupatta: "/collections/kurta-pajama-dupatta",
        newArrival: "/collections/new-arrival",
    },
    product: (slug) => `/products/${slug}`,
    productDetail: "/products/:slug",
    collectionProductDetail: "/collections/:collectionSlug/products/:slug",
};

export const COLLECTION_LINKS = [
    { label: "Kurta", path: ROUTES.collections.kurtaSet },
    { label: "Embrodary Kurta", path: ROUTES.collections.embrodaryKurtaSet },
    { label: "Digital Kurta", path: ROUTES.collections.kurtaPajamaSet },
    { label: "Printed Kurta", path: ROUTES.collections.kurtaPajamaDupatta },
    { label: "Neck Work Kurta", path: ROUTES.collections.neckWorkKurta },
    { label: "New Arrivals", path: ROUTES.collections.newArrival },
];

export const FOOTER_SHOP_LINKS = [
    { label: "Best Sellers", path: ROUTES.bestSellers },
    { label: "Collections", path: ROUTES.collection },
    { label: "New Arrivals", path: ROUTES.collections.newArrival },
    { label: "Offers", path: ROUTES.offers },
];

export const NAV_LINKS = [
    { label: "Home", path: ROUTES.home, end: true },
    { label: "Best Sellers", path: ROUTES.bestSellers },
    {
        label: "Collections",
        path: ROUTES.collection,
        match: (pathname) => pathname === ROUTES.collection || pathname.startsWith("/collections/"),
    },
    { label: "Offers", path: ROUTES.offers },
    { label: "Contact", path: ROUTES.contact },
];

export const REDIRECT_ROUTES = [
    { from: "/collections", to: ROUTES.collection },
    { from: "/term&conditions", to: ROUTES.terms },
    { from: "/terms", to: ROUTES.terms },
    { from: "/terms-conditions", to: ROUTES.terms },
    { from: "/term-and-conditions", to: ROUTES.terms },
    { from: "/collections/kurta", to: ROUTES.collections.kurtaSet },
    { from: "/collections/digital-kurta", to: ROUTES.collections.embrodaryKurtaSet },
    { from: "/collections/embrodary-kurta", to: ROUTES.collections.kurtaPajamaSet },
    { from: "/collections/printed-kurta", to: ROUTES.collections.kurtaPajamaDupatta },
    { from: "/collections/offer", to: ROUTES.offers },
    { from: "/collections/best-sellers", to: ROUTES.bestSellers },
];

export const getProductRouteFromSlug = (slug = "") => ROUTES.product(encodeURIComponent(decodeURIComponent(slug)));

export const isCollectionRoute = (pathname) =>
    pathname === ROUTES.collection || pathname.startsWith("/collections/");

export const getCollectionBreadcrumb = (heading) => [
    { label: "Home", to: ROUTES.home },
    { label: "Collections", to: ROUTES.collection },
    { label: heading },
];

export const getBestSellersBreadcrumb = () => [
    { label: "Home", to: ROUTES.home },
    { label: "Best Sellers" },
];

export const getProductBreadcrumb = (title) => [
    { label: "Home", to: ROUTES.home },
    { label: "Best Sellers", to: ROUTES.bestSellers },
    { label: title },
];

export const getSearchBreadcrumb = () => [
    { label: "Home", to: ROUTES.home },
    { label: "Search" },
];
