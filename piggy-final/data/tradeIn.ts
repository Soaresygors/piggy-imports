export type IPhoneModel = {
  id: string;
  label: string;
  generation: string;
  baseValue: number;
  image: string;
};

export const tradeInModels: IPhoneModel[] = [
  {
    id: "iphone-17-pro-max",
    label: "iPhone 17 Pro Max",
    generation: "2025",
    baseValue: 8500,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17pro__b8rt659h2ogi_large.png",
  },
  {
    id: "iphone-17-pro",
    label: "iPhone 17 Pro",
    generation: "2025",
    baseValue: 7500,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17pro__b8rt659h2ogi_large.png",
  },
  {
    id: "iphone-air",
    label: "iPhone Air",
    generation: "2025",
    baseValue: 6500,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_air__f066mfdfhi62_large.png",
  },
  {
    id: "iphone-17",
    label: "iPhone 17",
    generation: "2025",
    baseValue: 5500,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17__bx67weh1ur5y_large.png",
  },
  {
    id: "iphone-16-pro",
    label: "iPhone 16 Pro",
    generation: "2024",
    baseValue: 5000,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_16__qsxcpuia0oam_large.png",
  },
  {
    id: "iphone-16",
    label: "iPhone 16",
    generation: "2024",
    baseValue: 4000,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_16__qsxcpuia0oam_large.png",
  },
  {
    id: "iphone-15-pro",
    label: "iPhone 15 Pro",
    generation: "2023",
    baseValue: 4200,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17pro__b8rt659h2ogi_large.png",
  },
  {
    id: "iphone-15",
    label: "iPhone 15",
    generation: "2023",
    baseValue: 3500,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_17__bx67weh1ur5y_large.png",
  },
  {
    id: "iphone-14",
    label: "iPhone 14",
    generation: "2022",
    baseValue: 2500,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_16__qsxcpuia0oam_large.png",
  },
  {
    id: "iphone-13",
    label: "iPhone 13",
    generation: "2021",
    baseValue: 1800,
    image:
      "https://www.apple.com/v/iphone/home/cj/images/overview/chapternav/nav_iphone_16__qsxcpuia0oam_large.png",
  },
];

export const storageOptions = [
  { id: "128", label: "128GB", multiplier: 1.0 },
  { id: "256", label: "256GB", multiplier: 1.1 },
  { id: "512", label: "512GB", multiplier: 1.2 },
  { id: "1tb", label: "1TB", multiplier: 1.3 },
];

export const conditionOptions = [
  {
    id: "excelente",
    label: "Excelente",
    emoji: "✨",
    multiplier: 1.0,
    description: "Sem riscos, parece novo",
  },
  {
    id: "bom",
    label: "Bom",
    emoji: "👍",
    multiplier: 0.85,
    description: "Pequenos sinais de uso",
  },
  {
    id: "regular",
    label: "Regular",
    emoji: "✋",
    multiplier: 0.65,
    description: "Riscos visíveis na tela ou carcaça",
  },
  {
    id: "defeito",
    label: "Com defeito",
    emoji: "🔧",
    multiplier: 0.4,
    description: "Tela trincada ou problemas funcionais",
  },
] as const;

export const accessories = [
  { id: "caixa", label: "Caixa original", bonus: 50, emoji: "📦" },
  { id: "carregador", label: "Carregador", bonus: 30, emoji: "🔌" },
  { id: "fone", label: "Fone original", bonus: 20, emoji: "🎧" },
  { id: "nf", label: "Nota fiscal", bonus: 80, emoji: "🧾" },
];

export type Condition = (typeof conditionOptions)[number]["id"];
