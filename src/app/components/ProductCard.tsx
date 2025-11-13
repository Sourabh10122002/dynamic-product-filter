"use client";
import Image from "next/image";
import type { Product } from "../types";

type Props = {
  product: Product;
  quantity: number;
  currency: (amount: number) => string;
  imageUrl: string;
  onAdd: (product: Product) => void;
  onDecrement: (id: number) => void;
};

export default function ProductCard({ product, quantity, currency, imageUrl, onAdd, onDecrement }: Props) {
  return (
    <div className="rounded-lg border border-gray-200 shadow-sm overflow-hidden bg-white">
      <div className="relative w-full h-40">
        <Image src={imageUrl} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg text-slate-800 font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="mt-2 text-base text-slate-500 font-medium">{currency(product.price)}</p>
        <div className="mt-3">
          {quantity > 0 ? (
            <div className="inline-flex items-center gap-2">
              <button
                onClick={() => onDecrement(product.id)}
                className="rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
              >
                −
              </button>
              <span className="text-sm text-gray-700">In Cart (x{quantity})</span>
              <button
                onClick={() => onAdd(product)}
                className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={() => onAdd(product)}
              className="rounded-md bg-green-600 cursor-pointer px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}