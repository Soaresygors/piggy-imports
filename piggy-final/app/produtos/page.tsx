"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductList from "@/components/ProductList";

function ListContent() {
  const params = useSearchParams();
  const cat = params.get("cat") ?? undefined;
  return <ProductList initialCat={cat} />;
}

export default function ProdutosPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-piggy-subtle">Carregando...</div>}>
      <ListContent />
    </Suspense>
  );
}
