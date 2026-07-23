import React, { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

const WISHLIST_STORAGE_KEY = "jashnkurta-wishlist";
const CART_STORAGE_KEY = "jashnkurta-cart";

const readStorage = (key) => {
    if (typeof window === "undefined") {
        return {};
    }

    try {
        const value = window.localStorage.getItem(key);

        return value ? JSON.parse(value) : {};
    } catch (error) {
        return {};
    }
};

const createProductId = (product) => {
    const titleKey = product.title
        ? product.title.toLowerCase().trim().replace(/\s+/g, "-")
        : "";

    if (titleKey) {
        return titleKey;
    }

    if (product.href) {
        return product.href.toLowerCase();
    }

    return `${product.image || "product"}-${product.newPrice || "0"}`;
};

const createStoredProduct = (product) => ({
    id: createProductId(product),
    title: product.title,
    href: product.href,
    image: product.image,
    hoverImage: product.hoverImage,
    oldPrice: product.oldPrice,
    newPrice: product.newPrice,
    rating: product.rating,
    reviews: product.reviews,
    available: product.available !== false,
});

export const ShopProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState(() => readStorage(WISHLIST_STORAGE_KEY));
    const [cartItems, setCartItems] = useState(() => readStorage(CART_STORAGE_KEY));

    useEffect(() => {
        window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    useEffect(() => {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    const addToWishlist = (product) => {
        const nextProduct = createStoredProduct(product);

        setWishlistItems((currentItems) => {
            if (currentItems[nextProduct.id]) {
                return currentItems;
            }

            return {
                ...currentItems,
                [nextProduct.id]: nextProduct,
            };
        });
    };

    const removeFromWishlist = (productId) => {
        setWishlistItems((currentItems) => {
            const nextItems = { ...currentItems };

            delete nextItems[productId];

            return nextItems;
        });
    };

    const addToCart = (product) => {
        const nextProduct = createStoredProduct(product);

        if (!nextProduct.available) {
            return;
        }

        setCartItems((currentItems) => {
            const currentQuantity = currentItems[nextProduct.id]?.quantity || 0;

            return {
                ...currentItems,
                [nextProduct.id]: {
                    ...nextProduct,
                    quantity: currentQuantity + 1,
                },
            };
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((currentItems) => {
            const nextItems = { ...currentItems };

            delete nextItems[productId];

            return nextItems;
        });
    };

    const updateCartQuantity = (productId, quantity) => {
        const nextQuantity = Number(quantity);

        setCartItems((currentItems) => {
            if (!currentItems[productId]) {
                return currentItems;
            }

            if (nextQuantity <= 0) {
                const nextItems = { ...currentItems };

                delete nextItems[productId];

                return nextItems;
            }

            return {
                ...currentItems,
                [productId]: {
                    ...currentItems[productId],
                    quantity: nextQuantity,
                },
            };
        });
    };

    const clearCart = () => {
        setCartItems({});
    };

    const isInWishlist = (product) => {
        const productId = createProductId(product);

        return Boolean(wishlistItems[productId]);
    };

    const getCartQuantity = (product) => {
        const productId = createProductId(product);

        return cartItems[productId]?.quantity || 0;
    };

    const wishlistCount = Object.keys(wishlistItems).length;
    const cartCount = Object.values(cartItems).reduce((total, item) => total + item.quantity, 0);
    const cartTotal = Object.values(cartItems).reduce((total, item) => {
        const itemPrice = Number(String(item.newPrice).replaceAll(",", ""));

        return total + itemPrice * item.quantity;
    }, 0);

    return (
        <ShopContext.Provider
            value={{
                addToCart,
                addToWishlist,
                cartCount,
                cartItems: Object.values(cartItems),
                cartTotal,
                clearCart,
                getCartQuantity,
                isInWishlist,
                removeFromCart,
                removeFromWishlist,
                updateCartQuantity,
                wishlistCount,
                wishlistItems: Object.values(wishlistItems),
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};

export const useShop = () => {
    const context = useContext(ShopContext);

    if (!context) {
        throw new Error("useShop must be used inside ShopProvider");
    }

    return context;
};
