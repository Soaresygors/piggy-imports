"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getLeads, getOrders, Lead, Order } from "@/lib/storage";

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setLeads(getLeads());
    setOrders(getOrders());
  }, []);

  const totalLeads = leads.length;
  const novosLeads = leads.filter((l) => l.status === "novo").length;
  const convertidos = leads.filter((l) => l.status === "convertido").length;
  const taxaConversao = totalLeads > 0 ? ((convertidos / totalLeads) * 100).toFixed(1) : "0";
  const totalVendas = orders.reduce((s, o) => s + o.total, 0);
  const ticketMedio = orders.length > 0 ? totalVendas / orders.length : 0;
  const valorPipelineTradeIn = leads
    .filter((l) => l.source === "trade-in")
    .reduce((s, l) => s + (l.tradeInDetails?.estimatedValue ?? 0), 0);

  const ultimosLeads = leads.slice(0, 5);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="headline text-3xl text-piggy-dark mb-1">Dashboard</h1>
        <p className="text-sm text-piggy-subtle">Visão geral em tempo real</p>
      </div>

      {/* Cards de métricas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MetricCard
          label="Total de leads"
          value={totalLeads.toString()}
          delta={`${novosLeads} novos`}
          color="navy"
        />
        <MetricCard
          label="Taxa de conversão"
          value={`${taxaConversao}%`}
          delta={`${convertidos} convertidos`}
          color="green"
        />
        <MetricCard
          label="Pedidos"
          value={orders.length.toString()}
          delta={`Ticket médio R$ ${ticketMedio.toLocaleString("pt-BR", {
            maximumFractionDigits: 0,
          })}`}
          color="navy"
        />
        <MetricCard
          label="Pipeline Trade-In"
          value={`R$ ${valorPipelineTradeIn.toLocaleString("pt-BR")}`}
          delta={`${leads.filter((l) => l.source === "trade-in").length} avaliações`}
          color="purple"
        />
      </div>

      {/* Receita total */}
      <div className="bg-gradient-to-br from-piggy-navy to-blue-900 rounded-3xl p-8 text-white mb-8">
        <p className="text-xs uppercase tracking-widest text-white/60 mb-2">
          Receita simulada total
        </p>
        <p className="headline text-5xl md:text-6xl mb-2">
          R$ {totalVendas.toLocaleString("pt-BR")}
        </p>
        <p className="text-sm text-white/70">
          Soma de todos os pedidos finalizados na simulação
        </p>
      </div>

      {/* Últimos leads */}
      <div className="bg-white rounded-3xl p-6 md:p-8 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="headline text-xl text-piggy-dark">Últimos leads</h2>
          <Link href="/admin/leads" className="text-xs text-piggy-navy hover:underline">
            Ver todos →
          </Link>
        </div>
        {ultimosLeads.length === 0 ? (
          <p className="text-sm text-piggy-subtle text-center py-8">
            Nenhum lead ainda. Quando clientes preencherem a Troca Inteligente, aparecem aqui.
          </p>
        ) : (
          <div className="space-y-2">
            {ultimosLeads.map((l) => (
              <div
                key={l.id}
                className="flex items-center justify-between p-3 hover:bg-piggy-gray rounded-xl transition"
              >
                <div>
                  <p className="font-medium text-sm text-piggy-dark">{l.name}</p>
                  <p className="text-xs text-piggy-subtle">{l.email}</p>
                </div>
                <div className="text-right">
                  {l.tradeInDetails && (
                    <p className="text-sm font-medium text-green-600">
                      R$ {l.tradeInDetails.estimatedValue.toLocaleString("pt-BR")}
                    </p>
                  )}
                  <p className="text-[10px] text-piggy-subtle">
                    {new Date(l.createdAt).toLocaleDateString("pt-BR")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-xs text-yellow-800">
        💡 <strong>Os dados estão salvos no localStorage do seu navegador.</strong> Para
        sincronizar entre dispositivos e ter um CRM de verdade, integre com Supabase.
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  delta,
  color,
}: {
  label: string;
  value: string;
  delta: string;
  color: "navy" | "green" | "purple";
}) {
  const colorMap = {
    navy: "text-piggy-navy",
    green: "text-green-600",
    purple: "text-purple-600",
  };
  return (
    <div className="bg-white rounded-2xl p-5 hover:shadow-md transition">
      <p className="text-[10px] uppercase tracking-widest text-piggy-subtle mb-2">{label}</p>
      <p className={`text-2xl md:text-3xl font-semibold ${colorMap[color]} mb-1`}>{value}</p>
      <p className="text-[10px] text-piggy-subtle">{delta}</p>
    </div>
  );
}
