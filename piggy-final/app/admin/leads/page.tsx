"use client";
import { useEffect, useState, useMemo } from "react";
import {
  getLeads,
  updateLead,
  deleteLead,
  leadsToCSV,
  downloadCSV,
  Lead,
} from "@/lib/storage";

const STATUSES: { id: Lead["status"]; label: string; color: string }[] = [
  { id: "novo", label: "Novo", color: "bg-blue-100 text-blue-700" },
  { id: "contatado", label: "Contatado", color: "bg-yellow-100 text-yellow-700" },
  { id: "negociando", label: "Negociando", color: "bg-purple-100 text-purple-700" },
  { id: "convertido", label: "Convertido", color: "bg-green-100 text-green-700" },
  { id: "perdido", label: "Perdido", color: "bg-red-100 text-red-700" },
];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const refresh = () => setLeads(getLeads());

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (filterStatus !== "all" && l.status !== filterStatus) return false;
      const q = search.toLowerCase();
      return !q || l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q);
    });
  }, [leads, search, filterStatus]);

  const handleStatusChange = (id: string, status: Lead["status"]) => {
    updateLead(id, { status });
    refresh();
    if (selectedLead?.id === id) setSelectedLead({ ...selectedLead, status });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Excluir este lead permanentemente?")) return;
    deleteLead(id);
    refresh();
    if (selectedLead?.id === id) setSelectedLead(null);
  };

  const handleExport = () => {
    const csv = leadsToCSV(filtered);
    downloadCSV(`piggy-leads-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="headline text-3xl text-piggy-dark mb-1">Leads / CRM</h1>
          <p className="text-sm text-piggy-subtle">
            {leads.length} leads no total · {filtered.length} mostrando
          </p>
        </div>
        <button
          onClick={handleExport}
          className="bg-piggy-navy text-white px-5 py-2.5 rounded-full text-xs font-medium hover:scale-105 transition"
        >
          📥 Exportar CSV
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-2xl p-4 mb-6 flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Buscar por nome ou email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[240px] bg-piggy-gray border border-piggy-line rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-piggy-navy"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-piggy-gray border border-piggy-line rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-piggy-navy"
        >
          <option value="all">Todos os status</option>
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Tabela */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <p className="text-piggy-subtle">Nenhum lead encontrado.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-piggy-gray border-b border-piggy-line">
                <tr className="text-left text-xs text-piggy-subtle">
                  <th className="px-4 py-3 font-medium">Lead</th>
                  <th className="px-4 py-3 font-medium">Origem</th>
                  <th className="px-4 py-3 font-medium">Trade-in</th>
                  <th className="px-4 py-3 font-medium">Valor</th>
                  <th className="px-4 py-3 font-medium">Data</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-piggy-line">
                {filtered.map((l) => {
                  const statusObj = STATUSES.find((s) => s.id === l.status)!;
                  return (
                    <tr key={l.id} className="hover:bg-piggy-gray/30 transition">
                      <td className="px-4 py-3">
                        <p className="font-medium text-piggy-dark">{l.name}</p>
                        <p className="text-xs text-piggy-subtle">{l.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs uppercase tracking-wide text-piggy-subtle">
                        {l.source}
                      </td>
                      <td className="px-4 py-3 text-xs">{l.tradeInDetails?.model ?? "—"}</td>
                      <td className="px-4 py-3 font-medium text-green-600">
                        {l.tradeInDetails
                          ? `R$ ${l.tradeInDetails.estimatedValue.toLocaleString("pt-BR")}`
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-xs text-piggy-subtle">
                        {new Date(l.createdAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={l.status}
                          onChange={(e) =>
                            handleStatusChange(l.id, e.target.value as Lead["status"])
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
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedLead(l)}
                            className="text-xs text-piggy-navy hover:underline"
                          >
                            Ver
                          </button>
                          <button
                            onClick={() => handleDelete(l.id)}
                            className="text-xs text-red-500 hover:underline"
                          >
                            Excluir
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Drawer do lead */}
      {selectedLead && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex justify-end animate-fade-in"
          onClick={() => setSelectedLead(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md h-full overflow-y-auto p-8 animate-slide-in-right"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="headline text-2xl text-piggy-dark">{selectedLead.name}</h2>
                <p className="text-xs text-piggy-subtle">{selectedLead.id}</p>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="text-piggy-subtle text-xl hover:text-piggy-dark transition"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <Field label="Email" value={selectedLead.email} />
              <Field label="Telefone" value={selectedLead.phone || "—"} />
              <Field label="Origem" value={selectedLead.source} />
              <Field
                label="Data"
                value={new Date(selectedLead.createdAt).toLocaleString("pt-BR")}
              />

              {selectedLead.tradeInDetails && (
                <>
                  <hr className="border-piggy-line" />
                  <p className="text-xs uppercase tracking-widest text-piggy-subtle">Trade-In</p>
                  <Field label="Modelo" value={selectedLead.tradeInDetails.model} />
                  <Field label="Armazenamento" value={selectedLead.tradeInDetails.storage} />
                  <Field label="Estado" value={selectedLead.tradeInDetails.condition} />
                  <Field label="Bateria" value={`${selectedLead.tradeInDetails.battery}%`} />
                  <Field
                    label="Extras"
                    value={selectedLead.tradeInDetails.extras.join(", ") || "Nenhum"}
                  />
                  <Field
                    label="Valor estimado"
                    value={`R$ ${selectedLead.tradeInDetails.estimatedValue.toLocaleString(
                      "pt-BR"
                    )}`}
                  />
                </>
              )}

              <hr className="border-piggy-line" />
              <div>
                <label className="block text-xs uppercase tracking-widest text-piggy-subtle mb-2">
                  Anotações internas
                </label>
                <textarea
                  defaultValue={selectedLead.notes ?? ""}
                  onBlur={(e) => {
                    updateLead(selectedLead.id, { notes: e.target.value });
                    refresh();
                  }}
                  placeholder="Anote detalhes do contato..."
                  className="w-full bg-piggy-gray border border-piggy-line rounded-xl p-3 text-sm focus:outline-none focus:border-piggy-navy min-h-[100px]"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <a
                  href={`mailto:${selectedLead.email}`}
                  className="flex-1 bg-piggy-navy text-white px-4 py-2.5 rounded-full text-xs text-center hover:scale-[1.02] transition"
                >
                  📧 Enviar email
                </a>
                {selectedLead.phone && (
                  <a
                    href={`https://wa.me/55${selectedLead.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 text-white px-4 py-2.5 rounded-full text-xs text-center hover:scale-[1.02] transition"
                  >
                    💬 WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-piggy-subtle">{label}</span>
      <span className="text-piggy-dark font-medium text-right">{value}</span>
    </div>
  );
}
