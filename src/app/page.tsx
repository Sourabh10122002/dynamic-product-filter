"use client";

import { useMemo, useState } from "react";
import type { Product } from "./types";
import { initialProducts } from "./data";
import HeaderBar from "./components/HeaderBar";
import FiltersBar from "./components/FiltersBar";
import ProductGrid from "./components/ProductGrid";
import CartPanel from "./components/CartPanel";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [cart, setCart] = useState<Record<number, { product: Product; quantity: number }>>({});
  const [showCart, setShowCart] = useState<boolean>(false);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(initialProducts.map((p) => p.category)))],
    []
  );

  const filteredProducts = useMemo(
    () =>
      selectedCategory === "All"
        ? initialProducts
        : initialProducts.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const next = { ...prev };
      const item = next[product.id];
      next[product.id] = { product, quantity: (item?.quantity ?? 0) + 1 };
      return next;
    });
  };

  const removeItem = (id: number) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const decrementItem = (id: number) => {
    setCart((prev) => {
      const next = { ...prev };
      const item = next[id];
      if (!item) return next;
      const qty = item.quantity - 1;
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = { product: item.product, quantity: qty };
      }
      return next;
    });
  };

  const clearCart = () => setCart({});

  const total = useMemo(
    () =>
      Object.values(cart).reduce(
        (sum, { product, quantity }) => sum + product.price * quantity,
        0
      ),
    [cart]
  );

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, { quantity }) => sum + quantity, 0),
    [cart]
  );

  const currency = (v: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);

  const imageFor = (p: Product, opts?: { w?: number; h?: number }) => {
    const w = opts?.w ?? 300;
    const h = opts?.h ?? 220;
    return `https://picsum.photos/seed/${encodeURIComponent(p.name + "-" + p.id)}/${w}/${h}`;
  };

  const cartQtyMap = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(cart).map(([id, item]) => [Number(id), item.quantity])
      ) as Record<number, number>,
    [cart]
  );

  const cartItemsArray = useMemo(() => Object.values(cart), [cart]);

  return (
    <div className="min-h-screen bg-slate-100 py-8">
      <div className="mx-auto max-w-6xl px-4">
        <HeaderBar
          showCart={showCart}
          cartCount={cartCount}
          onToggle={() => setShowCart((s) => !s)}
        />

        <div className={`grid gap-6 ${showCart ? "md:grid-cols-[1fr_360px]" : "md:grid-cols-1"}`}>
          <section className="rounded-2xl bg-white p-4 shadow">
            <h2 className="mb-3 text-lg text-slate-500 font-semibold">Product List</h2>
            <FiltersBar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <ProductGrid
              products={filteredProducts}
              cart={cartQtyMap}
              currency={currency}
              imageFor={imageFor}
              onAdd={addToCart}
              onDecrement={decrementItem}
            />
            {filteredProducts.length === 0 && (
              <p className="text-sm text-slate-500">No products in this category.</p>
            )}
          </section>

          {showCart && (
            <CartPanel
              items={cartItemsArray}
              total={total}
              currency={currency}
              onClear={clearCart}
              onRemove={removeItem}
              onAdd={addToCart}
              onDecrement={decrementItem}
            />
          )}
        </div>
      </div>
    </div>
  );
}