export type Product = {
  id: string;
  name: string;
  category: "iphone" | "macbook" | "airpods";
  basePrice: number;
  image: string;
  tagline: string;
  description: string;
  colors: { name: string; hex: string }[];
  storage?: string[];
  highlights: string[];
  isNew?: boolean;
};

export const products: Product[] = [
  // ========== IPHONES ==========
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    category: "iphone",
    basePrice: 12999,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17pro__b8rt659h2ogi_large.png",
    tagline: "O maior. O mais avançado.",
    description:
      "Estrutura unibody em alumínio forjado a quente. Chip A19 Pro. Câmera Fusion Pro com zoom 8x óptico. A maior bateria já vista em um iPhone.",
    colors: [
      { name: "Laranja-cósmico", hex: "#D86F45" },
      { name: "Azul-intenso", hex: "#2D4A6B" },
      { name: "Prateado", hex: "#E3E4E5" },
    ],
    storage: ["256GB", "512GB", "1TB", "2TB"],
    highlights: ["Chip A19 Pro", "Zoom óptico 8x", "Bateria 37h vídeo", "Apple Intelligence"],
    isNew: true,
  },
  {
    id: "iphone-17-pro",
    name: "iPhone 17 Pro",
    category: "iphone",
    basePrice: 11499,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17pro__b8rt659h2ogi_large.png",
    tagline: "Design inovador para o melhor desempenho.",
    description:
      "Chip A19 Pro. Sistema de câmera Fusion Pro. Tela ProMotion mais brilhante. Apple Intelligence integrada.",
    colors: [
      { name: "Laranja-cósmico", hex: "#D86F45" },
      { name: "Azul-intenso", hex: "#2D4A6B" },
      { name: "Prateado", hex: "#E3E4E5" },
    ],
    storage: ["256GB", "512GB", "1TB"],
    highlights: ["Chip A19 Pro", "Câmera Fusion Pro", "ProMotion 120Hz", "Apple Intelligence"],
    isNew: true,
  },
  {
    id: "iphone-air",
    name: "iPhone Air",
    category: "iphone",
    basePrice: 9999,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_air__f066mfdfhi62_large.png",
    tagline: "O iPhone mais fino já feito.",
    description:
      "Estrutura em titânio. Apenas 5,5mm de espessura. A força de um Pro por dentro do design mais leve da história.",
    colors: [
      { name: "Azul-céu", hex: "#A6BBD9" },
      { name: "Dourado-claro", hex: "#E5D4A8" },
      { name: "Branco-nuvem", hex: "#F5F5F0" },
      { name: "Preto-espacial", hex: "#1D1D1F" },
    ],
    storage: ["256GB", "512GB", "1TB"],
    highlights: ["5,5mm de espessura", "Titânio premium", "Chip A19", "Câmera Fusion"],
    isNew: true,
  },
  {
    id: "iphone-17",
    name: "iPhone 17",
    category: "iphone",
    basePrice: 7499,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17__bx67weh1ur5y_large.png",
    tagline: "Ainda mais durável. Ainda mais adorável.",
    description:
      "Chip A19. Ceramic Shield 2 com 3x mais resistência a arranhões. Câmera dupla Fusion. Cinco cores incríveis.",
    colors: [
      { name: "Lavanda", hex: "#C9B8DC" },
      { name: "Sálvia", hex: "#A8B5A2" },
      { name: "Azul-névoa", hex: "#A8C0D6" },
      { name: "Branco", hex: "#F5F5F0" },
      { name: "Preto", hex: "#1D1D1F" },
    ],
    storage: ["128GB", "256GB", "512GB"],
    highlights: ["Chip A19", "Ceramic Shield 2", "Câmera Fusion dupla", "Apple Intelligence"],
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    category: "iphone",
    basePrice: 5999,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_16__qsxcpuia0oam_large.png",
    tagline: "Desempenho incrível. Projetado para durar.",
    description:
      "Chip A18. Apple Intelligence. Sistema avançado de câmera dupla. Botão de Ação personalizável.",
    colors: [
      { name: "Ultramarino", hex: "#3E5A7C" },
      { name: "Verde-acinzentado", hex: "#9DA89F" },
      { name: "Rosa", hex: "#F5C6CC" },
      { name: "Branco", hex: "#F5F5F0" },
      { name: "Preto", hex: "#1D1D1F" },
    ],
    storage: ["128GB", "256GB", "512GB"],
    highlights: ["Chip A18", "Apple Intelligence", "Botão de Ação", "Câmera 48MP"],
  },

  // ========== MACBOOK ==========
  {
    id: "macbook-air-m5",
    name: 'MacBook Air 13" M5',
    category: "macbook",
    basePrice: 13999,
    image:
      "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/macbookair-skyblue-config-202503?wid=1200&hei=1000&fmt=jpeg&qlt=90&.v=1738708880559",
    tagline: "Leveza além da imaginação.",
    description:
      "Chip M5 da Apple. Até 18h de bateria. Design fanless. Tela Liquid Retina de 13.6″.",
    colors: [
      { name: "Azul-céu", hex: "#A6BBD9" },
      { name: "Meia-noite", hex: "#1D1D1F" },
      { name: "Estelar", hex: "#F5F5F0" },
      { name: "Prateado", hex: "#E3E4E5" },
    ],
    storage: ["256GB", "512GB", "1TB", "2TB"],
    highlights: ["Chip M5", "Tela 13.6″ Liquid Retina", "Até 18h de bateria", "Design fanless"],
    isNew: true,
  },
  {
    id: "macbook-pro-14-m5",
    name: 'MacBook Pro 14" M5 Pro',
    category: "macbook",
    basePrice: 21999,
    image:
      "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1729264981617",
    tagline: "Bestialmente poderoso. Mortalmente portátil.",
    description:
      "Chip M5 Pro. Tela Liquid Retina XDR. Até 22h de bateria. ProMotion 120Hz.",
    colors: [
      { name: "Preto-espacial", hex: "#3a3a3c" },
      { name: "Prateado", hex: "#E3E4E5" },
    ],
    storage: ["512GB", "1TB", "2TB"],
    highlights: ["Chip M5 Pro", "Liquid Retina XDR", "Até 22h de bateria", "ProMotion 120Hz"],
    isNew: true,
  },
  {
    id: "macbook-pro-16-m5",
    name: 'MacBook Pro 16" M5 Max',
    category: "macbook",
    basePrice: 32999,
    image:
      "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/mbp16-spaceblack-select-202410?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1729264981617",
    tagline: "Performance sem compromisso.",
    description:
      "Chip M5 Max. Tela XDR de 16.2″. Desempenho profissional para edição, código e renderização 3D.",
    colors: [
      { name: "Preto-espacial", hex: "#3a3a3c" },
      { name: "Prateado", hex: "#E3E4E5" },
    ],
    storage: ["1TB", "2TB", "4TB"],
    highlights: ["Chip M5 Max", "Tela 16.2″ XDR", "Até 22h de bateria", "Áudio Hi-Fi"],
  },

  // ========== AIRPODS ==========
  {
    id: "airpods-4",
    name: "AirPods 4",
    category: "airpods",
    basePrice: 1599,
    image:
      "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/airpods-4-select-202409?wid=976&hei=916&fmt=jpeg&qlt=90&.v=1724144831907",
    tagline: "Som imersivo. Conforto leve.",
    description: "Chip H2. Áudio espacial personalizado. Novo design ergonômico.",
    colors: [{ name: "Branco", hex: "#FFFFFF" }],
    highlights: ["Chip H2", "Áudio espacial", "Bateria 30h", "Design refinado"],
  },
  {
    id: "airpods-pro-3",
    name: "AirPods Pro 3",
    category: "airpods",
    basePrice: 2799,
    image:
      "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/airpods-pro-2-hero-select-202409?wid=976&hei=916&fmt=jpeg&qlt=90&.v=1725492499007",
    tagline: "O melhor cancelamento de ruído do mundo.",
    description:
      "Cancelamento Ativo de Ruído inédito. Áudio adaptativo. Sensor de batimentos cardíacos. Estojo USB-C.",
    colors: [{ name: "Branco", hex: "#FFFFFF" }],
    highlights: ["ANC líder de mercado", "Sensor de batimentos", "Áudio adaptativo", "USB-C"],
    isNew: true,
  },
  {
    id: "airpods-max-2",
    name: "AirPods Max 2",
    category: "airpods",
    basePrice: 5999,
    image:
      "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/airpods-max-select-202409-midnight?wid=976&hei=916&fmt=jpeg&qlt=90&.v=1724041361446",
    tagline: "Sonoridade remasterizada.",
    description:
      "Áudio computacional reformulado. Cancelamento de ruído ativo. Construção em alumínio premium. USB-C.",
    colors: [
      { name: "Meia-noite", hex: "#1D1D1F" },
      { name: "Estelar", hex: "#F5F5F0" },
      { name: "Verde", hex: "#A4B79E" },
      { name: "Roxo", hex: "#C9B8DC" },
      { name: "Laranja", hex: "#E5926E" },
    ],
    highlights: ["Áudio computacional", "ANC reformulado", "USB-C", "Drivers 40mm"],
    isNew: true,
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductsByCategory = (cat: Product["category"]) =>
  products.filter((p) => p.category === cat);
