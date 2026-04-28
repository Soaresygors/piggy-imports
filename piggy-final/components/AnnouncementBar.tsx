export default function AnnouncementBar() {
  return (
    <div className="bg-piggy-dark text-white text-[11px] tracking-wide">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-center gap-6">
        <span className="flex items-center gap-1.5">
          <span className="text-piggy-gray/60">✦</span>
          Os melhores preços Apple do Brasil
        </span>
        <span className="hidden sm:inline text-white/40">·</span>
        <span className="hidden sm:inline">Frete grátis em todo Brasil</span>
        <span className="hidden md:inline text-white/40">·</span>
        <span className="hidden md:inline">12x sem juros</span>
      </div>
    </div>
  );
}
