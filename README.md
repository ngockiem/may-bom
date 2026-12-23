# Tân Điền — Bơm Nước Nông Nghiệp Cao Cấp

> **Lưu ý:** Đây là **trang web mẫu (demo)** — toàn bộ nội dung chỉ mang tính minh họa và là sản phẩm của **[NK làm web](https://nklamweb.com)**.  
> Địa chỉ bản demo: **[https://may-bom.nklamweb.com](https://may-bom.nklamweb.com)**

## 1. Tổng quan dự án

Website trưng bày và bán hàng máy bơm nước nông nghiệp **Tân Điền Hydro** được xây dựng theo phong cách hiện đại tối giản (Luxury Industrial), ưu tiên tốc độ tải trang, hình ảnh sắc nét và trải nghiệm mượt mà trên cả máy tính lẫn điện thoại.

## 2. Các trang & tính năng chính

- **Trang chủ (`/`):**
  - Hero bento kèm slideshow tự động, thẻ tư vấn kỹ thuật Zalo và thẻ cam kết chạy thử áp lực thực tế.
  - Dải thương hiệu phân phối chạy ngang mượt mà (`PENTAX`, `EBARA`, `WILO`, `TSURUMI`, `GRUNDFOS`, `FRANKLIN`, `PANASONIC`, `MARO`, `LUCKY PRO`, `APP`).
  - Lối tắt chọn bơm theo 4 nhu cầu thực tế và lưới sản phẩm nổi bật có bộ lọc nhanh.
  - Banner bảo hành chính hãng 24 tháng và 3 thẻ cam kết bán hàng.
- **Danh sách máy bơm (`/danh-sach-may`):**
  - Đầy đủ 12 dòng máy chủ lực (giếng khoan sâu, tưới béc vườn, đẩy cao đồi dốc, thoát lũ, tự mồi, tủ điện & phụ kiện).
  - Bộ lọc đa tiêu chí: selectbox danh mục kèm ảnh minh họa, điện áp (`220V` / `380V`), công suất (`HP`), khoảng giá và ô tìm kiếm tức thời (desktop & mobile).
  - Chọn biến thể công suất ngay trên thẻ sản phẩm để cập nhật tức thì mã SKU, thông số cột áp/lưu lượng và giá bán.
  - Phân trang mượt mà, tự cuộn lên đầu danh sách.
- **Chi tiết sản phẩm (`/san-pham/[id]`):**
  - Xuất tĩnh đầy đủ cả 12 trang chi tiết bằng `generateStaticParams`.
  - Bộ ảnh gallery 5 góc chụp thực tế (ưu tiên ảnh nguyên bộ đầu tiên, hỗ trợ mũi tên và thumbnail).
  - Bảng chọn biến thể công suất/điện áp đồng bộ giá, thông số nổi bật và bảng thông số kỹ thuật chi tiết.
  - Gợi ý lắp đặt từ kỹ sư cửa hàng, phụ kiện đi kèm, sản phẩm liên quan và thanh đặt mua cố định trên di động.
- **Cửa hàng & Bảo hành (`/cua-hang`):**
  - Ảnh mặt tiền toàn cảnh cửa hàng tỷ lệ chuẩn `4:3`, thông tin doanh nghiệp và nút chỉ đường Google Maps.
  - Sơ đồ đường đi 2D, 3 trụ cột bảo hành, bảng quy trình tiếp nhận và mục câu hỏi thường gặp (FAQ accordion).
- **Trải nghiệm chung:**
  - Thanh thông báo bản quyền mẫu `.demo-notice` cố định phía trên `<header>` dùng `sticky top-0`.
  - Hiệu ứng cuộn chuột mềm mại bằng **Lenis**, chuyển trang và đóng/mở menu/dropdown mượt mà bằng **Motion**.
  - Nút Zalo nổi và nút cuộn nhanh lên đầu trang.

## 3. Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Giao diện:** Tailwind CSS v4 + bộ font `Plus Jakarta Sans`, `Inter`, `Be Vietnam Pro` (`next/font/google`)
- **Icon:** `lucide-react`
- **Animation & Scroll:** `motion` (`motion/react`), `lenis`
- **Tối ưu ảnh:** `next/image` (chế độ dev/server dùng AVIF/WebP; chế độ GitHub Pages dùng custom image loader để xuất tĩnh hoàn toàn)

## 4. Hướng dẫn chạy local

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển (cổng 3000)
npm run dev

# 3. Kiểm tra ESLint và build tiêu chuẩn
npm run lint
npm run build

# 4. Build thử xuất tĩnh cho GitHub Pages (xuất ra thư mục out/)
npm run build:gh-pages
```

## 5. Hướng dẫn deploy lên GitHub Pages & cấu hình Cloudflare DNS

Dự án đã tích hợp sẵn workflow `.github/workflows/deploy.yml`, file `CNAME` (`may-bom.nklamweb.com`), `public/CNAME` và `public/.nojekyll`.

### Bước 1: Đẩy mã nguồn lên GitHub
Đảm bảo nhánh mặc định là `main` và đẩy toàn bộ mã nguồn (bao gồm `package-lock.json` nếu có). Workflow GitHub Actions sẽ tự động build với `GITHUB_PAGES=true npm run build` và deploy thư mục `out/` lên GitHub Pages.

### Bước 2: Bật GitHub Pages trong repository
1. Vào **Settings → Pages** của repository trên GitHub.
2. Tại mục **Build and deployment → Source**, chọn **GitHub Actions** (workflow đã bật sẵn `enablement: true`).
3. Tại mục **Custom domain**, xác nhận giá trị là `may-bom.nklamweb.com`.

### Bước 3: Cấu hình DNS trên Cloudflare
1. Vào trang quản lý DNS của tên miền `nklamweb.com` trên Cloudflare.
2. Thêm bản ghi DNS mới:
   - **Type:** `CNAME`
   - **Name:** `may-bom`
   - **Target:** `<username-hoac-org>.github.io`
   - **Proxy status:** Tắt Proxy (**DNS only** — đám mây màu xám) để GitHub xác thực tên miền và cấp chứng chỉ SSL.
3. Sau khi GitHub xác nhận **DNS check successful**, bật tùy chọn **Enforce HTTPS** trong **Settings → Pages**.

---

Sản phẩm giao diện mẫu thuộc hệ thống demo của **[NK làm web](https://nklamweb.com)**.
