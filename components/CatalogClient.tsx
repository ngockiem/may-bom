"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  SlidersHorizontal,
  RotateCcw,
  Search,
  SearchX,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import FadeImage from "@/components/FadeImage";
import CustomSelect, { SelectOption } from "@/components/CustomSelect";
import WarrantyBanner from "@/components/WarrantyBanner";
import { CATEGORIES, PRODUCTS, Product } from "@/lib/products";

const PAGE_SIZE = 6;

const CATEGORY_OPTIONS: SelectOption[] = CATEGORIES.map((c) => ({
  value: c.id,
  label: c.name,
  sublabel: c.subtitle,
  image: c.image,
  alt: c.alt,
}));

const VOLTAGE_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tất cả điện áp" },
  { value: "220V", label: "220V · 1 pha" },
  { value: "380V", label: "380V · 3 pha" },
];

const POWER_OPTIONS: SelectOption[] = [
  { value: "all", label: "Mọi công suất" },
  { value: "small", label: "Dưới 2.0 HP" },
  { value: "mid", label: "2.0 – 4.0 HP" },
  { value: "large", label: "Từ 5.0 HP trở lên" },
];

const PRICE_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tất cả mức giá" },
  { value: "under6", label: "Dưới 6 triệu" },
  { value: "6to10", label: "6 – 10 triệu" },
  { value: "over10", label: "Trên 10 triệu" },
];

const MOBILE_PILLS = [
  { id: "all", label: "Tất cả (12)" },
  { id: "gieng-khoan", label: "Giếng khoan" },
  { id: "tuoi-vuon", label: "Tưới vườn" },
  { id: "day-cao", label: "Đẩy cao" },
  { id: "thoat-lu", label: "Thoát lũ" },
  { id: "tu-moi", label: "Tự mồi" },
  { id: "phu-kien", label: "Tủ điện" },
];

