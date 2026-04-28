import Link from "next/link";

const sections = [
  {
    title: "Comprar",
    links: [
      { label: "Loja", href: "/produtos" },
      { label: "iPhone", href: "/produtos?cat=iphone" },
      { label: "Mac", href: "/produtos?cat=macbook" },
      { label: "AirPods", href: "/produtos?cat=airpods" },
    ],
  },
  {
    title: "Serviços",
    links: [
      { label: "Troca Inteligente", href: "/troca" },
      { label: "Garantia Piggy", href: "#" },
      { label: "Suporte", href: "#" },
      { label: "Status do pedido", href: "#" },
    ],
  },
  {
    title: "Sua conta",
    links: [
      { label: "Minha conta", href: "#" },
      { label: "Pedidos", href: "#" },
      { label: "Carrinho", href: "/carrinho" },
    ],
  },
  {
    title: "Pagamento",
    links: [
      { label: "12x sem juros", href: "#" },
      { label: "PIX com desconto", href: "#" },
      { label: "Boleto bancário", href: "#" },
    ],
  },
  {
    title: "Sobre a Piggy",
    links: [
      { label: "Quem somos", href: "#" },
      { label: "Como importamos", href: "#" },
      { label: "Carreiras", href: "#" },
    ],
  },
  {
    title: "Para empresas",
    links: [
      { label: "Compras corporativas", href: "#" },
      { label: "Educação", href: "#" },
      { label: "Programa de revenda", href: "#" },
    ],
  },
  {
    title: "Valores Piggy",
    links: [
      { label: "Garantia de origem", href: "#" },
      { label: "Privacidade", href: "#" },
      { label: "Sustentabilidade", href: "#" },
    ],
  },
  {
    title: "Atendimento",
    links: [
      { label: "Fale conosco", href: "#" },
      { label: "WhatsApp", href: "#" },
      { label: "Central de ajuda", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-piggy-gray border-t border-piggy-line">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="border-b border-piggy-line pb-6 mb-8 text-xs text-piggy-subtle leading-relaxed">
          <p className="mb-2">
            Os preços apresentados podem variar conforme cotação do dólar. Consulte sempre o valor
            final no checkout.
          </p>
          <p>
            Importação premium de produtos Apple. Garantia Piggy de 12 meses inclusa em todos os
            produtos novos.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-xs">
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="font-semibold mb-3 text-piggy-dark text-xs">{s.title}</h4>
              <ul className="space-y-2 text-piggy-subtle">
                {s.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-piggy-dark transition">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-piggy-line mt-10 pt-6 text-xs text-piggy-subtle">
          <p>
            Outras formas de comprar:{" "}
            <Link href="#" className="text-piggy-navy hover:underline">
              fale com um especialista Piggy
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="bg-piggy-gray border-t border-piggy-line">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-[11px] text-piggy-subtle">
          <p>
            © {new Date().getFullYear()} Piggy Imports · Importação premium de produtos Apple.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="#" className="hover:text-piggy-dark">
              Política de Privacidade
            </Link>
            <Link href="#" className="hover:text-piggy-dark">
              Termos de uso
            </Link>
            <Link href="#" className="hover:text-piggy-dark">
              Avisos legais
            </Link>
            <Link href="/admin/login" className="hover:text-piggy-dark">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
