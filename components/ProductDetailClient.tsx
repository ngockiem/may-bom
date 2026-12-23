"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Gauge,
  RefreshCw,
  MessageCircle,
  Phone,
  Wrench,
  Package,
} from "lucide-react";
import FadeImage from "@/components/FadeImage";
import WarrantyBanner from "@/components/WarrantyBanner";
import { Product, STORE_INFO, getProductById } from "@/lib/products";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [variantIdx, setVariantIdx] = useState(0);

  const activePhoto = product.gallery[galleryIdx] ?? product.gallery[0];
  const activeVar = product.variants[variantIdx] ?? product.variants[0];

  const relatedProducts = product.relatedIds
    .map((id) => getProductById(id))
    .filter((item): item is Product => Boolean(item));

  const goGallery = (next: number) => {
    setGalleryIdx((next + product.gallery.length) % product.gallery.length);
  };

  return (
    <div className="max-w-[1320px] w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-md md:py-gutter-lg pb-24 lg:pb-gutter-lg flex flex-col gap-section-sm md:gap-gutter-xl">
      {/* Breadcrumb & Back Action */}
      <nav
        aria-label="Đường dẫn"
        className="flex flex-wrap items-center justify-between gap-gutter-sm text-ink-muted font-label text-label-sm"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <Link href="/" className="hover:text-ink transition-colors">
            Trang chủ
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/danh-sach-may"
            className="hover:text-ink transition-colors"
          >
            Danh sách máy
          </Link>
          <span aria-hidden="true" className="hidden sm:inline">
            /
          </span>
          <span className="hidden sm:inline text-ink truncate max-w-[300px]">
            {product.title}
          </span>
        </div>

        <Link
          href="/danh-sach-may"
          className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại danh sách</span>
        </Link>
      </nav>

      {/* Full-Width Product Title Header */}
      <section className="flex flex-col gap-gutter-xs">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="inline-flex items-center bg-surface text-accent border border-divider px-gutter-sm py-1 rounded-full font-label text-label-sm">
            {product.catBadge}
          </span>
          <span className="font-label text-label-sm text-ink-muted tabular-nums">
            Mã: <strong className="text-ink font-semibold">{activeVar.code}</strong>
          </span>
        </div>
        <h1 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink tabular-nums text-balance">
          {product.title}
        </h1>
        <p className="font-body text-[14px] md:text-body-lg text-ink-muted max-w-3xl">
          {product.subtitle}
        </p>
      </section>

      {/* 1. Product Hero: 5-Photo Real-World Gallery (7 cols) + Purchase & Variant Panel (5 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-start">
        {/* Left Column: Gallery (no badges/pills over main image per productdetailspecs.md) */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-sm md:gap-gutter-md">
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-surface-subtle border border-divider">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePhoto.src + galleryIdx}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <FadeImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  priority={galleryIdx === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => goGallery(galleryIdx - 1)}
              aria-label="Ảnh trước"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 hover:bg-surface text-ink border border-divider flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goGallery(galleryIdx + 1)}
              aria-label="Ảnh tiếp theo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 hover:bg-surface text-ink border border-divider flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 5-Thumbnail Strip */}
          <div className="grid grid-cols-5 gap-2 sm:gap-gutter-sm">
            {product.gallery.map((photo, idx) => {
              const active = idx === galleryIdx;
              return (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  onClick={() => setGalleryIdx(idx)}
                  aria-label={`Xem ảnh ${photo.label}`}
                  aria-current={active ? "true" : undefined}
                  className={`flex flex-col gap-1.5 rounded-lg p-1 bg-surface text-left transition-colors ${
                    active
                      ? "border-2 border-primary"
                      : "border border-divider hover:border-outline-strong"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full rounded-md overflow-hidden bg-surface-subtle">
                    <FadeImage
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </div>
                  <span
                    className={`font-label text-[10px] sm:text-[11px] truncate text-center ${
                      active ? "text-ink font-semibold" : "text-ink-muted"
                    }`}
                  >
                    <span className="hidden sm:inline">{photo.label}</span>
                    <span className="inline sm:hidden">{photo.mobileLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Variant Selection, Key Specs & Primary Action */}
        <div className="lg:col-span-5 bg-surface border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          {/* Price Block */}
          <div className="flex flex-col items-start gap-1 pb-gutter-md border-b border-divider">
            <span className="font-label text-label-sm text-ink-muted">
              Giá bán tại cửa hàng
            </span>
            <span className="font-headline text-[28px] md:text-[32px] leading-tight font-semibold text-ink tabular-nums break-words">
              {activeVar.priceText}
            </span>
            <span className="font-label text-[12px] text-ink-muted">
              Đã gồm VAT &amp; phụ kiện
            </span>
          </div>

          {/* Variant Selector */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-ink-muted">
              Chọn công suất &amp; nguồn điện
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {product.variants.map((v, idx) => {
                const active = idx === variantIdx;
                return (
                  <button
                    key={v.code}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    className={`px-gutter-md py-gutter-sm rounded-lg font-label text-label-sm tabular-nums border transition-colors duration-150 ${
                      active
                        ? "bg-primary text-on-primary border-primary"
                        : "bg-surface-subtle text-ink border-divider hover:border-outline-strong"
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2x2 Key Specs Snapshot */}
          <div className="grid grid-cols-2 gap-gutter-sm bg-surface-subtle border border-divider rounded-lg p-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-ink-muted">
                {product.spec1Label}
              </span>
              <span className="font-title text-title-md text-ink tabular-nums">
                {activeVar.spec1}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 border-l border-divider pl-gutter-sm">
              <span className="font-label text-label-sm text-ink-muted">
                {product.spec2Label}
              </span>
              <span className="font-title text-title-md text-ink tabular-nums">
                {activeVar.spec2}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 pt-gutter-sm border-t border-divider">
              <span className="font-label text-label-sm text-ink-muted">
                {product.pipeLabel}
              </span>
              <span className="font-title text-[14px] md:text-title-md text-ink tabular-nums">
                {activeVar.pipeSize}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 pt-gutter-sm border-t border-l border-divider pl-gutter-sm">
              <span className="font-label text-label-sm text-ink-muted">
                {product.currentLabel}
              </span>
              <span className="font-title text-[14px] md:text-title-md text-ink tabular-nums">
                {activeVar.current}
              </span>
            </div>
          </div>

          {/* Primary & Secondary CTA Buttons */}
          <div className="flex flex-col gap-gutter-sm">
            <a
              href={STORE_INFO.hotlineHref}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary hover:bg-accent px-gutter-lg py-2.5 rounded-full transition-colors duration-150"
            >
              <span className="flex flex-col leading-tight text-center">
                <span className="font-label text-[13px] md:text-[14px] font-semibold">
                  Đặt giữ máy &amp; Chạy thử
                </span>
                <span className="font-label text-[11px] opacity-85 tabular-nums font-medium">
                  {STORE_INFO.hotline}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={STORE_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-gutter-sm bg-surface-subtle text-ink hover:bg-surface border border-divider hover:border-outline-strong px-gutter-lg py-gutter-md rounded-full font-label text-label-lg transition-colors duration-150"
            >
              <MessageCircle
                className="w-4 h-4 text-accent shrink-0"
                aria-hidden="true"
              />
              <span>Nhắn Zalo kỹ sư tính đường ống vườn</span>
            </a>
          </div>

          {/* Micro Commitments List */}
          <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-divider font-body text-body-md text-ink-muted">
            <li className="flex items-start gap-2.5">
              <BadgeCheck
                className="w-4 h-4 text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>100% dây đồng chịu nhiệt 180°C, chạy êm 12 giờ liên tục</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Gauge
                className="w-4 h-4 text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Chạy thử bồn đo áp thực tế tại tiệm trước khi giao</span>
            </li>
            <li className="flex items-start gap-2.5">
              <RefreshCw
                className="w-4 h-4 text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Đổi mới 1-1 trong 30 ngày · Bảo hành 24 tháng</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Detailed Spec Table (7 cols) & Field Installation Advice (5 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-stretch">
        <div className="lg:col-span-7 bg-surface border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-headline-md text-ink">
              Thông số kỹ thuật chi tiết
            </h2>
            <span className="font-label text-label-sm text-ink-muted tabular-nums">
              Phiên bản {activeVar.skuShort}
            </span>
          </div>

          <div className="divide-y divide-divider border-t border-divider">
            {[
              { k: "Công suất động cơ", v: `${activeVar.hp} HP (${activeVar.kw})` },
              { k: "Nguồn điện / Tốc độ", v: activeVar.voltageFull },
              {
                k: `${product.spec1Label} & ${product.spec2Label}`,
                v: `${activeVar.spec1} · ${activeVar.spec2}`,
              },
              { k: product.pipeLabel, v: activeVar.pipeSize },
              { k: "Vật liệu buồng & cánh", v: product.materialSummary },
              { k: "Trục & cơ cấu bảo vệ", v: product.shaftAndSeal },
              { k: "Tiêu chuẩn động cơ", v: product.motorStandard },
              { k: "Trọng lượng khô", v: activeVar.weight },
              { k: "Bảo hành chính hãng", v: product.warrantyNote },
            ].map((row) => (
              <div
                key={row.k}
                className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-gutter-md text-body-md"
              >
                <span className="sm:col-span-5 text-ink-muted font-label text-label-sm sm:text-body-md">
                  {row.k}
                </span>
                <span className="sm:col-span-7 text-ink font-medium tabular-nums">
                  {row.v}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Field Installation Advice */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="flex-1 bg-surface-subtle border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg bg-surface border border-divider flex items-center justify-center text-accent shrink-0">
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <h2 className="font-headline text-headline-md text-ink">
                    Gợi ý lắp đặt thực tế
                  </h2>
                  <span className="font-label text-label-sm text-ink-muted">
                    Kinh nghiệm từ kỹ sư cửa hàng
                  </span>
                </div>
              </div>
              <p className="font-body text-body-lg text-ink leading-relaxed">
                {product.engineerAdvice}
              </p>
            </div>

            <div className="bg-surface border border-divider rounded-lg p-gutter-md flex items-start gap-gutter-sm">
              <Package
                className="w-5 h-5 text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-ink-muted">
                  Phụ kiện đi kèm theo thùng
                </span>
                <span className="font-body text-body-md text-ink font-medium">
                  {product.accessories}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Related Machines */}
      <section className="flex flex-col gap-gutter-md md:gap-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
              Máy cùng nhu cầu tại cửa hàng
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              Các dòng máy sẵn kho phù hợp tưới vườn, đẩy đồi hoặc bảo vệ động
              cơ.
            </p>
          </div>
          <Link
            href="/danh-sach-may"
            className="inline-flex items-center gap-1 font-label text-label-sm md:text-label-lg text-ink-muted hover:text-ink transition-colors"
          >
            <span>Xem tất cả 12 dòng máy</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          {relatedProducts.map((rel) => {
            const relVar = rel.variants[0];
            return (
              <article
                key={rel.id}
                className="group bg-surface border border-divider hover:border-outline-strong rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150"
              >
                <Link
                  href={`/san-pham/${rel.id}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle border-b border-divider block"
                >
                  <FadeImage
                    src={rel.image}
                    alt={rel.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-surface text-ink border border-divider px-2.5 py-1 rounded-full font-label text-[11px] tabular-nums">
                    {relVar.code}
                  </span>
                </Link>
                <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-ink">
                      <Link
                        href={`/san-pham/${rel.id}`}
                        className="hover:text-accent transition-colors"
                      >
                        {rel.title}
                      </Link>
                    </h3>
                    <p className="font-body text-body-md text-ink-muted line-clamp-2">
                      {rel.shortDesc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-divider">
                    <span className="font-headline text-title-md font-semibold text-ink tabular-nums">
                      {relVar.priceText}
                    </span>
                    <Link
                      href={`/san-pham/${rel.id}`}
                      className="inline-flex items-center gap-1 font-label text-label-sm text-accent hover:text-primary transition-colors"
                    >
                      <span>Xem máy</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Warranty CTA Banner */}
      <WarrantyBanner />

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-divider px-gutter-md py-2.5 flex items-center justify-between gap-gutter-sm">
        <div className="flex flex-col min-w-0">
          <span className="font-label text-[11px] text-ink-muted truncate tabular-nums">
            {activeVar.skuShort} · {activeVar.voltage}
          </span>
          <span className="font-headline text-[16px] font-bold text-ink tabular-nums">
            {activeVar.priceText}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={STORE_INFO.hotlineHref}
            aria-label="Gọi kỹ sư tư vấn"
            className="w-10 h-10 rounded-full bg-surface-subtle border border-divider flex items-center justify-center text-ink"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={STORE_INFO.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-accent text-on-accent px-4 py-2.5 rounded-full font-label text-[13px] font-semibold"
          >
            <span>Nhắn Zalo giữ máy</span>
          </a>
        </div>
      </div>
    </div>
  );
}
