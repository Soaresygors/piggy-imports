"use client";
import { useState, useMemo } from "react";
import { products, Product } from "@/data/products";
import ProductCard from "./ProductCard";

const filters = [
  { id: "all", label: "Todos" },
  { id: "iphone", label: "iPhone" },
  { id: "macbook", label: "Mac" },
  { id: "airpods", label: "AirPods" },
] as const;

export default function ProductList({ initialCat }: { initialCat?: string }) {
  const [active, setActive] = useState<string>(initialCat ?? "all");

  const filtered = useMemo<Product[]>(
    () =>
      active === "all" ? products : products.filter((p) => p.category === active),
    [active]
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="headline text-4xl md:text-5xl mb-6">Todos os produtos</h1>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`px-5 py-2 rounded-full text-xs font-medium transition ${
                active === f.id
                  ? "bg-piggy-navy text-white scale-105"
                  : "bg-piggy-gray text-piggy-dark hover:bg-piggy-line"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="animate-fade-up">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
