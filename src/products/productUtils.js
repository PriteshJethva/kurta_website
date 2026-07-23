import { ROUTES } from "../routes";

export const normalizeProductSlug = (slug = "") => {
    try {
        return decodeURIComponent(slug);
    } catch (error) {
        return slug;
    }
};

export const getProductSlug = (product) => {
    if (product?.slug) {
        return normalizeProductSlug(product.slug);
    }

    if (product?.href) {
        const match = product.href.match(/\/products\/([^/?#]+)/);

        if (match) {
            return normalizeProductSlug(match[1]);
        }
    }

    if (product?.title) {
        return product.title.toLowerCase().trim().replace(/\s+/g, "-");
    }

    return "";
};

export const getProductPath = (product) => {
    const slug = getProductSlug(product);

    return slug ? ROUTES.product(encodeURIComponent(slug)) : ROUTES.bestSellers;
};

export const formatProductPrice = (value) => {
    const amount = Number(String(value).replaceAll(",", ""));

    return `Rs. ${amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
};

export const getProductImages = (product) => {
    const images = [product.image, product.hoverImage, ...(product.images || [])].filter(Boolean);

    return [...new Set(images)];
};

export const getDefaultSizes = () => ["S/38", "M/40", "L/42", "XL/44"];

export const getProductDescription = (product) => {
    if (product.description) {
        return product.description;
    }

    const title = product.title.toLowerCase();
    let colour = "Multi";

    if (title.includes("black")) {
        colour = "Black";
    } else if (title.includes("ivory") || title.includes("cream") || title.includes("off white")) {
        colour = "Ivory / Off White";
    } else if (title.includes("red")) {
        colour = "Red";
    } else if (title.includes("olive") || title.includes("green")) {
        colour = "Olive Green";
    } else if (title.includes("blue")) {
        colour = "Blue";
    }

    const hasDupatta = title.includes("dupatta") || title.includes("dupata");
    const hasEmbroidery = title.includes("embroid") || title.includes("embroidery");

    return {
        colour,
        sleeveLength: "Full sleeve",
        neck: "Mandarin collar",
        fabric: title.includes("velvet") || title.includes("velvat") ? "Velvet" : "Cotton silk",
        work: hasEmbroidery ? "Heavy embroidery" : "Premium finish",
        itemIncluded: hasDupatta ? "Kurta, pajama & dupatta" : "Kurta & pajama",
        washCare: hasEmbroidery ? "Dry clean only" : "Gentle machine wash or dry clean",
    };
};
