import bestSellerProducts from "../BestSeller/bestSellerProducts";
import kurtaPajamaDupattaProducts from "../Collection/kurtaPajamaDupattaProducts";
import kurtaPajamaSetProducts from "../Collection/kurtaPajamaSetProducts";
import kurtaSetProduct from "../Collection/kurtaSetProduct";
import emrordaryKurta from "../Collection/emrordaryKurta";
import neckWorkKurtaProducts from "../Collection/neckWorkKurtaProducts";
import newArrivalProducts from "../Collection/newArrivalProducts";
import offerProducts from "../Offers/offerProducts";
import { getProductSlug, normalizeProductSlug } from "./productUtils";

const sourceLists = [
    bestSellerProducts,
    kurtaPajamaDupattaProducts,
    kurtaPajamaSetProducts,
    kurtaSetProduct,
    emrordaryKurta,
    neckWorkKurtaProducts,
    newArrivalProducts,
    offerProducts,
];

const productMap = new Map();

sourceLists.flat().forEach((product) => {
    const slug = getProductSlug(product);

    if (slug && !productMap.has(slug)) {
        productMap.set(slug, { ...product, slug });
    }
});

export const allProducts = Array.from(productMap.values());

export const getProductBySlug = (slug) => productMap.get(normalizeProductSlug(slug)) || null;

export default allProducts;
