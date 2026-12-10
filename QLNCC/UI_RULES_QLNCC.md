# QUY CHUẨN GIAO DIỆN PHÂN HỆ QUẢN LÝ NHÀ CUNG CẤP (QLNCC) — IAProc

Tài liệu này là **chuẩn thiết kế và lập trình chung** cho 5 file mockup mới:
- `code-ui-7.html` — Loại nhà cung cấp (nội bộ)
- `code-ui-8.html` — Hồ sơ nhà cung cấp (nội bộ)
- `code-ui-9.html` — Xét duyệt hồ sơ NCC (nội bộ)
- `code-ui-10.html` — Đánh giá & Xếp hạng NCC (nội bộ)
- `code-ui-11.html` — Cổng tự đăng ký Nhà cung cấp (`PORTAL`, bên ngoài)

> **Nguyên tắc ưu tiên:** Áp dụng tư duy bố cục mật độ cao, khả năng tiếp cận (accessibility), quản trị bảng dữ liệu và form sạch sẽ từ chuẩn `ui-ux-pro-max` (Enterprise Web App, anti-AI-slop), **NHƯNG GHI ĐÈ TUYỆT ĐỐI** mọi quy tắc thẩm mỹ bằng 5 luật cứng dưới đây. Khi có xung đột giữa bất kỳ mẫu cũ nào (`code-ui-1` đến `code-ui-6`) với tài liệu này, **tài liệu này luôn có quyền ưu tiên cao nhất**.

---

## 1. BẢNG MÀU (CHỈ 3 MÀU CHỦ ĐẠO + TRUNG TÍNH)

Chỉ sử dụng đúng hệ màu dưới đây thông qua CSS variables trong `:root`. **Tuyệt đối không dùng gradient, không dùng màu rực rỡ** (tím, cam, xanh lá neon, hồng, vàng chói, nền badge đỏ/xanh/vàng).

| Vai trò | Mã màu | Biến CSS | Phạm vi sử dụng |
|---|---|---|---|
| **Xanh dương chính** | `#004AC6` | `--color-primary` | Nút hành động chính (Primary), nền tiêu đề bảng (`thead`), đường viền active (sidebar, tab, focus ring), icon thao tác cần nhấn mạnh. |
| **Xanh dương hover** | `#003899` | `--color-primary-hover` | Trạng thái `:hover` / `:active` của nút chính và liên kết nhấn mạnh. |
| **Trắng** | `#FFFFFF` | `--color-bg-surface` | Nền chính trang làm việc, nền bảng dữ liệu, nền hộp thoại Modal, nền khung chat Trợ lý AI, chữ trên nền đen/xanh dương. |
| **Đen** | `#111827` | `--color-ink` | Văn bản chính, tiêu đề, viền hộp thoại Modal & khung nhấn, nền Left Sidebar, header khung chat AI. |
| **Đen phụ (trung tính)** | `#374151` | `--color-ink-muted` | Văn bản phụ, nhãn cột phụ, chú thích form (đảm bảo tỷ lệ tương phản $\ge 4.5:1$ trên nền trắng). |
| **Đường kẻ mảnh** | `#D1D5DB` | `--color-border` | Viền phân tách vùng, viền ô bảng, viền input/select, viền nút phụ, viền dưới Top Header. |
| **Nền xen kẽ nhẹ** | `#F9FAFB` | `--color-bg-subtle` | Nền dòng chẵn/hover của bảng dữ liệu, nền vùng lọc, nền tin nhắn Trợ lý AI, nền khu vực nội dung phụ. |
| **Nền hover trên Sidebar** | `#1F2937` | `--color-sidebar-hover` | Nền mục menu khi di chuột hoặc đang được chọn trên nền Sidebar `#111827`. |

### Luật xử lý trạng thái & cảnh báo không dùng màu rực rỡ
- Không dùng màu đỏ/vàng/xanh lá cho nền cảnh báo hay trạng thái.
- Lỗi nhập liệu (validation) hiển thị bằng chữ đậm `#111827` hoặc viền `1px solid #111827` kèm tiền tố chữ thuần `Lỗi: ...` ngay bên dưới trường nhập liệu.
- Trạng thái nghiệp vụ phân biệt bằng **chữ thuần** + độ đậm (`font-weight: 600`) hoặc tiền tố văn bản đơn giản (chi tiết tại Mục 2).

