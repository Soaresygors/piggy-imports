import Link from "next/link";
import Image from "next/image";

type TileProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  bg?: "white" | "dark" | "gray" | "navy";
  align?: "left" | "center";
  size?: "full" | "half";
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  children?: React.ReactNode;
};

export default function Tile({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = "",
  bg = "white",
  align = "center",
  size = "full",
  primaryCTA,
  secondaryCTA,
  children,
}: TileProps) {
  const bgMap = {
    white: "bg-white text-piggy-dark",
    dark: "bg-piggy-dark text-white",
    gray: "bg-piggy-gray text-piggy-dark",
    navy: "bg-piggy-navy text-white",
  };
  const linkColor = bg === "white" || bg === "gray" ? "text-piggy-navy" : "text-blue-300";
  const borderColor = bg === "white" || bg === "gray" ? "border-piggy-navy" : "border-white";

  return (
    <section
      className={`${bgMap[bg]} ${
        size === "half" ? "rounded-3xl" : ""
      } relative overflow-hidden`}
    >
      <div
        className={`flex flex-col ${
          align === "center" ? "items-center text-center" : "items-start text-left"
        } px-6 pt-14 pb-8 md:pt-20 md:pb-12`}
      >
        {eyebrow && (
          <p className="text-xs md:text-sm font-medium tracking-tight mb-2 opacity-80">
            {eyebrow}
          </p>
        )}
        <h2 className="headline text-4xl md:text-6xl leading-[1.05] mb-3 max-w-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="text-base md:text-xl mb-6 max-w-xl opacity-80">{subtitle}</p>
        )}
        {(primaryCTA || secondaryCTA) && (
          <div className="flex flex-wrap gap-x-6 gap-y-3 items-center mb-4">
            {primaryCTA && (
              <Link
                href={primaryCTA.href}
                className={`${linkColor} text-base font-normal hover:underline`}
              >
                {primaryCTA.label} ›
              </Link>
            )}
            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className={`${linkColor} bg-transparent border ${borderColor} px-5 py-1.5 rounded-full text-sm font-normal hover:opacity-80 transition`}
              >
                {secondaryCTA.label}
              </Link>
            )}
          </div>
        )}
        {children}
      </div>
      {image && (
        <div className="relative w-full h-[280px] md:h-[480px] flex items-end justify-center pb-8">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 768px) 100vw, 70vw"
            priority
          />
        </div>
      )}
    </section>
  );
}
