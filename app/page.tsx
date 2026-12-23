import Link from "next/link";
import { ArrowRight, Zap, Gauge, Truck } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";
import BrandMarquee from "@/components/BrandMarquee";
import HomeCatalogSection from "@/components/HomeCatalogSection";
import WarrantyBanner from "@/components/WarrantyBanner";
import FadeImage from "@/components/FadeImage";
import MotionReveal from "@/components/MotionReveal";
import { HOME_CATEGORIES } from "@/lib/products";

const COMMITMENTS = [
  {
    icon: Zap,
    title: "100% dây đồng 180°C",
    desc: "Hoàn tiền 200% nếu phát hiện pha nhôm. Chịu tải liên tục 12 giờ ngoài đồng ruộng.",
    image: "/images/featurecopperwinding.webp",
    alt: "Cuộn dây đồng chịu nhiệt 180 độ C trong động cơ bơm Tân Điền",
  },
  {
    icon: Gauge,
    title: "Chạy thử máy thực tế",
    desc: "Đo trực tiếp cột áp và lưu lượng trên bồn thử tại cửa hàng trước khi giao tận tay khách.",
    image: "/images/featurehydraulictest.webp",
    alt: "Đồng hồ đo áp lực và lưu lượng khi chạy thử máy tại cửa hàng",
  },
  {
    icon: Truck,
    title: "Giao chành xe toàn quốc",
    desc: "Gửi hàng trong ngày về ĐBSCL và Tây Nguyên, đầy đủ phụ tùng thay thế sẵn kho.",
    image: "/images/featurefactorydispatch.webp",
    alt: "Chi tiết mặt bích gang đúc và bu-lông chuẩn bị giao chành xe",
  },
];

export default function HomePage() {
  return (
    <div className="max-w-[1320px] w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-md md:py-gutter-lg flex flex-col gap-section-sm md:gap-section-lg">
      {/* 1. Asymmetric Bento Hero */}
      <HeroSlideshow />

      {/* 1b. Pump Brands Marquee */}
      <BrandMarquee />

      {/* 2. Category / Application Bento Row */}
      <MotionReveal>
        <section className="flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
            <h2 className="font-headline text-[22px] leading-[1.28] md:text-headline-lg text-ink text-balance">
              Chọn bơm theo nhu cầu thực tế
            </h2>
            <Link
              href="/danh-sach-may"
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm md:text-label-lg text-ink-muted hover:text-ink transition-colors duration-150"
            >
              <span>Xem danh sách máy</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm sm:gap-gutter-md">
            {HOME_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/danh-sach-may?cat=${cat.id}`}
                className="group bg-surface rounded-lg border border-divider hover:border-outline-strong p-2.5 sm:p-gutter-md flex flex-col justify-between gap-2.5 sm:gap-gutter-md transition-colors duration-150"
              >
                <div className="relative bg-surface-subtle rounded-md aspect-[4/3] overflow-hidden">
                  <FadeImage
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-[13px] sm:text-title-md text-ink truncate">
                      {cat.shortName === "Tủ điện"
                        ? "Cuộn đồng & tủ điện"
                        : cat.id === "gieng-khoan"
                        ? "Giếng khoan sâu"
                        : cat.id === "tuoi-vuon"
                        ? "Tưới nhỏ giọt vườn"
                        : "Thoát lũ & cấp ruộng"}
                    </span>
                    <span className="hidden sm:block font-label text-label-sm text-ink-muted tabular-nums truncate">
                      {cat.rangeLabel}
                    </span>
                  </div>
                  <span
                    className="inline-flex items-center justify-center bg-surface-subtle text-ink p-1.5 sm:p-gutter-sm rounded-full border border-divider group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary shrink-0 transition-colors duration-150"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* 3. Luxury Catalog Grid with Live Filter Pills */}
      <MotionReveal>
        <HomeCatalogSection />
      </MotionReveal>

      {/* 4. Store Quality & Warranty Commitment Band */}
      <MotionReveal>
        <WarrantyBanner />
      </MotionReveal>

      {/* 5. Standalone Editorial Commitment Cards */}
      <MotionReveal>
        <section
          aria-label="Cam kết bán hàng"
          className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md"
        >
          {COMMITMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group rounded-xl overflow-hidden bg-surface border border-divider hover:border-outline-strong flex flex-col transition-colors duration-150"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
                  <FadeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    className="absolute top-gutter-md left-gutter-md inline-flex items-center justify-center bg-surface text-accent p-gutter-sm rounded-full border border-divider"
                    aria-hidden="true"
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-ink">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-ink-muted">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </section>
      </MotionReveal>
    </div>
  );
}