---

## 2. HÌNH KHỐI, VIỀN & LUẬT KHÔNG DÙNG BADGE

1. **Góc vuông tuyệt đối (`border-radius: 0px`)**:
   - **Mọi phần tử** đều phải có `border-radius: 0px`: nút bấm (`button`), ô nhập liệu (`input`, `select`, `textarea`), bảng (`table`), hộp thoại (`modal`), khung bộ lọc, khung chat Trợ lý AI, thẻ tóm tắt, thông báo (toast).
   - Không dùng `rounded`, `rounded-lg`, `rounded-full` ở bất kỳ vị trí nào.

2. **Không dùng Badge / Pill / Chip**:
   - **Tuyệt đối không** bọc nền màu hay viền bo tròn quanh chữ cho trạng thái hoạt động, trạng thái xét duyệt, hạng đánh giá, mã nguồn (`INTERNAL`/`PORTAL`) hay bộ đếm số lượng.
   - Hiển thị bằng **chữ thuần (plain text)**, phân biệt bằng độ đậm (`font-weight: 600`) hoặc định dạng văn bản gọn:
     - Trạng thái hoạt động: `Đang hoạt động` (`font-weight: 600`), `Chưa kích hoạt`, `Đã khóa`.
     - Trạng thái duyệt: `Bản nháp`, `Chờ phê duyệt` (`font-weight: 600`), `Đã duyệt`, `Bị từ chối`.
     - Xếp hạng NCC: `Hạng A (92đ)` (`font-weight: 600`), `Hạng B (78đ)`, `Hạng C (61đ)`.
     - Bộ đếm số lượng: đặt trực tiếp trong ngoặc đơn bên cạnh tiêu đề, ví dụ: `Hồ sơ nhà cung cấp (128)` hoặc dòng tóm tắt `Tổng cộng: 128 hồ sơ`.
     - Nguồn tạo: hiển thị chữ thuần `INTERNAL` hoặc `PORTAL`.

3. **Không dùng bóng đổ nặng (Anti-AI-Slop)**:
   - Thiết lập `box-shadow: none` cho toàn bộ card, bảng, nút bấm, vùng lọc, thanh công cụ.
   - Phân tách không gian bằng **viền mảnh `1px solid #D1D5DB`**.
   - Riêng **Modal Box** và **Khung chat Trợ lý AI** dùng viền rõ **`1px solid #111827`** (trên lớp nền phủ `rgba(17, 24, 39, 0.45)` đối với Modal) để tách lớp dứt khoát mà không cần drop-shadow.

---

## 3. LUẬT ICON (NGHIÊM NGẶT)

1. **Tuyệt đối không gắn icon bên cạnh text**:
   - Không đặt icon (SVG, Material Symbols, FontAwesome, emoji) trước/sau chữ ở:
     - Menu Left Sidebar và các mục con
     - Tiêu đề màn hình, breadcrumb, tiêu đề bảng, tiêu đề modal
     - Nút bấm có chữ (ví dụ: `Thêm mới`, `Lọc dữ liệu`, `Đặt lại`, `Lưu`, `Gửi duyệt`, `Xuất Excel`, `Quét OCR MST`)
     - Chữ trạng thái, thông báo lỗi, ô tìm kiếm, nút lệnh nhanh trong khung chat AI.
   - Không dùng bất kỳ emoji nào (`✦`, `⚠`, `✓`, `🔍`, ...).

2. **Chỉ được dùng SVG icon inline nét mảnh đơn giản trong đúng 2 trường hợp**:
   - **Trường hợp A:** Các nút thao tác đứng độc lập (icon-only, không có chữ bên cạnh) nằm trong cột **`Thao tác`** của bảng dữ liệu: `Xem chi tiết`, `Sửa`, `Xóa`, `Lưu`, `Hủy`, `Gửi duyệt`, `Khóa`, `Mở khóa`, `Phê duyệt`, `Từ chối`.
   - **Trường hợp B:** Dấu mũi tên đóng/mở (chevron) của mục accordion `Quản lý Nhà cung cấp` trên Left Sidebar.

