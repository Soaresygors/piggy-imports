"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isAdminLoggedIn, adminLogout } from "@/lib/storage";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/leads", label: "Leads / CRM", icon: "👥" },
  { href: "/admin/pedidos", label: "Pedidos", icon: "🛒" },
  { href: "/admin/produtos", label: "Produtos", icon: "📦" },
  { href: "/admin/configuracoes", label: "Configurações", icon: "⚙️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (pathname !== "/admin/login" && !isAdminLoggedIn()) {
      router.push("/admin/login");
    } else {
      setReady(true);
    }
  }, [pathname, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center text-piggy-subtle">
        Carregando...
      </div>
    );
  }

  const handleLogout = () => {
    adminLogout();
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-piggy-gray flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-piggy-line min-h-screen sticky top-0 flex flex-col">
        <div className="p-6 border-b border-piggy-line">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-piggy-navy rounded-full flex items-center justify-center text-white text-sm">
              🐷
            </div>
            <div>
              <p className="font-semibold text-sm text-piggy-dark">Piggy Admin</p>
              <p className="text-[10px] text-piggy-subtle">Painel de controle</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                      active
                        ? "bg-piggy-navy text-white font-medium"
                        : "text-piggy-dark hover:bg-piggy-gray"
                    }`}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="p-4 border-t border-piggy-line space-y-2">
          <Link href="/" className="block text-xs text-piggy-subtle hover:text-piggy-dark">
            ← Voltar ao site
          </Link>
          <button onClick={handleLogout} className="text-xs text-red-500 hover:underline">
            Sair
          </button>
        </div>
      </aside>

      <main className="flex-1">{children}</main>
    </div>
  );
}
