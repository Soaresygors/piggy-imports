import Link from "next/link";
import Image from "next/image";
import { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produtos/${product.id}`}
      className="group bg-white rounded-3xl p-8 hover:shadow-xl transition-all duration-500 flex flex-col items-center text-center hover:-translate-y-1"
    >
      {product.isNew && (
        <span className="text-xs text-piggy-navy font-medium mb-2 tracking-tight">Novo</span>
      )}
      <h3 className="font-semibold text-lg md:text-xl text-piggy-dark mb-2">{product.name}</h3>
      <p className="text-sm text-piggy-subtle mb-6 max-w-[220px] line-clamp-2">
        {product.tagline}
      </p>
      <div className="relative w-full h-48 md:h-56 mb-6 transition-transform duration-500 group-hover:scale-105">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>
      <p className="text-xs text-piggy-subtle mb-4">
        A partir de R$ {product.basePrice.toLocaleString("pt-BR")}
      </p>
      <div className="flex items-center gap-3">
        <span className="text-piggy-navy text-sm group-hover:underline">Saiba mais ›</span>
        <span className="bg-piggy-navy text-white px-4 py-1.5 rounded-full text-sm">
          Comprar
        </span>
      </div>
    </Link>
  );
}
