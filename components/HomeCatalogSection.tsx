"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { CategoryId, PRODUCTS } from "@/lib/products";

const FILTER_TABS: { id: "all" | CategoryId; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "gieng-khoan", label: "Giếng khoan" },
  { id: "tuoi-vuon", label: "Tưới vườn" },
  { id: "thoat-lu", label: "Thoát lũ" },
];

export default function HomeCatalogSection() {
  const [activeCat, setActiveCat] = useState<"all" | CategoryId>("all");

  const homeProducts =
    activeCat === "all"
      ? PRODUCTS.filter((p) => p.featuredOnHome)
      : PRODUCTS.filter((p) => p.cat === activeCat);

  return (
    <section id="catalog" className="flex flex-col gap-gutter-md md:gap-gutter-lg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
            Sản phẩm sẵn có tại cửa hàng
          </h2>
          <p className="font-body text-body-md text-ink-muted">
            Máy mới 100% nguyên kiện, giao chành xe trong ngày toàn quốc.
          </p>
        </div>

        {/* Clean Category Filter Pills */}
        <div
          className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-1 md:pb-0"
          role="tablist"
          aria-label="Lọc nhanh sản phẩm"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCat(tab.id)}
                className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-sm whitespace-nowrap shrink-0 border transition-colors duration-150 ${
                  active
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface text-ink border-divider hover:border-outline-strong"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid: 2-col compact on mobile matching landingmobile.html, 3-col luxury on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter-sm sm:gap-gutter-md md:gap-gutter-lg items-stretch">
        {homeProducts.map((p) => {
          const defaultVar = p.id === "td-200c" ? p.variants[1] : p.id === "td-300m" ? p.variants[1] : p.id === "td-550f" ? p.variants[1] : p.id === "td-150p" ? p.variants[1] : p.variants[0];
          return (
            <motion.article
              layout
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-surface text-on-surface border border-divider hover:border-outline-strong rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150"
            >
              <Link
                href={`/san-pham/${p.id}`}
                className="relative bg-surface-subtle aspect-[4/3] overflow-hidden border-b border-divider block"
              >
                <FadeImage
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="hidden sm:flex absolute top-gutter-md inset-x-gutter-md items-center justify-between gap-gutter-sm pointer-events-none">
                  <span className="bg-surface text-ink border border-divider px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm tabular-nums">
                    {defaultVar.code}
                  </span>
                  <span className="bg-surface text-accent border border-divider px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm">
                    Sẵn hàng
                  </span>
                </div>
              </Link>

              <div className="p-3 sm:p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-2.5 md:gap-gutter-md">
                <header className="flex flex-col gap-1">
                  <h3 className="font-headline text-[14px] leading-snug sm:text-[16px] md:text-headline-md text-ink tabular-nums">
                    <Link
                      href={`/san-pham/${p.id}`}
                      className="hover:text-accent transition-colors"
                    >
                      <span className="hidden md:inline">{p.shortTitle}</span>
                      <span className="inline md:hidden">
                        {p.title.replace(" 4 inch", "").replace(" đầu gang", "").replace(" họng lớn", "").replace(" đẩy đồi", "")}
                      </span>
                    </Link>
                  </h3>
                  <p className="hidden sm:block font-body text-body-md text-ink-muted">
                    {p.shortDesc}
                  </p>
                  <p className="block sm:hidden font-label text-[11px] text-ink-muted tabular-nums">
                    {defaultVar.hp} HP · {defaultVar.spec1} · {defaultVar.spec2}
                  </p>
                </header>

                <div className="hidden sm:grid grid-cols-2 gap-gutter-sm py-gutter-sm border-y border-divider">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-ink-muted">
                      {p.spec1Label}
                    </span>
                    <span className="font-title text-title-md text-ink tabular-nums">
                      {defaultVar.spec1}
                    </span>
                  </div>
                  <div className="flex flex-col border-l border-divider pl-gutter-sm">
                    <span className="font-label text-label-sm text-ink-muted">
                      {p.spec2Label}
                    </span>
                    <span className="font-title text-title-md text-ink tabular-nums">
                      {defaultVar.spec2}
                    </span>
                  </div>
                </div>

                <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-gutter-sm pt-1 sm:pt-0">
                  <div className="flex flex-col">
                    <span className="hidden md:block font-label text-label-sm text-ink-muted">
                      Giá tại cửa hàng
                    </span>
                    <span className="font-headline text-[15px] sm:text-[18px] md:text-headline-md font-semibold text-ink tabular-nums">
                      {defaultVar.priceText}
                    </span>
                  </div>
                  <Link
                    href={`/san-pham/${p.id}`}
                    className="inline-flex items-center justify-center gap-1 bg-surface-subtle text-ink border border-divider hover:bg-accent hover:text-on-accent hover:border-accent sm:bg-accent sm:text-on-accent sm:hover:bg-accent-hover sm:border-transparent px-3 sm:px-gutter-md py-1.5 sm:py-gutter-sm rounded-full font-label text-[12px] sm:text-label-sm transition-colors duration-150 shrink-0"
                  >
                    <span className="hidden sm:inline">Đặt mua</span>
                    <span className="inline sm:hidden">Xem chi tiết</span>
                    <ArrowRight className="hidden sm:block w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </footer>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="flex justify-center pt-gutter-xs">
        <Link
          href="/danh-sach-may"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-surface text-ink border border-divider hover:border-outline-strong px-gutter-xl py-gutter-md rounded-full font-label text-label-lg transition-colors duration-150"
        >
          <span>Xem tất cả sản phẩm</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