3. **Thông số kỹ thuật bắt buộc cho SVG icon**:
   - Kích thước hiển thị: `width="16" height="16"`, `viewBox="0 0 16 16"` (hoặc `0 0 24 24` chuẩn hóa).
   - Kiểu nét: `fill="none"`, `stroke="currentColor"`, `stroke-width="1.5"`, `stroke-linecap="square"`, `stroke-linejoin="miter"`.
   - Màu sắc: chỉ dùng `#111827` (mặc định) hoặc `#004AC6` (nhấn mạnh/hover); riêng chevron trên Sidebar dùng `#FFFFFF`.
   - Khả năng tiếp cận (Accessibility): mỗi nút icon-only trong cột `Thao tác` **bắt buộc** có thuộc tính `title="..."`, `aria-label="..."`, vùng bấm tối thiểu `28px × 28px`, và `<svg aria-hidden="true">`.

### Bộ SVG Icon 16px chuẩn dùng chung (Copy-Paste)

```html
<!-- Chevron đóng/mở Sidebar Accordion -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>

<!-- Xem chi tiết -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8s-2.5 4.5-6.5 4.5S1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/></svg>

<!-- Sửa -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M11.5 2.5l2 2L5 13H3v-2l8.5-8.5z"/></svg>

<!-- Xóa -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4"/></svg>

<!-- Lưu -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 2.5h8l2.5 2.5v8.5H3v-11zM5.5 2.5v3.5h5V2.5M5.5 13.5v-4h5v4"/></svg>

<!-- Hủy / Từ chối -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>

<!-- Gửi duyệt -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8l11.5-5L10 13.5 7.5 9.5 2 8zM7.5 9.5l6-6.5"/></svg>

<!-- Phê duyệt -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-8"/></svg>

<!-- Khóa -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="7" width="10" height="6.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>

<!-- Mở khóa -->
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="7" width="10" height="6.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 4.8-1"/></svg>
```

---

## 4. KHUNG LAYOUT NỘI BỘ CHUẨN (`code-ui-7.html` ĐẾN `code-ui-10.html`)

Toàn màn hình dùng bố cục Flex 2 cột cố định chiều cao `100vh`: Left Sidebar bên trái (`230px`) + Vùng làm việc chính bên phải (`flex: 1`, gồm Top Header `56px` cố định trên cùng và Main Workspace cuộn dọc độc lập).

```
+-------------------+---------------------------------------------------------+
| LEFT SIDEBAR      | TOP HEADER (56px, nền #FFFFFF, viền dưới #D1D5DB)       |
| (230px cố định,   | Trái: Tiêu đề / Breadcrumb | Phải: Vai trò demo + AI    |
|  nền #111827,     +---------------------------------------------------------+
|  chữ #FFFFFF)     | MAIN WORKSPACE (nền #FFFFFF, padding 20px, cuộn dọc)    |
|                   |  - Thanh công cụ & Bộ lọc (viền #D1D5DB, nền #F9FAFB)   |
| - Tổng quan       |  - Bảng dữ liệu mật độ cao (thead #004AC6, chữ #FFFFFF) |
| - Quản lý NCC  v  |  - Phân trang / Tóm tắt bản ghi                         |
|   * Loại NCC      |                                                         |
|   * Hồ sơ NCC     | [Khung chat Trợ lý AI trượt từ phải: 380px, viền đen]   |
|   * Xét duyệt NCC |                                                         |
|   * Đánh giá NCC  |                                                         |
| - Danh mục HH     |                                                         |
| - Kế hoạch MS     |                                                         |
| - Quá trình MS    |                                                         |
| - Thanh toán      |                                                         |
|                   |                                                         |
| [IAProc v1.0]     |                                                         |
+-------------------+---------------------------------------------------------+
```

### 4.1. Left Sidebar (230px cố định)
- Chiều rộng cố định `230px`, `min-width: 230px`, nền `#111827`, chữ `#FFFFFF`.
- Đầu Sidebar: tên hệ thống thuần chữ `IAProc` (không logo icon, không nút thu gọn rườm rà).
- Danh sách menu thuần text đúng thứ tự sau:
  1. `<a href="#">Tổng quan</a>`
  2. `<button type="button" id="supplierAccordionBtn" aria-expanded="true" aria-controls="supplierAccordionMenu"><span>Quản lý Nhà cung cấp</span> [SVG chevron 16px]</button>`
     - Khi click vào `Quản lý Nhà cung cấp`, ẩn/hiện danh sách 4 mục con dạng `<a href="...">`:
       - `Loại nhà cung cấp` $\rightarrow$ `code-ui-7.html`
       - `Hồ sơ nhà cung cấp` $\rightarrow$ `code-ui-8.html`
       - `Xét duyệt hồ sơ NCC` $\rightarrow$ `code-ui-9.html`
       - `Đánh giá & Xếp hạng NCC` $\rightarrow$ `code-ui-10.html`
  3. `<a href="#">Danh mục hàng hóa</a>`
  4. `<a href="#">Kế hoạch mua sắm</a>`
  5. `<a href="#">Quá trình mua sắm</a>`
  6. `<a href="#">Thanh toán & Tạm ứng</a>`
