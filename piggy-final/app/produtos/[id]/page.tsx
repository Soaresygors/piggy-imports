"use client";
import { use, useState } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProductById(id);
  const { addItem } = useCart();

  if (!product) return notFound();

  const [color, setColor] = useState(product.colors[0].name);
  const [storage, setStorage] = useState(product.storage?.[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.basePrice,
      image: product.image,
      color,
      storage,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Imagem */}
        <div className="bg-piggy-gray rounded-3xl p-8 sticky top-20 h-fit">
          <div className="relative h-[400px] md:h-[500px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Info */}
        <div className="animate-fade-up">
          {product.isNew && (
            <span className="text-piggy-navy text-sm mb-2 inline-block">Novo</span>
          )}
          <p className="text-piggy-subtle text-sm mb-2">{product.tagline}</p>
          <h1 className="headline text-4xl md:text-5xl mb-3">{product.name}</h1>
          <p className="text-2xl font-medium mb-6">
            R$ {product.basePrice.toLocaleString("pt-BR")}
          </p>
          <p className="text-piggy-subtle mb-8 leading-relaxed">{product.description}</p>

          {/* Cores */}
          <div className="mb-6">
            <p className="text-xs font-medium mb-3">
              Cor: <span className="text-piggy-subtle">{color}</span>
            </p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  className={`w-10 h-10 rounded-full border-2 transition ${
                    color === c.name ? "border-piggy-navy scale-110" : "border-piggy-line"
                  }`}
                  style={{ background: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Armazenamento */}
          {product.storage && (
            <div className="mb-8">
              <p className="text-xs font-medium mb-3">Armazenamento</p>
              <div className="flex flex-wrap gap-2">
                {product.storage.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStorage(s)}
                    className={`px-5 py-2 rounded-full border text-sm transition ${
                      storage === s
                        ? "border-piggy-navy bg-piggy-navy text-white"
                        : "border-piggy-line bg-white hover:border-piggy-subtle"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Highlights */}
          <ul className="grid grid-cols-2 gap-3 mb-8 text-xs">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="w-1 h-1 bg-piggy-navy rounded-full" />
                {h}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            onClick={handleAdd}
            className={`w-full py-4 rounded-full text-sm font-medium transition shadow-lg ${
              added
                ? "bg-green-500 text-white scale-95"
                : "bg-piggy-navy text-white hover:bg-piggy-dark hover:scale-[1.02]"
            }`}
          >
            {added ? (
              <span className="inline-flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Adicionado ao carrinho
              </span>
            ) : (
              "Adicionar ao carrinho"
            )}
          </button>
          <p className="text-xs text-piggy-subtle text-center mt-3">
            Frete grátis · Garantia Piggy · Troca Inteligente disponível
          </p>
        </div>
      </div>
    </div>
  );
}
