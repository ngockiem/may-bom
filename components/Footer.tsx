import Link from "next/link";
import { STORE_INFO } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-divider mt-section-sm">
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-1.5">
          <span className="font-title text-[15px] md:text-title-md text-ink">
            {STORE_INFO.legalName}
          </span>
          <span className="font-label text-[13px] md:text-label-sm text-ink-muted tabular-nums">
            MST: {STORE_INFO.taxCode}
          </span>
          <span className="font-body text-[13px] md:text-body-md text-ink">
            Địa chỉ mới: {STORE_INFO.addressNew}
          </span>
          <span className="font-label text-[12px] md:text-label-sm text-ink-muted">
            Địa chỉ cũ: {STORE_INFO.addressOld}
          </span>
        </div>

        <div className="flex flex-col md:items-end gap-1.5 border-t border-divider pt-gutter-md md:border-t-0 md:pt-0">
          <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-1.5 font-label text-[13px] md:text-label-sm text-ink-muted mb-1">
            <Link href="/danh-sach-may" className="hover:text-ink transition-colors">
              Danh sách máy
            </Link>
            <Link href="/cua-hang" className="hover:text-ink transition-colors">
              Cửa hàng &amp; Bảo hành
            </Link>
          </div>
          <span className="font-body text-[13px] md:text-body-md text-ink tabular-nums">
            Hotline / Zalo:{" "}
            <a
              href={STORE_INFO.hotlineHref}
              className="font-medium hover:text-accent transition-colors"
            >
              {STORE_INFO.hotline}
            </a>
          </span>
          <a
            href={`mailto:${STORE_INFO.email}`}
            className="font-body text-[13px] md:text-body-md text-ink-muted hover:text-accent transition-colors w-fit"
          >
            Email: {STORE_INFO.email}
          </a>
          <span className="font-label text-[12px] md:text-label-sm text-ink-muted tabular-nums">
            Giờ mở cửa: {STORE_INFO.hours}
          </span>
          <span className="font-label text-[12px] md:text-label-sm text-ink-muted tabular-nums pt-0.5">
            © 2026 {STORE_INFO.brand}
          </span>
        </div>
      </div>
    </footer>
  );
}
