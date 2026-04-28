import Tile from "@/components/Tile";
import Image from "next/image";
import Link from "next/link";
import { getProductsByCategory } from "@/data/products";

export default function HomePage() {
  const iphones = getProductsByCategory("iphone");

  return (
    <div className="bg-piggy-gray">
      {/* HERO PRINCIPAL - iPhone 17 Pro Max */}
      <Tile
        bg="dark"
        eyebrow="Novo"
        title="iPhone 17 Pro Max"
        subtitle="O maior. O mais avançado. Importado direto, com garantia Piggy."
        image="https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17pro__b8rt659h2ogi_large.png"
        imageAlt="iPhone 17 Pro Max"
        primaryCTA={{ label: "Saiba mais", href: "/produtos/iphone-17-pro-max" }}
        secondaryCTA={{ label: "Comprar", href: "/produtos/iphone-17-pro-max" }}
      />

      {/* GRID DE 2 TILES */}
      <div className="grid md:grid-cols-2 gap-2 md:gap-3 px-2 md:px-3 py-2 md:py-3">
        <Tile
          bg="white"
          size="half"
          eyebrow="Novo"
          title="iPhone Air"
          subtitle="O iPhone mais fino já feito."
          image="https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_air__f066mfdfhi62_large.png"
          imageAlt="iPhone Air"
          primaryCTA={{ label: "Saiba mais", href: "/produtos/iphone-air" }}
          secondaryCTA={{ label: "Comprar", href: "/produtos/iphone-air" }}
        />
        <Tile
          bg="white"
          size="half"
          eyebrow="Novo"
          title="AirPods Pro 3"
          subtitle="O melhor cancelamento de ruído do mundo."
          image="https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/airpods-pro-2-hero-select-202409?wid=976&hei=916&fmt=jpeg&qlt=90&.v=1725492499007"
          imageAlt="AirPods Pro 3"
          primaryCTA={{ label: "Saiba mais", href: "/produtos/airpods-pro-3" }}
          secondaryCTA={{ label: "Comprar", href: "/produtos/airpods-pro-3" }}
        />
      </div>

      {/* MacBook Air */}
      <div className="px-2 md:px-3 pb-2 md:pb-3">
        <Tile
          bg="gray"
          size="half"
          title="MacBook Air"
          subtitle="Agora com a potência do M5."
          image="https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/macbookair-skyblue-config-202503?wid=1200&hei=1000&fmt=jpeg&qlt=90&.v=1738708880559"
          imageAlt="MacBook Air"
          primaryCTA={{ label: "Saiba mais", href: "/produtos/macbook-air-m5" }}
          secondaryCTA={{ label: "Comprar", href: "/produtos/macbook-air-m5" }}
        />
      </div>

      {/* TROCA INTELIGENTE */}
      <div className="px-2 md:px-3 pb-2 md:pb-3">
        <Tile
          bg="navy"
          size="half"
          eyebrow="Troca Inteligente"
          title="Troque seu iPhone. Ganhe no novo."
          subtitle="Avalie o seu aparelho em segundos e ganhe crédito para um modelo mais recente."
          primaryCTA={{ label: "Saiba mais", href: "/troca" }}
          secondaryCTA={{ label: "Avaliar agora", href: "/troca" }}
        />
      </div>

      {/* CONHEÇA A FAMÍLIA */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="headline text-4xl md:text-6xl text-piggy-dark mb-2">
            Conheça a família.
          </h2>
          <Link href="/produtos?cat=iphone" className="text-piggy-navy hover:underline text-base">
            Comparar todos os modelos ›
          </Link>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 mt-12">
            {iphones.map((p) => (
              <Link
                key={p.id}
                href={`/produtos/${p.id}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative w-full h-48 md:h-56 mb-4 transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 50vw, 20vw"
                  />
                </div>
                {p.isNew && (
                  <span className="text-xs text-piggy-navy font-medium mb-1">Novo</span>
                )}
                <h3 className="font-semibold text-sm md:text-base text-piggy-dark mb-2">
                  {p.name}
                </h3>
                <div className="flex gap-1 mb-3">
                  {p.colors.slice(0, 5).map((c) => (
                    <span
                      key={c.name}
                      className="w-2 h-2 rounded-full border border-piggy-line"
                      style={{ background: c.hex }}
                    />
                  ))}
                </div>
                <p className="text-xs text-piggy-subtle mb-3 line-clamp-2 max-w-[180px]">
                  {p.tagline}
                </p>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-piggy-navy text-xs hover:underline">Saiba mais ›</span>
                  <span className="bg-piggy-navy text-white px-4 py-1 rounded-full text-xs">
                    Comprar
                  </span>
                </div>
                <p className="text-[10px] text-piggy-subtle mt-2">
                  A partir de R$ {p.basePrice.toLocaleString("pt-BR")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MOTIVOS */}
      <section className="bg-piggy-gray py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="headline text-4xl md:text-6xl text-piggy-dark mb-2">
            Motivos para comprar na Piggy.
          </h2>

          <div className="grid md:grid-cols-3 gap-3 mt-12">
            <ReasonCard
              eyebrow="Melhor preço"
              title="Importação direta."
              description="Os melhores preços da linha Apple no Brasil. Sem intermediários, sem mistério."
              icon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path
                    d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
            <ReasonCard
              eyebrow="Garantia Piggy"
              title="12 meses de cobertura."
              description="Cobertura completa em todos os produtos. A tranquilidade que você merece."
              icon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path
                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline points="9 12 11 14 15 10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            />
            <ReasonCard
              eyebrow="Frete grátis"
              title="Em todo o Brasil."
              description="Embalagem premium, rastreio em tempo real e parcelamento em até 12x."
              icon={
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ReasonCard({
  eyebrow,
  title,
  description,
  icon,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-3xl p-10 hover:shadow-xl transition-all duration-500">
      <div className="text-piggy-navy mb-4">{icon}</div>
      <h3 className="text-xs uppercase tracking-widest text-piggy-subtle mb-2">{eyebrow}</h3>
      <p className="headline text-2xl md:text-3xl text-piggy-dark mb-3">{title}</p>
      <p className="text-sm text-piggy-subtle leading-relaxed">{description}</p>
    </div>
  );
}
