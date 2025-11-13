"use client";
import type { Product } from "../types";

type Props = {
  items: Array<{ product: Product; quantity: number }>;
  total: number;
  currency: (amount: number) => string;
  onClear: () => void;
  onRemove: (id: number) => void;
  onAdd: (product: Product) => void;
  onDecrement: (id: number) => void;
};

export default function CartPanel({ items, total, currency, onClear, onRemove, onAdd, onDecrement }: Props) {
  return (
    <aside className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-xl text-slate-800 font-semibold mb-4">Shopping Cart</h2>
      {items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex items-center justify-between">
              <div>
                <p className="text-slate-800 font-medium">{product.name}</p>
                <p className="text-sm text-gray-500">{currency(product.price)} × {quantity}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDecrement(product.id)}
                  className="rounded-md bg-red-600 px-2 py-1 text-sm font-medium text-white hover:bg-red-700"
                >
                  −
                </button>
                <span className="text-sm text-gray-700">{quantity}</span>
                <button
                  onClick={() => onAdd(product)}
                  className="rounded-md bg-blue-600 px-2 py-1 text-sm font-medium text-white hover:bg-blue-700"
                >
                  +
                </button>
                <button
                  onClick={() => onRemove(product.id)}
                  className="rounded-md bg-gray-100 px-2 py-1 text-sm font-medium text-gray-700 border border-gray-300 hover:bg-gray-200"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-4 border-t pt-4 flex items-center justify-between">
            <span className="text-lg text-slate-800 font-semibold">Total:</span>
            <span className="text-lg text-slate-800 font-semibold">{currency(total)}</span>
          </div>
          <button
            onClick={onClear}
            className="mt-2 w-full rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-black"
          >
            Clear Cart
          </button>
        </div>
      )}
    </aside>
  );
}