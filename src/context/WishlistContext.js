// src/context/WishlistContext.js
// State management untuk fitur Keranjang/Wishlist (poin #6 Navigasi).

import React, { createContext, useContext, useMemo, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);

  const isInWishlist = (id) => items.some((item) => item.id === id);

  const toggleWishlist = (product) => {
    setItems((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    );
  };

  const removeFromWishlist = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const value = useMemo(
    () => ({ items, isInWishlist, toggleWishlist, removeFromWishlist }),
    [items]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist harus dipakai di dalam <WishlistProvider>");
  }
  return ctx;
}
