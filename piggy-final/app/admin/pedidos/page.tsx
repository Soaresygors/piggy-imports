"use client";
import { useEffect, useState } from "react";
import { getOrders, updateOrder, Order } from "@/lib/storage";

const STATUSES: { id: Order["status"]; label: string; color: string }[] = [
  { id: "pendente", label: "Pendente", color: "bg-yellow-100 text-yellow-700" },
  { id: "pago", label: "Pago", color: "bg-blue-100 text-blue-700" },
  { id: "enviado", label: "Enviado", color: "bg-purple-100 text-purple-700" },
  { id: "entregue", label: "Entregue", color: "bg-green-100 text-green-700" },
  { id: "cancelado", label: "Cancelado", color: "bg-red-100 text-red-700" },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => setOrders(getOrders()), []);

  const handleStatusChange = (id: string, status: Order["status"]) => {
    updateOrder(id, { status });
    setOrders(getOrders());
  };

  return (
    <div className="p-8">
      <h1 className="headline text-3xl text-piggy-dark mb-1">Pedidos</h1>
      <p className="text-sm text-piggy-subtle mb-6">{orders.length} pedidos simulados</p>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <p className="text-piggy-subtle">
            Nenhum pedido ainda. Quando clientes finalizarem compras no checkout, aparecem aqui.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-piggy-gray border-b border-piggy-line">
                <tr className="text-left text-xs text-piggy-subtle">
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Itens</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Data</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-piggy-line">
                {orders.map((o) => {
                  const statusObj = STATUSES.find((s) => s.id === o.status)!;
                  return (
                    <tr key={o.id} className="hover:bg-piggy-gray/30 transition">
                      <td className="px-4 py-3 text-xs font-mono text-piggy-subtle">
                        {o.id.slice(0, 16)}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {o.items.length} item{o.items.length !== 1 ? "s" : ""}
                        <p className="text-piggy-subtle truncate max-w-[200px]">
                          {o.items.map((i) => i.name).join(", ")}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-medium">
                        R$ {o.total.toLocaleString("pt-BR")}
                      </td>
                      <td className="px-4 py-3 text-xs text-piggy-subtle">
                        {new Date(o.createdAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={o.status}
                          onChange={(e) =>
                            handleStatusChange(o.id, e.target.value as Order["status"])
                          }
                          className={`text-xs px-2 py-1 rounded-full border-0 cursor-pointer ${statusObj.color}`}
                        >
                          {STATUSES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
