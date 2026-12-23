import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { PRODUCTS, getProductById } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Không tìm thấy sản phẩm" };
  return {
    title: product.title,
    description: `${product.subtitle}. Giá từ ${product.variants[0].priceText}. Bảo hành chính hãng 24 tháng tại Tân Điền.`,
    openGraph: {
      title: `${product.title} — Tân Điền`,
      description: product.subtitle,
      images: [{ url: product.image, alt: product.alt }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