export default function CatalogClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") || "all";

  const [cat, setCat] = useState<string>(
    CATEGORIES.some((c) => c.id === initialCat) ? initialCat : "all"
  );
  const [voltage, setVoltage] = useState("all");
  const [power, setPower] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<Record<string, number>>({});

  useEffect(() => {
    const paramCat = searchParams.get("cat");
    if (paramCat && CATEGORIES.some((c) => c.id === paramCat)) {
      setCat(paramCat);
      setCurrentPage(1);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (cat !== "all" && p.cat !== cat) return false;
      const matchesAnyVariant = p.variants.some((v) => {
        if (voltage !== "all" && v.voltage !== voltage) return false;
        if (power === "small" && v.hp >= 2.0) return false;
        if (power === "mid" && (v.hp < 2.0 || v.hp > 4.0)) return false;
        if (power === "large" && v.hp < 5.0) return false;
        if (priceRange === "under6" && v.price >= 6000000) return false;
        if (
          priceRange === "6to10" &&
          (v.price < 6000000 || v.price > 10000000)
        )
          return false;
        if (priceRange === "over10" && v.price <= 10000000) return false;
        return true;
      });
      if (!matchesAnyVariant) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.subtitle,
        p.id,
        ...p.variants.map((v) => `${v.code} ${v.label}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [cat, voltage, power, priceRange, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const resetFilters = () => {
    setCat("all");
    setVoltage("all");
    setPower("all");
    setPriceRange("all");
    setQuery("");
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    if (typeof window !== "undefined") {
      const el = document.getElementById("catalog-grid-anchor");
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -90, duration: 0.85 });
        } else {
          const y = el.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      }
    }
  };

  const getActiveVariantIndex = (p: Product) => {
    const manual = selectedVariant[p.id];
    if (typeof manual === "number" && p.variants[manual]) return manual;
    if (voltage !== "all") {
      const match = p.variants.findIndex((v) => v.voltage === voltage);
      if (match !== -1) return match;
    }
    return 0;
  };

  const hasActiveFilter =
    cat !== "all" ||
    voltage !== "all" ||
    power !== "all" ||
    priceRange !== "all" ||
    query.trim() !== "";

  return (
    <div className="max-w-[1320px] w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-md md:py-gutter-lg flex flex-col gap-section-sm md:gap-gutter-xl">
      {/* 1. Editorial Catalog Header */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
              Danh sách máy bơm tại cửa hàng
            </h1>
            <p className="font-body text-[14px] md:text-body-md text-ink-muted max-w-2xl">
              12 dòng máy chủ lực với các biến thể công suất chọn trực tiếp ngay
              trên thẻ sản phẩm, chạy thử thực tế trước khi giao.
            </p>
          </div>
          <span className="font-label text-label-sm text-ink-muted tabular-nums shrink-0">
            {filtered.length === 0
              ? "0 dòng máy phù hợp"
              : `Hiển thị ${startIdx + 1}–${Math.min(
                  startIdx + PAGE_SIZE,
                  filtered.length
                )} / ${filtered.length} dòng máy`}
          </span>
        </div>

        {/* Mobile Compact Search & Pills (matching pumpcatalogmobile.html) */}
        <div className="flex md:hidden flex-col gap-gutter-sm">
          <div className="relative">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Tìm mã máy hoặc nhu cầu..."
              aria-label="Tìm mã máy hoặc công suất"
              className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface border border-divider focus:border-primary focus:outline-none font-body text-[14px] text-ink placeholder:text-ink-muted transition-colors"
            />
          </div>
          <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-1">
            {MOBILE_PILLS.map((pill) => {
              const active = cat === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    setCat(pill.id);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-full font-label text-[12px] whitespace-nowrap shrink-0 border transition-colors ${
                    active
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface text-ink border-divider"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Comprehensive Multi-Filter Panel (matching pumpcatalogdesktop.html) */}
        <div className="bg-surface border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-2 text-ink">
              <SlidersHorizontal
                className="w-4 h-4 text-accent"
                aria-hidden="true"
              />
              <span className="font-title text-[14px] md:text-title-md">
                Bộ lọc chọn máy nhanh
              </span>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilter}
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-ink-muted hover:text-ink disabled:opacity-40 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đặt lại bộ lọc</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-sm md:gap-gutter-md items-end">
            <div className="hidden md:block sm:col-span-2 lg:col-span-4">
              <CustomSelect
                label="Danh mục nhu cầu"
                value={cat}
                options={CATEGORY_OPTIONS}
                onChange={(val) => {
                  setCat(val);
                  setCurrentPage(1);
                }}
                rich
              />
            </div>

            <div className="lg:col-span-2">
              <CustomSelect
                label="Nguồn điện"
                value={voltage}
                options={VOLTAGE_OPTIONS}
                onChange={(val) => {
                  setVoltage(val);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="lg:col-span-2">
              <CustomSelect
                label="Công suất (HP)"
                value={power}
                options={POWER_OPTIONS}
                onChange={(val) => {
                  setPower(val);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="lg:col-span-2">
              <CustomSelect
                label="Khoảng giá"
                value={priceRange}
                options={PRICE_OPTIONS}
                onChange={(val) => {
                  setPriceRange(val);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="hidden md:flex lg:col-span-2 flex-col gap-1.5">
              <label
                htmlFor="desktop-search-input"
                className="font-label text-label-sm text-ink-muted"
              >
                Tìm nhanh
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="desktop-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Mã máy, HP..."
                  aria-label="Tìm mã máy hoặc công suất"
                  className="w-full h-[52px] pl-9 pr-3 rounded-lg bg-surface-subtle hover:bg-surface focus:bg-surface border border-divider focus:border-primary focus:outline-none font-body text-[13px] text-ink placeholder:text-ink-muted transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full Store Machine Catalog Grid */}
      <section
        id="catalog-grid-anchor"
        aria-label="Danh sách sản phẩm"
        className="flex flex-col gap-gutter-lg"
      >
        {pageItems.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-sm sm:gap-gutter-md md:gap-gutter-lg items-stretch">
            {pageItems.map((p) => {
              const vIdx = getActiveVariantIndex(p);
              const v = p.variants[vIdx] ?? p.variants[0];
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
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
                        {v.code}
                      </span>
                      <span className="bg-surface text-accent border border-divider px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm">
                        Sẵn hàng
                      </span>
                    </div>
                  </Link>

                  <div className="p-3 sm:p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-2.5 md:gap-gutter-md">
                    <header className="flex flex-col gap-1">
                      <h2 className="font-headline text-[14px] leading-snug sm:text-[17px] md:text-headline-md text-ink tabular-nums">
                        <Link
                          href={`/san-pham/${p.id}`}
                          className="hover:text-accent transition-colors"
                        >
                          {p.title}
                        </Link>
                      </h2>
                      <p className="hidden sm:block font-body text-body-md text-ink-muted">
                        {p.subtitle}
                      </p>
                      <p className="block sm:hidden font-label text-[11px] text-ink-muted tabular-nums">
                        {v.skuShort} · {v.voltage}
                      </p>
                    </header>

                    {/* Inline Variant Selector Pills */}
                    <div className="flex flex-col gap-1.5">
                      <span className="hidden sm:block font-label text-label-sm text-ink-muted">
                        Chọn biến thể công suất
                      </span>
                      <div className="flex flex-wrap items-center gap-1 sm:gap-gutter-xs">
                        {p.variants.map((opt, idx) => {
                          const isSel = idx === vIdx;
                          return (
                            <button
                              key={opt.code}
                              type="button"
                              onClick={() =>
                                setSelectedVariant((prev) => ({
                                  ...prev,
                                  [p.id]: idx,
                                }))
                              }
                              className={`border px-2 sm:px-gutter-sm py-1 sm:py-gutter-xs rounded-full font-label text-[11px] sm:text-label-sm tabular-nums transition-colors duration-150 ${
                                isSel
                                  ? "bg-primary text-on-primary border-primary"
                                  : "bg-surface-subtle text-ink border-divider hover:border-outline-strong"
                              }`}
                            >
                              <span className="hidden sm:inline">{opt.label}</span>
                              <span className="inline sm:hidden">
                                {p.cat === "phu-kien"
                                  ? opt.voltage
                                  : `${opt.hp}HP`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:gap-gutter-sm py-2 sm:py-gutter-sm border-y border-divider">
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-[10px] sm:text-label-sm text-ink-muted truncate">
                          {p.spec1Label}
                        </span>
                        <span className="font-title text-[12px] sm:text-title-md text-ink tabular-nums">
                          {v.spec1}
                        </span>
                      </div>
                      <div className="flex flex-col border-l border-divider pl-2 sm:pl-gutter-sm min-w-0">
                        <span className="font-label text-[10px] sm:text-label-sm text-ink-muted truncate">
                          {p.spec2Label}
                        </span>
                        <span className="font-title text-[12px] sm:text-title-md text-ink tabular-nums">
                          {v.spec2}
                        </span>
                      </div>
                    </div>

                    <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-gutter-sm">
                      <div className="flex flex-col">
                        <span className="hidden md:block font-label text-label-sm text-ink-muted">
                          Giá tại cửa hàng
                        </span>
                        <span className="font-headline text-[15px] sm:text-[18px] md:text-headline-md font-semibold text-ink tabular-nums">
                          {v.priceText}
                        </span>
                      </div>
                      <Link
                        href={`/san-pham/${p.id}`}
                        className="inline-flex items-center justify-center gap-1 bg-accent text-on-accent hover:bg-accent-hover px-3 sm:px-gutter-md py-1.5 sm:py-gutter-sm rounded-full font-label text-[12px] sm:text-label-sm transition-colors duration-150 shrink-0"
                      >
                        <span className="hidden sm:inline">Xem chi tiết</span>
                        <span className="inline sm:hidden">Chi tiết</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </footer>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="bg-surface border border-divider rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <SearchX className="w-8 h-8 text-ink-muted" aria-hidden="true" />
            <h3 className="font-title text-title-md text-ink">
              Không tìm thấy dòng máy phù hợp
            </h3>
            <p className="font-body text-body-md text-ink-muted max-w-md">
              Thử chọn lại điện áp hoặc xóa từ khóa tìm kiếm để xem toàn bộ máy
              sẵn kho.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-gutter-xs bg-surface-subtle text-ink border border-divider hover:border-outline-strong px-gutter-md py-gutter-sm rounded-full font-label text-label-sm transition-colors"
            >
              Xem tất cả máy
            </button>
          </div>
        )}

        {/* Clean Pagination Bar */}
        {filtered.length > 0 && (
          <nav
            aria-label="Phân trang danh sách máy"
            className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-divider"
          >
            <span className="font-label text-label-sm text-ink-muted tabular-nums">
              Trang {safePage} / {totalPages} · {filtered.length} dòng máy
            </span>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => handlePageChange(safePage - 1)}
                className="inline-flex items-center gap-gutter-xs bg-surface text-ink border border-divider hover:border-outline-strong px-gutter-md py-gutter-sm rounded-full font-label text-label-sm disabled:opacity-40 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Trước</span>
              </button>
              <div className="flex items-center gap-gutter-xs">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => {
                    const active = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        aria-current={active ? "page" : undefined}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-9 h-9 rounded-full font-label text-label-sm tabular-nums border transition-colors ${
                          active
                            ? "bg-primary text-on-primary border-primary"
                            : "bg-surface text-ink border-divider hover:border-outline-strong"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                )}
              </div>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => handlePageChange(safePage + 1)}
                className="inline-flex items-center gap-gutter-xs bg-surface text-ink border border-divider hover:border-outline-strong px-gutter-md py-gutter-sm rounded-full font-label text-label-sm disabled:opacity-40 transition-colors"
              >
                <span>Sau</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
      </section>

      {/* 3. Store Quality & Warranty CTA Band */}
      <WarrantyBanner />
    </div>
  );
}
