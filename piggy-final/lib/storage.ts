// lib/storage.ts
// Abstrai localStorage com keys padronizadas. Para migrar para Supabase,
// só este arquivo precisa mudar — a aplicação inteira consome essas funções.

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  source: "trade-in" | "checkout" | "newsletter";
  tradeInDetails?: {
    model: string;
    storage: string;
    condition: string;
    battery: number;
    extras: string[];
    estimatedValue: number;
  };
  status: "novo" | "contatado" | "negociando" | "convertido" | "perdido";
  notes?: string;
  createdAt: string;
};

export type Order = {
  id: string;
  customerEmail?: string;
  items: { name: string; qty: number; price: number; color: string; storage?: string }[];
  total: number;
  status: "pendente" | "pago" | "enviado" | "entregue" | "cancelado";
  createdAt: string;
};

export type Settings = {
  siteName: string;
  contactEmail: string;
  contactPhone: string;
  whatsapp: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  announcementText: string;
};

export type ProductOverride = {
  id: string;
  basePrice?: number;
  active?: boolean;
};

const KEYS = {
  LEADS: "piggy_leads",
  ORDERS: "piggy_orders",
  SETTINGS: "piggy_settings",
  PRODUCT_OVERRIDES: "piggy_product_overrides",
  ADMIN_SESSION: "piggy_admin_session",
} as const;

const DEFAULT_SETTINGS: Settings = {
  siteName: "Piggy Imports",
  contactEmail: "contato@piggyimports.com.br",
  contactPhone: "(11) 9 0000-0000",
  whatsapp: "5511900000000",
  heroEyebrow: "Novo",
  heroTitle: "iPhone 17 Pro Max",
  heroSubtitle: "O maior. O mais avançado. Importado direto, com garantia Piggy.",
  announcementText: "Os melhores preços Apple do Brasil",
};

// ========== HELPERS ==========
const isClient = () => typeof window !== "undefined";

function read<T>(key: string, fallback: T): T {
  if (!isClient()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (!isClient()) return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ========== LEADS ==========
export const getLeads = (): Lead[] => read<Lead[]>(KEYS.LEADS, []);

export const saveLead = (lead: Omit<Lead, "id" | "createdAt" | "status">) => {
  const newLead: Lead = {
    ...lead,
    id: `L-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: "novo",
    createdAt: new Date().toISOString(),
  };
  const current = getLeads();
  write(KEYS.LEADS, [newLead, ...current]);
  return newLead;
};

export const updateLead = (id: string, patch: Partial<Lead>) => {
  const current = getLeads();
  const updated = current.map((l) => (l.id === id ? { ...l, ...patch } : l));
  write(KEYS.LEADS, updated);
};

export const deleteLead = (id: string) => {
  write(KEYS.LEADS, getLeads().filter((l) => l.id !== id));
};

// ========== ORDERS ==========
export const getOrders = (): Order[] => read<Order[]>(KEYS.ORDERS, []);

export const saveOrder = (order: Omit<Order, "id" | "createdAt" | "status">) => {
  const newOrder: Order = {
    ...order,
    id: `P-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: "pendente",
    createdAt: new Date().toISOString(),
  };
  write(KEYS.ORDERS, [newOrder, ...getOrders()]);
  return newOrder;
};

export const updateOrder = (id: string, patch: Partial<Order>) => {
  const current = getOrders();
  const updated = current.map((o) => (o.id === id ? { ...o, ...patch } : o));
  write(KEYS.ORDERS, updated);
};

// ========== SETTINGS ==========
export const getSettings = (): Settings => read<Settings>(KEYS.SETTINGS, DEFAULT_SETTINGS);
export const saveSettings = (settings: Settings) => write(KEYS.SETTINGS, settings);

// ========== PRODUCT OVERRIDES ==========
export const getProductOverrides = (): Record<string, ProductOverride> =>
  read<Record<string, ProductOverride>>(KEYS.PRODUCT_OVERRIDES, {});

export const saveProductOverride = (id: string, override: ProductOverride) => {
  const current = getProductOverrides();
  current[id] = { ...current[id], ...override };
  write(KEYS.PRODUCT_OVERRIDES, current);
};

// ========== ADMIN AUTH (mock) ==========
const ADMIN_PASSWORD = "piggy2026"; // ⚠️ Mock - trocar quando migrar pra backend

export const adminLogin = (password: string): boolean => {
  if (password === ADMIN_PASSWORD) {
    write(KEYS.ADMIN_SESSION, { loggedIn: true, at: Date.now() });
    return true;
  }
  return false;
};

export const adminLogout = () => write(KEYS.ADMIN_SESSION, { loggedIn: false });

export const isAdminLoggedIn = (): boolean => {
  if (!isClient()) return false;
  const session = read<{ loggedIn: boolean; at: number }>(KEYS.ADMIN_SESSION, {
    loggedIn: false,
    at: 0,
  });
  // Sessão expira após 24h
  if (session.loggedIn && Date.now() - session.at < 24 * 60 * 60 * 1000) return true;
  return false;
};

// ========== EXPORT CSV ==========
export const leadsToCSV = (leads: Lead[]): string => {
  const headers = [
    "ID",
    "Data",
    "Nome",
    "Email",
    "Telefone",
    "Origem",
    "Status",
    "Modelo Trade-In",
    "Valor Estimado",
    "Observações",
  ];
  const rows = leads.map((l) => [
    l.id,
    new Date(l.createdAt).toLocaleString("pt-BR"),
    l.name,
    l.email,
    l.phone ?? "",
    l.source,
    l.status,
    l.tradeInDetails?.model ?? "",
    l.tradeInDetails?.estimatedValue ?? "",
    l.notes ?? "",
  ]);
  return [headers, ...rows]
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
    .join("\n");
};

export const downloadCSV = (filename: string, content: string) => {
  if (!isClient()) return;
  const blob = new Blob([`\uFEFF${content}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