- Trạng thái mục đang mở (Active): viền trái `3px solid #004AC6`, nền `#1F2937`, chữ `#FFFFFF`, `font-weight: 600`.
- Footer dưới cùng: viền trên `1px solid #374151`, căn giữa, **chỉ ghi đúng chữ `IAProc v1.0`** (không thêm icon hay nút cài đặt).

### 4.2. Top Header (56px)
- Chiều cao cố định `56px`, nền `#FFFFFF`, viền dưới `1px solid #D1D5DB`, padding ngang `20px`, `display: flex; align-items: center; justify-content: space-between`.
- **Bên trái:** Breadcrumb / tiêu đề màn hình thuần chữ, ví dụ: `Quản lý Nhà cung cấp / Hồ sơ nhà cung cấp`.
- **Bên phải:**
  - Bộ chọn **`Vai trò demo`** gồm đúng 3 tùy chọn:
    - `Bộ phận Tài chính`
    - `Bộ phận Mua sắm`
    - `Cấp phê duyệt`
  - Dùng `<label for="roleSelector">Vai trò demo:</label>` + `<select id="roleSelector">` (góc vuông `0px`, viền `1px solid #D1D5DB`) để người dùng chuyển đổi trực tiếp và thấy rõ các nút tạo/sửa/xóa/duyệt/khóa ẩn hoặc hiện theo đúng phân quyền từng màn hình.
  - Nếu màn hình tích hợp Trợ lý AI, đặt nút chữ thuần `Trợ lý IAProc` (viền `1px solid #004AC6`, nền `#FFFFFF`, chữ `#004AC6`, góc vuông `0px`) ở bên phải bộ chọn vai trò (không dùng nút nổi tròn bo góc trôi lơ lửng kiểu floating pill).

### 4.3. Khung chat Trợ lý AI (Slide-Over Panel)
Kế thừa cấu trúc trượt từ cạnh phải trong `code-ui-1.html` nhưng lược bỏ hoàn toàn gradient, bóng đổ, bo tròn và icon cạnh text:
- Vị trí: `position: fixed; top: 0; right: 0; bottom: 0; width: 380px; z-index: 50; background: #FFFFFF; border-left: 1px solid #111827;`.
- **Header khung chat:** nền `#111827`, chữ `#FFFFFF`, chiều cao `56px`, bên trái ghi `Trợ lý IAProc`, bên phải là nút chữ `Đóng`.
- **Thanh lệnh gợi ý nhanh:** nền `#F9FAFB`, viền dưới `1px solid #D1D5DB`, chứa các nút chữ thuần góc vuông `0px` (ví dụ: `Tạo nhanh NCC`, `Tra cứu MST`, `Tóm tắt chờ duyệt`).
- **Vùng hội thoại (`#chatFeed`):** cuộn dọc độc lập, nền `#FFFFFF`:
  - Tin nhắn người dùng: căn phải, nền `#004AC6`, chữ `#FFFFFF`, góc vuông `0px`.
  - Tin nhắn trợ lý: căn trái, nền `#F9FAFB`, chữ `#111827`, viền `1px solid #D1D5DB`, góc vuông `0px`.
- **Khu vực nhập liệu:** viền trên `1px solid #D1D5DB`, gồm `<textarea>` góc vuông `0px` + nút `Gửi` nền `#004AC6` chữ `#FFFFFF`.

### 4.4. Ghi chú layout cho `code-ui-11.html` (Cổng tự đăng ký NCC — `PORTAL`)
- Là màn hình dành cho Nhà cung cấp bên ngoài nên **không có Left Sidebar nội bộ** và không có bộ chọn `Vai trò demo`.
- Dùng Top Header `56px` nền `#111827` chữ `#FFFFFF` ghi `IAProc — Cổng đăng ký Nhà cung cấp`, phía dưới là vùng nội dung căn giữa (`max-width: 960px`, nền `#FFFFFF`, viền `1px solid #D1D5DB`).
- Vẫn tuân thủ 100% luật màu, góc vuông `0px`, không badge, không icon cạnh text, tiếng Việt tự nhiên.

