import { BRANDS } from "@/lib/products";

export default function BrandMarquee() {
  return (
    <section
      aria-label="Thương hiệu máy bơm phân phối"
      className="rounded-xl bg-surface border border-divider px-gutter-md md:px-gutter-lg py-gutter-sm md:py-gutter-md flex flex-col md:flex-row md:items-center gap-gutter-sm md:gap-gutter-md overflow-hidden"
    >
      <div className="flex items-center gap-gutter-xs shrink-0">
        <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
        <span className="font-label text-[11px] md:text-label-sm text-ink-muted uppercase tracking-wider">
          Thương hiệu phân phối
        </span>
      </div>
      <div className="marquee-wrap flex-1 overflow-hidden">
        <div className="animate-brand-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-gutter-sm pr-gutter-sm"
            >
              {BRANDS.map((brand) => (
                <span
                  key={`${dup}-${brand}`}
                  className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-surface-subtle border border-divider font-headline text-[12px] md:text-label-lg text-ink tracking-wide shrink-0"
                >
                  {brand}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
