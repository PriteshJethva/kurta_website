import { Navigate, Route, Routes, useParams } from "react-router";
import BestSellerPage from "./BestSeller/BestSeller";
import CollectionHome from "./Collection/CollectionHome";
import Contact from "./Contact/Contact";
import Home from "./Hero/Home";
import PrivacyPolicy from "./Term&Conditions/PrivacyPolicy";
import Offer from "./Offers/Offer";
import TermAndCondition from "./Term&Conditions/TermAndCondition";
import ShippingPolicy from "./Term&Conditions/ShippingPolicy";
import RefundPolicy from "./Term&Conditions/RefundPolicy";
import AboutUs from "./Term&Conditions/AboutUs";
import KurtaSet from "./Collection/KurtaSet";
import EmrordaryKurtaSet from "./Collection/EmrordaryKurtaSet";
import KurtaPajamaSet from "./Collection/KurtaPajamaSet";
import NeckWorkKurta from "./Collection/NeckWorkKurta";
import KurtaPajamaDupatta from "./Collection/KurtaPajamaDupatta";
import NewArrival from "./Collection/NewArrival";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Wishlist from "./Wishlist";
import ProductDetail from "./Product/ProductDetail";
import NotFound from "./NotFound";
import SearchResults from "./SearchResults";
import { getProductRouteFromSlug, REDIRECT_ROUTES, ROUTES } from "./routes";

const LegacyProductRedirect = () => {
    const { slug } = useParams();

    return <Navigate to={getProductRouteFromSlug(slug)} replace />;
};

const AppRoutes = () => (
    <Routes>
        {REDIRECT_ROUTES.map(({ from, to }) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}

        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.bestSellers} element={<BestSellerPage />} />
        <Route path={ROUTES.collection} element={<CollectionHome />} />
        <Route path={ROUTES.offers} element={<Offer />} />
        <Route path={ROUTES.search} element={<SearchResults />} />
        <Route path={ROUTES.contact} element={<Contact />} />
        <Route path={ROUTES.privacyPolicy} element={<PrivacyPolicy />} />
        <Route path={ROUTES.terms} element={<TermAndCondition />} />
        <Route path={ROUTES.shippingPolicy} element={<ShippingPolicy />} />
        <Route path={ROUTES.refundPolicy} element={<RefundPolicy />} />
        <Route path={ROUTES.aboutUs} element={<AboutUs />} />
        <Route path={ROUTES.collections.kurtaSet} element={<KurtaSet />} />
        <Route path={ROUTES.collections.embrodaryKurtaSet} element={<EmrordaryKurtaSet />} />
        <Route path={ROUTES.collections.kurtaPajamaSet} element={<KurtaPajamaSet />} />
        <Route path={ROUTES.collections.neckWorkKurta} element={<NeckWorkKurta />} />
        <Route path={ROUTES.collections.kurtaPajamaDupatta} element={<KurtaPajamaDupatta />} />
        <Route path={ROUTES.collections.newArrival} element={<NewArrival />} />
        <Route path={ROUTES.cart} element={<Cart />} />
        <Route path={ROUTES.checkout} element={<Checkout />} />
        <Route path={ROUTES.wishlist} element={<Wishlist />} />
        <Route path={ROUTES.collectionProductDetail} element={<LegacyProductRedirect />} />
        <Route path={ROUTES.productDetail} element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} />
    </Routes>
);

export default AppRoutes;
