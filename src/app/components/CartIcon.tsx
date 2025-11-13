"use client";

type Props = {
  className?: string;
};

export default function CartIcon({ className }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className ?? "w-6 h-6"}
      aria-hidden="true"
    >
      <path d="M3 3h2l.4 2M7 13h10l4-8H6.4" />
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
    </svg>
  );
}