---

## 5. QUY CHUẨN UX ENTERPRISE (KẾ THỪA TỪ `ui-ux-pro-max`)

1. **Hệ thống chữ (Typography) & Mật độ thông tin**:
   - Dùng font hệ thống sắc nét, tải tức thì không nhấp nháy (FOIT): `font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;`.
   - Cỡ chữ chuẩn doanh nghiệp mật độ cao:
     - Tiêu đề màn hình: `16px–18px`, `font-weight: 600`.
     - Chữ nội dung & form: `13px–14px`, `line-height: 1.45`.
     - Tiêu đề cột bảng (`th`): `12px`, `font-weight: 600`, in hoa nhẹ (`letter-spacing: 0.02em`).
     - Dữ liệu trong ô bảng (`td`): `13px`, `line-height: 1.4`.
   - Áp dụng `font-variant-numeric: tabular-nums;` cho mọi cột số, mã số thuế, điểm số, số tiền và ngày tháng để căn thẳng hàng dọc.

2. **Bảng dữ liệu (Data Table)**:
   - Luôn bọc `<table>` trong `<div class="table-wrap">` có `overflow-x: auto; border: 1px solid #D1D5DB;` để không vỡ layout ở màn hình nhỏ.
   - Hàng tiêu đề `<thead>` có nền `#004AC6`, chữ `#FFFFFF`, không bo góc.
   - Đường kẻ ô mảnh `1px solid #D1D5DB`, nền dòng xen kẽ `#F9FAFB` (hoặc hover `#F9FAFB`).
   - Căn lề đúng kiểu dữ liệu: chữ căn trái, số/điểm/tiền căn phải, cột `Thao tác` căn giữa và đặt cố định ở cột cuối cùng.
   - Khi lọc không có kết quả, hiển thị một hàng trống rõ ràng: `Không tìm thấy dữ liệu phù hợp.`

3. **Biểu mẫu (Form) & Hộp thoại (Modal)**:
   - Mọi ô nhập liệu **bắt buộc** có `<label for="...">` rõ ràng đặt phía trên (không dùng `placeholder` thay cho nhãn). Trường bắt buộc đánh dấu `*` ngay sau nhãn.
   - Kiểm tra hợp lệ (inline validation) khi bấm Lưu/Gửi: hiển thị thông báo lỗi cụ thể ngay dưới từng trường bị thiếu/sai và di chuyển focus vào trường lỗi đầu tiên.
   - Phản hồi sau thao tác: sau khi Lưu/Sửa/Xóa/Duyệt thành công, cập nhật ngay dữ liệu trên bảng và hiển thị thông báo ngắn (toast góc vuông `0px`, viền `1px solid #111827`, nền `#FFFFFF`, chữ `#111827`, tự ẩn sau 3 giây).
   - Hỗ trợ đóng Modal bằng phím `Escape` hoặc nút `Hủy`/`Đóng`.

4. **Khả năng tiếp cận & Chuyển động**:
   - Mọi phần tử tương tác phải có `cursor: pointer;` và vòng focus rõ ràng `:focus-visible { outline: 2px solid #004AC6; outline-offset: 2px; }`.
   - Không dùng hiệu ứng phóng to (`scale`), rung lắc (`bounce`), hay nhấp nháy (`ping`/`pulse`). Nếu có chuyển đổi màu hover thì giữ ngắn `0.15s` và tôn trọng `@media (prefers-reduced-motion: reduce)`.

---

## 6. TIÊU CHUẨN CODE DỄ HỌC, DỄ ĐỌC & DỄ SỬA LỖI

1. **Chạy độc lập hoàn toàn (Zero Build, Zero CDN)**:
   - Mỗi file `code-ui-7.html` đến `code-ui-11.html` là **một file HTML5 duy nhất**, mở trực tiếp bằng trình duyệt không cần Node.js, không cần Tailwind CDN, không cần thư viện ngoài.
   - CSS viết gọn gàng trong thẻ `<style>` ở `<head>`, bắt đầu bằng khối biến `:root` chuẩn dưới đây.

