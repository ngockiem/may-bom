import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { STORE_INFO } from "@/lib/products";

export default function WarrantyBanner() {
  return (
    <section
      id="warranty"
      className="relative rounded-xl overflow-hidden bg-surface-warm text-on-surface-warm border border-divider p-gutter-lg md:p-gutter-xl min-h-[260px] md:min-h-[280px] flex items-center"
    >
      <FadeImage
        src="/images/warrantyctashowroom.webp"
        alt="Khu trưng bày máy bơm nông nghiệp chính hãng tại cửa hàng Tân Điền"
        fill
        sizes="(max-width: 768px) 100vw, 1320px"
        className="object-cover object-right opacity-95"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-surface-warm via-surface-warm/92 md:via-surface-warm/85 to-surface-warm/40 md:to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col gap-gutter-md md:gap-gutter-lg max-w-2xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs w-fit bg-surface text-ink px-gutter-md py-gutter-xs rounded-full border border-divider font-label text-label-sm">
            Bảo hành chính hãng tại cửa hàng
          </span>
          <h2 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
            Cam kết chính hãng &amp; Bảo hành 24 tháng
          </h2>
          <p className="font-body text-[14px] md:text-body-lg text-ink max-w-xl">
            Mỗi máy bơm bán ra tại cửa hàng đều được chạy thử áp lực thực tế,
            đổi mới 1-1 trong 30 ngày và bảo hành chính hãng 24 tháng.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <a
            href={STORE_INFO.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary hover:bg-accent px-gutter-lg py-2.5 rounded-full transition-colors duration-150"
          >
            <span className="flex flex-col leading-tight text-left">
              <span className="font-label text-[13px] md:text-[14px] font-semibold">
                Nhắn Zalo cửa hàng
              </span>
              <span className="font-label text-[11px] opacity-85 tabular-nums font-medium">
                {STORE_INFO.hotline}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          <Link
            href="/cua-hang"
            className="inline-flex items-center justify-center bg-surface text-ink hover:bg-surface-subtle px-gutter-lg py-gutter-md rounded-full border border-divider hover:border-outline-strong font-label text-[13px] md:text-label-lg transition-colors duration-150"
          >
            Xem cửa hàng &amp; bảo hành
          </Link>
        </div>
      </div>
    </section>
  );
}
