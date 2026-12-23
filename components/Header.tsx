"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Phone,
  Menu,
  X,
  Home,
  LayoutGrid,
  Store,
  ArrowRight,
  MapPin,
  Clock,
} from "lucide-react";
import { STORE_INFO } from "@/lib/products";

function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M4 7.5H17.5V11H12.5V24.5H9V11H4V7.5Z" fill="#14211D" />
      <path
        d="M15.5 11.5H20.5C25.2 11.5 28 14.2 28 18C28 21.8 25.2 24.5 20.5 24.5H15.5V11.5ZM19 14.8V21.2H20.4C23.1 21.2 24.4 19.9 24.4 18C24.4 16.1 23.1 14.8 20.4 14.8H19Z"
        fill="#1E5B3A"
      />
    </svg>
  );
}

const NAV_ITEMS = [
  { href: "/", label: "Trang chủ", icon: Home, match: (p: string) => p === "/" },
  {
    href: "/danh-sach-may",
    label: "Danh sách máy",
    icon: LayoutGrid,
    match: (p: string) =>
      p.startsWith("/danh-sach-may") || p.startsWith("/san-pham"),
  },
  {
    href: "/cua-hang",
    label: "Cửa hàng & Bảo hành",
    icon: Store,
    match: (p: string) => p.startsWith("/cua-hang"),
  },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 w-full bg-surface border-b border-divider">
        <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm md:py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-gutter-sm group min-w-0 shrink-0"
          >
            <div className="w-9 h-9 md:w-11 md:h-11 rounded-lg bg-surface-subtle border border-divider group-hover:border-outline-strong flex items-center justify-center shrink-0 transition-colors duration-150">
              <div className="hidden md:flex">
                <BrandMark size={30} />
              </div>
              <div className="flex md:hidden">
                <BrandMark size={24} />
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-[16px] md:text-headline-md leading-tight font-bold md:font-semibold text-ink tracking-tight whitespace-nowrap">
                {STORE_INFO.brand}
              </span>
              <span className="hidden md:block font-label text-label-sm text-ink-muted whitespace-nowrap">
                Cửa hàng máy bơm nông nghiệp · Chính hãng
              </span>
              <span className="block md:hidden font-label text-[11px] leading-tight text-ink-muted truncate">
                Máy bơm nông nghiệp
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Điều hướng chính" className="hidden lg:block">
            <ul className="flex items-center gap-gutter-xl">
              {NAV_ITEMS.map((item) => {
                const active = item.match(pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                        active
                          ? "text-ink"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-gutter-md shrink-0">
            <a
              href={STORE_INFO.hotlineHref}
              className="font-label text-label-sm text-ink-muted hover:text-ink tabular-nums whitespace-nowrap transition-colors duration-150"
            >
              {STORE_INFO.hotline}
            </a>
            <Link
              href="/cua-hang"
              className="inline-flex items-center justify-center bg-primary text-on-primary hover:bg-accent px-gutter-md py-gutter-sm rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-150"
            >
              Liên hệ
            </Link>
          </div>

          {/* Mobile / Tablet Right Actions */}
          <div className="flex lg:hidden items-center gap-gutter-xs shrink-0">
            <a
              href={STORE_INFO.hotlineHref}
              className="inline-flex items-center gap-1 bg-primary text-on-primary hover:bg-accent px-2.5 py-1.5 rounded-full font-label text-[12px] tabular-nums whitespace-nowrap transition-colors duration-150"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{STORE_INFO.hotline}</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Mở menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-panel"
              className="w-9 h-9 rounded-lg bg-surface-subtle border border-divider flex items-center justify-center text-ink hover:border-outline-strong transition-colors duration-150 shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Slide-Over Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-primary/40 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="mobile-panel"
              id="mobile-menu-panel"
              aria-label="Menu điều hướng di động"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[300px] max-w-[86vw] bg-surface border-l border-divider flex flex-col justify-between p-gutter-md lg:hidden"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-divider">
                  <div className="flex items-center gap-gutter-xs">
                    <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-divider flex items-center justify-center">
                      <BrandMark size={20} />
                    </div>
                    <span className="font-headline text-[15px] font-bold text-ink tracking-tight">
                      {STORE_INFO.brand}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Đóng menu"
                    className="w-8 h-8 rounded-lg bg-surface-subtle border border-divider flex items-center justify-center text-ink hover:border-outline-strong transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Liên kết di động" className="flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = item.match(pathname);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-lg font-label text-[14px] transition-colors ${
                          active
                            ? "bg-surface-subtle border border-divider text-ink font-semibold"
                            : "text-ink-muted hover:text-ink hover:bg-surface-subtle/60 border border-transparent"
                        }`}
                      >
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 ${
                            active ? "text-accent" : "text-ink-muted"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-divider">
                <div className="flex flex-col gap-1.5 text-[12px] text-ink-muted">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{STORE_INFO.addressNewShort}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{STORE_INFO.hours}</span>
                  </div>
                </div>
                <a
                  href={STORE_INFO.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-accent text-on-accent hover:bg-accent-hover px-gutter-md py-2 rounded-full transition-colors"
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
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
