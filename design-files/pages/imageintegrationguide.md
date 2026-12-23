# Hướng Dẫn Gắn Ảnh Chuẩn Retina 3x — Tân Điền

Tài liệu này tổng hợp toàn bộ 32 ảnh đã xuất riêng thành các node độc lập trên canvas (lưới bên phải, chuẩn độ phân giải tối thiểu **3x kích thước hiển thị** để sắc nét trên màn hình Apple Retina).

---

## 1. Quy ước gắn ảnh vào HTML

- **Đường dẫn từ trang Desktop / Mobile**:
  - Hiện tại các trang đang trỏ tới `../../images/<ten_goc>.jpg`.
  - Khi xuất ảnh độ phân giải cao từ lưới node ảnh trên canvas (hoặc dùng trực tiếp bản 3x trong `images/retina-3x/`), chỉ cần thay đường dẫn hoặc ghi đè file cùng tên:
    - Ví dụ dùng trực tiếp bản 3x: `src="../../images/retina-3x/HeroMainEditorial.jpg"`
    - Hoặc dùng `srcset` cho trình duyệt tự chọn:
      ```html
      <img
        src="https://lh3.googleusercontent.com/aida/ALJJyrDiAfTaDZ6eoB3WM0f5e2UP7JatFMcxwTrQ_X5iYoMqdltzHaMKcuikRiV754m4pLGjb_glm0HxQrbMi-ZZCeK-zusMCH595_d924kjJL3Er3WZpYKakZDe9zZHPM4pUfy2I8s_FyRMsFtE2cWm_Ym8mzCqEP7hSmjJFjpOU_Qf6kb133y7bOc8pmi6nX7a5B83qaL0W05bfUYef0-rRfnbLYnOpOsbfGivw6P8uupdnEM2wUP--fhPuy82TA"
        srcset="../../images/hero_main_editorial.jpg 1x, ../../images/retina-3x/HeroMainEditorial.jpg 3x"
        alt="Mô tả ảnh"
        class="w-full h-full object-cover"
      />
      ```
- **Lưu ý hiển thị**: Luôn giữ `object-cover` và đúng tỷ lệ khung (`aspect-[4/3]`, `aspect-[16/9]` hoặc `min-h-[500px]`) để ảnh không bị méo hoặc cắt sai bố cục.

---

## 2. Bảng ánh xạ ảnh 3x theo từng trang

### A. Trang chủ (`LandingDesktop` & `LandingMobile`)

| Tên Node Ảnh (Tiếng Anh) | Kích thước 3x (px) | Tỷ lệ | Vị trí gắn trên trang | File nguồn hiện tại |
| :--- | :--- | :--- | :--- | :--- |
| `HeroMainEditorial` | `2520 × 1406` | 16:9 | Hero Slide 1 (ảnh chính) | `hero_main_editorial.jpg` |
| `HeroSlideOrchard` | `2520 × 1406` | 16:9 | Hero Slide 2 (tưới vườn) | `hero_slide_orchard.jpg` |
| `HeroVietnamIrrigation` | `2520 × 1406` | 16:9 | Hero Slide 3 (cánh đồng) | `hero_vietnam_irrigation.jpg` |
| `CategoryDeepWell` | `1200 × 896` | 4:3 | Danh mục 1: Giếng khoan sâu | `cat_deep_well.jpg` |
| `CategoryOrchardDrip` | `1200 × 896` | 4:3 | Danh mục 2: Tưới nhỏ giọt vườn | `cat_orchard_drip.jpg` |
| `CategoryRiceDrainage` | `1200 × 896` | 4:3 | Danh mục 3: Thoát lũ & cấp ruộng | `cat_rice_drainage.jpg` |
| `CategoryControlCopper` | `1200 × 896` | 4:3 | Danh mục 4: Cuộn đồng & tủ điện | `cat_control_copper.jpg` |
| `PumpSubmersible4in` | `1200 × 896` | 4:3 | SP 1: Bơm chìm inox 2.0 HP | `pump_submersible_4in.jpg` |
| `PumpCentrifugalOrchard` | `2160 × 1612` | 4:3 | SP 2: Bơm ly tâm gang 3.0 HP | `pump_centrifugal_orchard.jpg` |
| `PumpFloodDrainage` | `1200 × 896` | 4:3 | SP 3: Bơm thoát lũ 7.5 HP | `pump_flood_drainage.jpg` |
| `PumpHighHeadDrip` | `1200 × 896` | 4:3 | SP 4: Bơm đa tầng cánh 4.0 HP | `pump_high_head_drip.jpg` |
| `PumpSelfPriming` | `1200 × 896` | 4:3 | SP 5: Bơm tự mồi 1.5 HP | `pump_self_priming.jpg` |
| `PumpControlCopper` | `1200 × 896` | 4:3 | SP 6: Tủ bảo vệ mất pha | `pump_control_copper.jpg` |
| `WarrantyCtaShowroom` | `3720 × 2076` | 16:9 | Banner CTA Cam kết bảo hành 24 tháng | `warranty_cta_showroom.jpg` |
| `FeatureCopperWinding` | `1200 × 896` | 4:3 | Thẻ cam kết 1: 100% dây đồng 180°C | `card_copper_winding.jpg` |
| `FeatureHydraulicTest` | `1200 × 896` | 4:3 | Thẻ cam kết 2: Chạy thử máy thực tế | `card_hydraulic_test.jpg` |
| `FeatureFactoryDispatch` | `1376 × 768` | 16:9 | Thẻ cam kết 3: Giao chành xe toàn quốc | `card_factory_dispatch.jpg` |

