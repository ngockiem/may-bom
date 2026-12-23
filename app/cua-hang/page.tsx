import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  ExternalLink,
  Clock,
  Phone,
  ArrowRight,
  Navigation,
  Signpost,
  Truck,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import FadeImage from "@/components/FadeImage";
import FaqAccordion from "@/components/FaqAccordion";
import MotionReveal from "@/components/MotionReveal";
import { STORE_INFO } from "@/lib/products";

export const metadata: Metadata = {
  title: "Cửa hàng & Bảo hành",
  description:
    "Cửa hàng máy bơm nông nghiệp Tân Điền tại 248 Quốc lộ 13, Phường Dĩ An, TP. Hồ Chí Minh. Xem máy trực tiếp, chạy thử áp lực và bảo hành chính hãng 24 tháng.",
};

const PILLARS = [
  {
    icon: RefreshCw,
    title: "Đổi mới 1-1 trong 30 ngày",
    desc: "Đổi ngay máy mới nguyên thùng nếu phát sinh lỗi kỹ thuật từ nhà sản xuất trong 30 ngày đầu sử dụng.",
  },
  {
    icon: ShieldCheck,
    title: "Bảo hành chính hãng 24 tháng",
    desc: "Bảo hành động cơ dây đồng, tụ điện và phớt cơ khí trong 24 tháng. Kiểm tra và chạy thử lại áp lực miễn phí.",
  },
  {
    icon: Wrench,
    title: "Sửa chữa lấy liền & sẵn phụ tùng",
    desc: "Kho sẵn cánh bơm, phớt, bạc đạn và tụ đề chính hãng. Hỗ trợ cho mượn máy dự phòng nếu cần giữ máy lâu.",
  },
];

const WARRANTY_ROWS = [
  {
    label: "Hình thức tiếp nhận",
    value:
      "Mang trực tiếp tới 248 Quốc lộ 13 hoặc gửi chành xe về cửa hàng (kèm số điện thoại mua hàng).",
  },
  {
    label: "Thời gian xử lý",
    value:
      "Xử lý trong ngày (2 – 4 giờ) với lỗi tụ, phớt, bạc đạn; tối đa 48 giờ với bảo hành động cơ.",
  },
  {
    label: "Phạm vi bảo hành miễn phí",
    value:
      "Cháy cuộn dây do lỗi kỹ thuật, rò phớt bất thường, kẹt trục hoặc tụt áp không đạt thông số test.",
  },
  {
    label: "Hỗ trợ ngoài bảo hành",
    value:
      "Trường hợp chạy khô cạn nước, sét đánh hoặc đấu sai điện áp được hỗ trợ quấn dây đồng & thay linh kiện giá gốc.",
  },
];

