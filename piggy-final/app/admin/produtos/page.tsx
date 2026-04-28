"use client";
import { useEffect, useState } from "react";
import { products } from "@/data/products";
import { getProductOverrides, saveProductOverride, ProductOverride } from "@/lib/storage";

export default function AdminProducts() {
  const [overrides, setOverrides] = useState<Record<string, ProductOverride>>({});

  useEffect(() => {
    setOverrides(getProductOverrides());
  }, []);

  const handlePriceChange = (id: string, price: number) => {
    saveProductOverride(id, { id, basePrice: price });
    setOverrides({ ...overrides, [id]: { ...overrides[id], id, basePrice: price } });
  };

  const handleActiveToggle = (id: string) => {
    const current = overrides[id]?.active ?? true;
    saveProductOverride(id, { id, active: !current });
    setOverrides({ ...overrides, [id]: { ...overrides[id], id, active: !current } });
  };

  return (
    <div className="p-8">
      <h1 className="headline text-3xl text-piggy-dark mb-1">Produtos</h1>
      <p className="text-sm text-piggy-subtle mb-6">
        Edite preços e ative/desative produtos. Mudanças refletem no site instantaneamente.
      </p>

      <div className="bg-white rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-piggy-gray border-b border-piggy-line">
              <tr className="text-left text-xs text-piggy-subtle">
                <th className="px-4 py-3 font-medium">Produto</th>
                <th className="px-4 py-3 font-medium">Categoria</th>
                <th className="px-4 py-3 font-medium">Preço base</th>
                <th className="px-4 py-3 font-medium">Preço atual (admin)</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-piggy-line">
              {products.map((p) => {
                const override = overrides[p.id] || { id: p.id };
                const active = override.active !== false;
                return (
                  <tr key={p.id} className={!active ? "opacity-50" : ""}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-piggy-dark">{p.name}</p>
                      <p className="text-xs text-piggy-subtle">{p.tagline}</p>
                    </td>
                    <td className="px-4 py-3 text-xs uppercase tracking-wide text-piggy-subtle">
                      {p.category}
                    </td>
                    <td className="px-4 py-3 text-piggy-subtle">
                      R$ {p.basePrice.toLocaleString("pt-BR")}
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        defaultValue={override.basePrice ?? p.basePrice}
                        onBlur={(e) => handlePriceChange(p.id, Number(e.target.value))}
                        className="w-32 bg-piggy-gray border border-piggy-line rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-piggy-navy"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleActiveToggle(p.id)}
                        className={`px-3 py-1 rounded-full text-xs ${
                          active
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      >
                        {active ? "Ativo" : "Inativo"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-piggy-subtle mt-4">
        💡 As alterações ficam salvas no <code className="bg-piggy-gray px-1 rounded">localStorage</code>.
      </p>
    </div>
  );
}