---

### B. Trang Chi tiết sản phẩm (`PumpDetailDesktop` & `PumpDetailMobile` — đủ 12 sản phẩm)

| Tên Node Ảnh (Tiếng Anh) | Kích thước 3x (px) | Tỷ lệ | Nhóm sản phẩm & vị trí gắn trong Gallery | File nguồn hiện tại |
| :--- | :--- | :--- | :--- | :--- |
| `PumpCentrifugalOrchard` | `2160 × 1612` | 4:3 | Bơm ly tâm tưới béc / nhỏ giọt (`td-200c`, `td-260d`) — Ảnh 1: Nguyên bộ | `pump_centrifugal_orchard.jpg` |
| `DetailShopDisplay` | `2160 × 1612` | 4:3 | Bơm ly tâm (`td-200c`, `td-260d`) — Ảnh 2: Trưng bày tại cửa hàng | `detail_shop_display.jpg` |
| `DetailShopTestTank` | `2160 × 1612` | 4:3 | Dùng chung nhóm bơm cạn — Ảnh 3: Chạy thử bồn tại tiệm | `detail_shop_test_tank.jpg` |
| `DetailFieldOrchard` | `2160 × 1612` | 4:3 | Bơm ly tâm (`td-200c`, `td-260d`) — Ảnh 4: Lắp đặt ngoài vườn thực tế | `detail_field_orchard.jpg` |
| `DetailFlangeCloseup` | `2160 × 1612` | 4:3 | Dùng chung nhóm bơm gang & công suất lớn — Ảnh 5: Mặt bích & hộp điện | `detail_flange_closeup.jpg` |
| `DetailSubmersibleShop` | `2160 × 1612` | 4:3 | Bơm hỏa tiễn giếng khoan (`td-400s`, `td-600s`) — Ảnh 2: Trên quầy cửa hàng | `detail_submersible_shop.jpg` |
| `DetailSubmersibleWell` | `2160 × 1612` | 4:3 | Bơm hỏa tiễn giếng khoan (`td-400s`, `td-600s`) — Ảnh 4: Lắp tại miệng giếng | `detail_submersible_well.jpg` |
| `DetailHighHeadShop` | `2160 × 1612` | 4:3 | Bơm đa tầng cánh & trục đứng (`td-300m`, `td-350v`) — Ảnh 2: Trên bàn cửa hàng | `detail_highhead_shop.jpg` |
| `DetailHighHeadHill` | `2160 × 1612` | 4:3 | Bơm đa tầng cánh & trục đứng (`td-300m`, `td-350v`) — Ảnh 4: Đẩy đồi thực tế | `detail_highhead_hill.jpg` |
| `DetailFloodShop` | `2160 × 1612` | 4:3 | Bơm thoát lũ & cấp ruộng (`td-550f`, `td-580f`) — Ảnh 2: Sàn trưng bày cửa hàng | `detail_flood_shop.jpg` |
| `DetailFloodCanal` | `2160 × 1612` | 4:3 | Bơm thoát lũ & cấp ruộng (`td-550f`, `td-580f`) — Ảnh 4: Đặt bên kênh mương | `detail_flood_canal.jpg` |
| `DetailSelfPrimingShop` | `2160 × 1612` | 4:3 | Bơm tự mồi đầu gang/đồng (`td-150p`, `td-180b`) — Ảnh 2: Trên quầy cửa hàng | `detail_selfpriming_shop.jpg` |
| `DetailSelfPrimingPond` | `2160 × 1612` | 4:3 | Bơm tự mồi đầu gang/đồng (`td-150p`, `td-180b`) — Ảnh 4: Hút ao hồ & giếng đào | `detail_selfpriming_pond.jpg` |
| `DetailControlInstalled` | `2160 × 1612` | 4:3 | Tủ bảo vệ & bộ rơ-le (`td-cb`, `td-rl`) — Ảnh 4: Lắp đặt thực tế ngoài đồng | `detail_control_installed.jpg` |

---

### C. Trang Cửa hàng & Bảo hành (`StoreInfoDesktop` & `StoreInfoMobile`)

| Tên Node Ảnh (Tiếng Anh) | Kích thước 3x (px) | Tỷ lệ | Vị trí gắn trên trang | File nguồn hiện tại |
| :--- | :--- | :--- | :--- | :--- |
| `StoreFrontShowroom` | `2160 × 1612` | 4:3 | Ảnh mặt tiền cửa hàng Tân Điền (248 QL13) | `store_front.jpg` |
| `StoreMap2D` | `2160 × 1612` | 4:3 | Bản đồ đường đi 2D (gần Ngã tư 550) | `store_map_2d.jpg` |
| `SiteFavicon` | `512 × 512` | 1:1 | Favicon tab trình duyệt & Apple Touch Icon (dùng chung cả 8 trang) | `favicon.png` / `favicon.svg` |

---

## 3. Lưu ý khi Export từ Canvas

1. Chọn trực tiếp node ảnh trong lưới **Retina 3x Image Assets** trên canvas.
2. Nhấn **Download** (`Shift+D`) trên thanh công cụ để tải file ảnh chất lượng gốc 3x về máy.
3. Khi thay thế ảnh thực tế (ảnh chụp sản phẩm hoặc ảnh tiệm mới), giữ đúng **tỷ lệ khung** (`4:3` hoặc `16:9`) và **kích thước tối thiểu 3x** theo bảng trên để đảm bảo độ nét trên màn hình Retina.
