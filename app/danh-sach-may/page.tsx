import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogClient from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Danh sách máy bơm",
  description:
    "12 dòng máy bơm nông nghiệp chủ lực tại Tân Điền: giếng khoan sâu, ly tâm tưới béc, đa tầng cánh đẩy đồi, thoát lũ, tự mồi và tủ bảo vệ mất pha.",
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1320px] w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg">
          <div className="h-8 w-64 rounded-md bg-surface-subtle" />
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