export default function StoreInfoPage() {
  return (
    <div className="max-w-[1320px] w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-md md:py-gutter-lg flex flex-col gap-section-sm md:gap-section-lg">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <h1 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
            Cửa hàng &amp; Trung tâm bảo hành
          </h1>
          <p className="font-body text-[14px] md:text-body-lg text-ink-muted">
            Xem máy trực tiếp, chạy thử áp lực trên bồn và tiếp nhận bảo hành
            chính hãng ngay tại cửa hàng mặt tiền Quốc lộ 13.
          </p>
        </div>
        <a
          href={STORE_INFO.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-fit bg-surface text-ink border border-divider hover:border-outline-strong px-gutter-md py-gutter-sm rounded-full font-label text-label-sm transition-colors"
        >
          <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span>Mở Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
        </a>
      </section>

      {/* 1. Storefront Photo (7 cols) + Business Info Card (5 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-stretch">
        <div className="lg:col-span-7 relative aspect-[4/3] w-full self-center rounded-xl overflow-hidden bg-surface border border-divider">
          <FadeImage
            src="/images/storefrontshowroom.webp"
            alt="Mặt tiền cửa hàng máy bơm nông nghiệp Tân Điền tại 248 Quốc lộ 13"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
        </div>

        <div className="lg:col-span-5 bg-surface border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-accent font-semibold">
                Thông tin doanh nghiệp
              </span>
              <h2 className="font-headline text-headline-md text-ink">
                {STORE_INFO.legalName}
              </h2>
              <span className="font-label text-label-sm text-ink-muted tabular-nums">
                Mã số thuế: {STORE_INFO.taxCode}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-divider">
              <div className="flex items-start gap-gutter-sm">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-body-md text-ink font-medium">
                    Địa chỉ mới: {STORE_INFO.addressNew}
                  </span>
                  <span className="font-label text-label-sm text-ink-muted">
                    Địa chỉ cũ: {STORE_INFO.addressOld}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-body-md text-ink font-medium tabular-nums">
                    {STORE_INFO.hours}
                  </span>
                  <span className="font-label text-label-sm text-ink-muted">
                    Mở cửa xuyên trưa · Có chỗ đậu xe tải bốc hàng
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-body-md text-ink font-medium tabular-nums">
                    {STORE_INFO.hotline} · {STORE_INFO.email}
                  </span>
                  <span className="font-label text-label-sm text-ink-muted">
                    Hotline &amp; Zalo kỹ sư tư vấn chọn máy theo vườn
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
            <a
              href={STORE_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary hover:bg-accent px-gutter-lg py-2.5 rounded-full transition-colors duration-150"
            >
              <span className="flex flex-col leading-tight text-center">
                <span className="font-label text-[13px] md:text-[14px] font-semibold">
                  Gọi hoặc nhắn Zalo
                </span>
                <span className="font-label text-[11px] opacity-85 tabular-nums font-medium">
                  {STORE_INFO.hotline}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={STORE_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-gutter-xs bg-surface-subtle text-ink border border-divider hover:border-outline-strong px-gutter-lg py-gutter-md rounded-full font-label text-label-lg transition-colors duration-150"
            >
              <Navigation className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span>Chỉ đường qua Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. 2D Map & Directions Section */}
      <MotionReveal>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-stretch">
          <div className="lg:col-span-7 relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-subtle border border-divider">
            <FadeImage
              src="/images/storemap2d.webp"
              alt="Bản đồ 2D vị trí cửa hàng Tân Điền trên Quốc lộ 13, Phường Dĩ An"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 bg-surface-subtle border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-accent font-semibold">
                  Sơ đồ đường đi
                </span>
                <h2 className="font-headline text-headline-md text-ink">
                  Hướng dẫn ghé tiệm trên Quốc lộ 13
                </h2>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-surface border border-divider flex items-center justify-center text-accent shrink-0">
                    <Signpost className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-title text-title-md text-ink">
                      Cách Ngã tư 550 khoảng 600 m
                    </h3>
                    <p className="font-body text-body-md text-ink-muted">
                      Từ cầu vượt Linh Xuân đi thẳng Quốc lộ 13 hướng Bình Dương,
                      qua ngã tư 550 thấy biển hiệu Tân Điền bên tay phải.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="w-9 h-9 rounded-lg bg-surface border border-divider flex items-center justify-center text-accent shrink-0">
                    <Truck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-title text-title-md text-ink">
                      Đậu xe tải &amp; gửi chành xe trong ngày
                    </h3>
                    <p className="font-body text-body-md text-ink-muted">
                      Sân trước rộng 8 m thuận tiện xe bán tải, xe tải 2.5 tấn
                      lên xuống máy hoặc giao ra chành xe đi ĐBSCL và Tây Nguyên.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-divider rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-ink-muted">
                  Tọa độ Google Maps
                </span>
                <span className="font-title text-[13px] md:text-title-md text-ink tabular-nums truncate">
                  {STORE_INFO.coords}
                </span>
              </div>
              <a
                href={STORE_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 bg-primary text-on-primary hover:bg-accent px-gutter-md py-gutter-sm rounded-full font-label text-label-sm shrink-0 transition-colors"
              >
                <span>Mở bản đồ</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* 3. Warranty Policy & Service Section */}
      <MotionReveal>
        <section id="warranty" className="flex flex-col gap-gutter-lg scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-sm text-accent font-semibold">
                Cam kết hậu mãi tại cửa hàng
              </span>
              <h2 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
                Chính sách bảo hành &amp; đổi trả 24 tháng
              </h2>
              <p className="font-body text-body-md text-ink-muted">
                Mọi máy bơm bán ra đều lưu số serial, phiếu test áp lực và được
                xử lý bảo hành trực tiếp tại xưởng kỹ thuật của cửa hàng.
              </p>
            </div>
            <Link
              href="/danh-sach-may"
              className="inline-flex items-center gap-1.5 font-label text-label-sm md:text-label-lg text-ink hover:text-accent transition-colors shrink-0"
            >
              <span>Xem danh sách máy sẵn kho</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="bg-surface border border-divider rounded-xl p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <span className="w-10 h-10 rounded-full bg-surface-subtle border border-divider flex items-center justify-center text-accent">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-md text-ink">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-body-md text-ink-muted">
                    {pillar.desc}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="bg-surface border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-md text-ink">
              Quy trình &amp; điều kiện tiếp nhận bảo hành
            </h3>
            <div className="divide-y divide-divider border-t border-divider">
              {WARRANTY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-gutter-md"
                >
                  <span className="sm:col-span-4 font-label text-label-sm sm:text-body-md text-ink-muted">
                    {row.label}
                  </span>
                  <span className="sm:col-span-8 font-body text-body-md text-ink font-medium">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <FaqAccordion />
        </section>
      </MotionReveal>
    </div>
  );
}
