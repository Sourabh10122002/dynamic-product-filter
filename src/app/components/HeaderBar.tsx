"use client";
import CartIcon from "./CartIcon";

type Props = {
  showCart: boolean;
  cartCount: number;
  onToggle: () => void;
};

export default function HeaderBar({ showCart, cartCount, onToggle }: Props) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-2xl text-gray-800 font-bold">Dynamic Product Filter & Cart</h1>
      <button
        className="relative inline-flex items-center gap-2 rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-800 shadow hover:bg-gray-200 focus:outline-none"
        aria-pressed={showCart}
        aria-label={showCart ? "Hide cart" : "Show cart"}
        onClick={onToggle}
      >
        <CartIcon className="w-5 h-5" />
        <span>Cart</span>
        <span className="absolute -top-2 -right-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
          {cartCount}
        </span>
      </button>
    </div>
  );
}