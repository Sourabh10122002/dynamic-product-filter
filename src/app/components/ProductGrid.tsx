"use client";
import type { Product } from "../types";
import ProductCard from "./ProductCard";

type Props = {
  products: Product[];
  cart: Record<number, number>;
  currency: (amount: number) => string;
  imageFor: (product: Product, opts?: { w?: number; h?: number }) => string;
  onAdd: (product: Product) => void;
  onDecrement: (id: number) => void;
};

export default function ProductGrid({ products, cart, currency, imageFor, onAdd, onDecrement }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          quantity={cart[p.id] ?? 0}
          currency={currency}
          imageUrl={imageFor(p, { w: 600, h: 400 })}
          onAdd={onAdd}
          onDecrement={onDecrement}
        />
      ))}
    </div>
  );
}