"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  ShieldCheck,
} from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { HERO_SLIDES, STORE_INFO } from "@/lib/products";

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (idx: number) => {
    setCurrent((idx + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section className="flex flex-col gap-gutter-sm md:grid md:grid-cols-12 md:gap-gutter-md md:items-stretch">
      {/* Left Main Hero Slideshow (8 cols desktop) */}
      <div
        id="hero-slideshow"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="md:col-span-8 relative rounded-xl overflow-hidden bg-ink min-h-[310px] sm:min-h-[390px] md:min-h-[520px] flex flex-col justify-end md:justify-between p-gutter-md md:p-gutter-xl group"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <FadeImage
              src={HERO_SLIDES[current].src}
              alt={HERO_SLIDES[current].alt}
              fill
              priority={current === 0}
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient scrim: mobile stays anchored to bottom ~35% so main subject shines; desktop matches design */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent md:from-ink/35 md:via-transparent md:to-ink/60 pointer-events-none"
          aria-hidden="true"
        />

        {/* Headline: compact bottom-left on mobile, top-left on desktop matching exact design */}
        <div className="relative z-10 flex items-end justify-between gap-3 md:items-start">
          <div className="max-w-[290px] sm:max-w-sm md:max-w-md">
            <h1 className="font-headline text-[21px] leading-[1.28] font-semibold md:text-headline-lg text-on-ink text-balance">
              Bài toán lớn.
              <br className="sm:hidden" /> Giải pháp bơm chuẩn xác.
            </h1>
          </div>

          {/* Mobile subtle prev/next dots at bottom-right */}
          <div
            className="flex md:hidden items-center gap-1.5 shrink-0 pb-1"
            role="tablist"
            aria-label="Chọn ảnh trình chiếu"
          >
            {HERO_SLIDES.map((_, idx) => {
              const active = idx === current;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-label={`Ảnh ${idx + 1}`}
                  aria-selected={active}
                  onClick={() => goTo(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active ? "w-5 bg-surface" : "w-1.5 bg-surface/55"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop Bottom Row: Arrows + Slide Indicators */}
        <div className="hidden md:flex relative z-10 items-center justify-between">
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Ảnh trước"
              className="w-9 h-9 rounded-full bg-ink/55 hover:bg-ink/80 text-on-ink border border-surface/20 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Ảnh tiếp theo"
              className="w-9 h-9 rounded-full bg-ink/55 hover:bg-ink/80 text-on-ink border border-surface/20 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <div
            className="flex items-center gap-gutter-xs"
            role="tablist"
            aria-label="Chọn ảnh trình chiếu"
          >
            {HERO_SLIDES.map((_, idx) => {
              const active = idx === current;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-label={`Ảnh ${idx + 1}`}
                  aria-selected={active}
                  onClick={() => goTo(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active ? "w-6 bg-surface" : "w-2 bg-surface/50 hover:bg-surface/80"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Primary Action Button matching landingmobile.html */}
      <Link
        href="/danh-sach-may"
        className="flex md:hidden w-full items-center justify-center gap-gutter-xs bg-accent text-on-accent hover:bg-accent-hover px-gutter-md py-gutter-sm rounded-full font-label text-[14px] font-medium transition-colors duration-150"
      >
        <span>Xem danh sách máy</span>
        <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
      </Link>

      {/* Right Vertical Bento Stack (4 cols desktop) */}
      <div className="md:col-span-4 flex flex-col gap-gutter-md">
        {/* Top Right Consultation & Quick Quote Card */}
        <div className="flex-1 rounded-xl bg-primary text-on-primary border border-outline-strong/20 p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs bg-surface/10 text-on-primary border border-surface/15 px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm">
              Tư vấn kỹ thuật
            </span>
            <Headphones
              className="w-5 h-5 text-on-primary/80 shrink-0"
              aria-hidden="true"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-primary">
              Chọn đúng công suất cho vườn
            </h2>
            <p className="font-body text-body-md text-on-primary/80">
              Gửi diện tích, độ dốc và số béc tưới — kỹ sư tính cột áp và báo
              giá qua Zalo trong 5 phút.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
            <a
              href={STORE_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-accent text-on-accent hover:bg-accent-hover px-gutter-md py-2 rounded-full transition-colors duration-150"
            >
              <span className="flex flex-col leading-tight text-left">
                <span className="font-label text-[13px] font-semibold">
                  Nhắn Zalo tư vấn
                </span>
                <span className="font-label text-[11px] opacity-90 tabular-nums font-medium">
                  {STORE_INFO.hotline}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <Link
              href="/cua-hang"
              className="font-label text-label-sm text-on-primary/85 hover:text-on-primary underline underline-offset-4 transition-colors duration-150"
            >
              Xem cửa hàng
            </Link>
          </div>
        </div>

        {/* Bottom Right Feature Card */}
        <div className="rounded-xl bg-surface-subtle border border-divider p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-ink">
              Chạy thử cột áp thực tế
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              Mỗi máy đều được cửa hàng chạy thử lưu lượng thực tế trước khi bàn
              giao cho khách.
            </p>
          </div>
          <div className="flex items-center justify-between gap-gutter-md">
            <Link
              href="/cua-hang#warranty"
              className="inline-flex items-center justify-center bg-surface text-ink hover:border-outline-strong px-gutter-md py-gutter-sm rounded-full border border-divider font-label text-label-sm transition-colors duration-150"
            >
              Tìm hiểu quy trình
            </Link>
            <ShieldCheck
              className="w-6 h-6 text-accent shrink-0"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
