export type Product = {
  id: number;
  name: string;
  category: "Electronics" | "Books" | "Clothing" | (string & {});
  price: number;
};