### Khối CSS `:root` chuẩn dùng chung

```css
:root {
  --color-primary: #004AC6;
  --color-primary-hover: #003899;
  --color-bg-surface: #FFFFFF;
  --color-bg-subtle: #F9FAFB;
  --color-ink: #111827;
  --color-ink-muted: #374151;
  --color-border: #D1D5DB;
  --color-sidebar-hover: #1F2937;
  --sidebar-width: 230px;
  --header-height: 56px;
  --radius: 0px;
}

* {
  box-sizing: border-box;
  border-radius: 0px !important;
}
```

2. **Cấu trúc Vanilla JavaScript bắt buộc (3 phần rõ ràng)**:
   Trong thẻ `<script>` cuối `<body>`, tổ chức code rõ ràng, đặt tên biến/hàm dễ hiểu và chia đúng 3 phần có dòng comment tiếng Việt như sau:

```javascript
// 1. DỮ LIỆU MẪU
// Khai báo mảng dữ liệu tĩnh (NCC, loại NCC, hồ sơ chờ duyệt, bảng điểm...) và trạng thái hiện tại (vai trò demo, bộ lọc...)

// 2. HÀM RENDER GIAO DIỆN
// Các hàm thuần render bảng, render chi tiết, ẩn/hiện nút theo vai trò demo, hiển thị thông báo (toast)

// 3. XỬ LÝ SỰ KIỆN & MODAL
// Gắn sự kiện click/change/submit cho bộ lọc, accordion sidebar, chuyển vai trò demo, mở/đóng/lưu Modal, khung chat AI
```

3. **Ngôn ngữ giao diện**:
   - **100% tiếng Việt tự nhiên**, thống nhất thuật ngữ nghiệp vụ mua sắm công/doanh nghiệp.
   - Không chen từ tiếng Anh dư thừa (không dùng `Dashboard`, `Active`, `Pending`, `Draft`, `Approve`, `Reject`, `Filter`, `Search`, `Export`, `Reset`, `Save`, `Cancel`).
   - **Chỉ giữ lại đúng 2 nhóm thuật ngữ ngoại lệ theo quy ước dự án:**
     - Mã nguồn tạo hồ sơ: `INTERNAL` và `PORTAL`.
     - Thuật ngữ quét dữ liệu thuế: `OCR MST`.

---

## 7. DANH SÁCH KIỂM TRA TRƯỚC KHI BÀN GIAO (CHECKLIST)

Trước khi hoàn thành từng file `code-ui-7.html` – `code-ui-11.html`, kiểm tra nhanh toàn bộ các mục sau:

- [ ] **Màu sắc:** Chỉ dùng `#004AC6` (`#003899` hover), `#FFFFFF`, `#111827` và trung tính `#374151`, `#D1D5DB`, `#F9FAFB`, `#1F2937`. Không có gradient hay màu rực rỡ.
- [ ] **Góc vuông:** 100% phần tử có `border-radius: 0px`, `box-shadow: none`.
- [ ] **Không badge:** Mọi trạng thái, hạng, nguồn tạo và bộ đếm đều là chữ thuần (plain text).
- [ ] **Luật icon:** Không có icon cạnh text ở sidebar, header, nút chữ, trạng thái; chỉ có SVG 16px `stroke-width="1.5"` ở cột `Thao tác` của bảng và dấu mũi tên accordion sidebar.
- [ ] **Sidebar & Header (file 7–10):** Sidebar `230px` nền `#111827`, đủ 6 mục chính + 4 mục con gắn đúng link `code-ui-7.html` đến `code-ui-10.html`, footer chỉ ghi `IAProc v1.0`; Header `56px` có bộ chọn `Vai trò demo` hoạt động thực tế.
- [ ] **Code chuẩn:** Chạy độc lập không CDN, có `:root` CSS variables, JS chia đúng 3 phần comment tiếng Việt (`// 1. DỮ LIỆU MẪU`, `// 2. HÀM RENDER GIAO DIỆN`, `// 3. XỬ LÝ SỰ KIỆN & MODAL`).
- [ ] **Ngôn ngữ & UX:** 100% tiếng Việt tự nhiên (trừ `INTERNAL`/`PORTAL` và `OCR MST`), có `<label for>`, có `:focus-visible`, có `tabular-nums`, đóng Modal được bằng phím `Escape`.
