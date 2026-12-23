import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-[720px] w-full mx-auto px-gutter-md md:px-gutter-xl py-section-lg flex flex-col items-center text-center gap-gutter-md">
      <span className="font-headline text-display-lg text-ink tabular-nums">
        404
      </span>
      <h1 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
        Không tìm thấy trang bạn yêu cầu
      </h1>
      <p className="font-body text-body-lg text-ink-muted max-w-md">
        Đường dẫn có thể đã thay đổi hoặc sản phẩm không còn tồn tại. Vui lòng
        quay về trang chủ hoặc xem toàn bộ 12 dòng máy sẵn kho.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary hover:bg-accent px-gutter-lg py-gutter-md rounded-full font-label text-label-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Về trang chủ</span>
        </Link>
        <Link
          href="/danh-sach-may"
          className="inline-flex items-center gap-gutter-xs bg-surface text-ink border border-divider hover:border-outline-strong px-gutter-lg py-gutter-md rounded-full font-label text-label-lg transition-colors"
        >
          <span>Xem danh sách máy</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
