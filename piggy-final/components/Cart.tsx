"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { saveOrder } from "@/lib/storage";
import Image from "next/image";
import Link from "next/link";

export default function Cart() {
  const { items, removeItem, updateQty, total, clearCart } = useCart();
  const [orderId, setOrderId] = useState<string | null>(null);

  const handleCheckout = () => {
    const order = saveOrder({
      items: items.map((i) => ({
        name: i.name,
        qty: i.qty,
        price: i.price,
        color: i.color,
        storage: i.storage,
      })),
      total,
    });
    setOrderId(order.id);
    setTimeout(() => clearCart(), 2000);
  };

  if (orderId) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center animate-fade-up">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full text-white mb-6 text-3xl">
          ✓
        </div>
        <h1 className="headline text-4xl md:text-5xl mb-3">Pedido recebido!</h1>
        <p className="text-piggy-subtle mb-2">
          Seu pedido <span className="font-mono text-piggy-dark">{orderId}</span> foi registrado.
        </p>
        <p className="text-piggy-subtle mb-8">
          Em breve você receberá um email com os próximos passos.
        </p>
        <Link
          href="/"
          className="bg-piggy-navy text-white px-6 py-2.5 rounded-full text-sm font-medium inline-block hover:scale-105 transition"
        >
          Voltar para a loja
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="headline text-4xl mb-4">Seu carrinho está vazio</h1>
        <p className="text-piggy-subtle mb-8">Adicione produtos incríveis pra começar.</p>
        <Link
          href="/produtos"
          className="bg-piggy-navy text-white px-6 py-2.5 rounded-full text-sm font-medium inline-block hover:scale-105 transition"
        >
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="headline text-4xl md:text-5xl mb-10">Carrinho</h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {items.map((i) => (
            <div
              key={`${i.id}-${i.color}-${i.storage}`}
              className="flex gap-4 pb-6 border-b border-piggy-line animate-fade-up"
            >
              <div className="relative w-24 h-24 bg-piggy-gray rounded-xl overflow-hidden flex-shrink-0">
                <Image src={i.image} alt={i.name} fill className="object-contain p-2" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{i.name}</h3>
                <p className="text-xs text-piggy-subtle">
                  {i.color}
                  {i.storage ? ` · ${i.storage}` : ""}
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => updateQty(i.id, i.color, i.qty - 1, i.storage)}
                    className="w-7 h-7 rounded-full border border-piggy-line text-sm hover:bg-piggy-gray transition"
                  >
                    −
                  </button>
                  <span className="text-sm">{i.qty}</span>
                  <button
                    onClick={() => updateQty(i.id, i.color, i.qty + 1, i.storage)}
                    className="w-7 h-7 rounded-full border border-piggy-line text-sm hover:bg-piggy-gray transition"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(i.id, i.color, i.storage)}
                    className="ml-auto text-xs text-piggy-subtle hover:text-piggy-dark transition"
                  >
                    Remover
                  </button>
                </div>
              </div>
              <div className="font-medium text-sm">
                R$ {(i.price * i.qty).toLocaleString("pt-BR")}
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-piggy-gray rounded-3xl p-6 h-fit sticky top-20">
          <h3 className="font-semibold mb-4">Resumo</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-piggy-subtle">Subtotal</span>
              <span>R$ {total.toLocaleString("pt-BR")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-piggy-subtle">Frete</span>
              <span className="text-green-600">Grátis</span>
            </div>
            <div className="border-t border-piggy-line pt-3 mt-3 flex justify-between font-semibold">
              <span>Total</span>
              <span>R$ {total.toLocaleString("pt-BR")}</span>
            </div>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-piggy-navy text-white py-3 rounded-full text-sm font-medium mt-6 hover:bg-piggy-dark hover:scale-[1.02] transition"
          >
            Finalizar compra
          </button>
          <p className="text-xs text-piggy-subtle text-center mt-3">
            Pagamento simulado · Sem cobrança real
          </p>
        </aside>
      </div>
    </div>
  );
}
