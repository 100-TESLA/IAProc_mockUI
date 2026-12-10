# IAProc_mockUI — Module 1: Quản lý Nhà cung cấp (QLNCC)

Bộ giao diện mẫu (Mock UI) độc lập bằng HTML5, CSS thuần và Vanilla JavaScript cho **Module 1: Quản lý Nhà cung cấp (QLNCC)** của hệ thống quản trị mua sắm **IAProc**. Toàn bộ 5 màn hình tuân thủ bộ quy chuẩn thiết kế doanh nghiệp tối giản trong [QLNCC/UI_RULES_QLNCC.md](./QLNCC/UI_RULES_QLNCC.md) (bảng màu chủ đạo `#004AC6` / `#FFFFFF` / `#111827`, góc vuông `0px`, không bóng đổ nặng, không badge, không gắn icon cạnh chữ).

## Danh sách 5 màn hình

| Màn hình | File | Vai trò chính | Chức năng cốt lõi |
|---|---|---|---|
| **1. Loại nhà cung cấp** | [QLNCC/code-ui-7.html](./QLNCC/code-ui-7.html) | Bộ phận Mua sắm *(BP Tài chính & Cấp phê duyệt chỉ xem)* | Quản lý danh mục loại NCC, thêm/sửa trực tiếp trên dòng, lọc theo từ khóa và trạng thái, ngừng sử dụng/kích hoạt lại, ràng buộc không xóa khi đã có NCC trực thuộc. |
| **2. Hồ sơ nhà cung cấp** | [QLNCC/code-ui-8.html](./QLNCC/code-ui-8.html) | Bộ phận Tài chính *(BP Mua sắm & Cấp phê duyệt chỉ xem)* | Quản lý hồ sơ NCC từ 2 nguồn `INTERNAL` và `PORTAL`, bộ lọc đa tiêu chí, mô phỏng `OCR MST` đối chiếu `DanhMucMSTThamChieu`, khung chat `Trợ lý AI IAProc`, menu thao tác `...` (Xem, Sửa, Gửi xét duyệt, Thu hồi, Khóa/Mở khóa, Xóa). |
| **3. Xét duyệt hồ sơ NCC** | [QLNCC/code-ui-9.html](./QLNCC/code-ui-9.html) | Cấp phê duyệt | Thẩm định hồ sơ chờ duyệt (lọc quá hạn `>24h`), phê duyệt kích hoạt tự động theo nguồn `PORTAL`/`INTERNAL`, từ chối kèm lý do bắt buộc, tra cứu lịch sử xét duyệt. |
| **4. Đánh giá & Xếp hạng NCC** | [QLNCC/code-ui-10.html](./QLNCC/code-ui-10.html) | Bộ phận Mua sắm, Bộ phận Tài chính, Cấp phê duyệt | Quản lý kỳ đánh giá & tiêu chí chấm điểm (`0–100`), thực hiện chấm điểm (ràng buộc 1 lần/kỳ/nhân viên), tự động tính điểm trung bình & xếp hạng `Hạng A / B / C`, tra cứu kết quả 3 cấp. |
| **5. Cổng thông tin Nhà cung cấp** | [QLNCC/code-ui-11.html](./QLNCC/code-ui-11.html) | Nhà cung cấp bên ngoài *(External Supplier Portal)* | Trang web độc lập bên ngoài: tự đăng ký 2 bước (nhập thông tin doanh nghiệp + tải ĐKKD, thiết lập tài khoản Portal), đăng nhập kiểm thử các trạng thái tài khoản, xem hồ sơ & gửi đề nghị cập nhật thông tin. |

## Cách chạy demo nhanh

1. Không cần cài đặt hay chạy build tool — mở trực tiếp bất kỳ file HTML nào trong thư mục `QLNCC/` bằng trình duyệt (Chrome, Edge, Firefox).
2. Trên các màn hình nội bộ (`code-ui-7.html` đến `code-ui-10.html`), sử dụng thanh điều hướng bên trái (**Quản lý Nhà cung cấp**) để chuyển nhanh giữa 4 màn hình.
3. Sử dụng dropdown **`Vai trò demo`** ở góc trên bên phải Top Header để chuyển đổi tức thì giữa 3 vai trò **`Bộ phận Tài chính`**, **`Bộ phận Mua sắm`** và **`Cấp phê duyệt`** nhằm kiểm thử ẩn/hiện quyền thao tác.

## Kịch bản demo nghiệp vụ trọn luồng (5 bước)

1. **Bước 1 — Tự đăng ký & Đăng nhập trên Portal ([code-ui-11.html](./QLNCC/code-ui-11.html)):**
   Nhà cung cấp bên ngoài hoàn tất đăng ký 2 bước (nhập thông tin doanh nghiệp, tài khoản ngân hàng, tải tệp ĐKKD và tạo tài khoản Portal ở trạng thái `Chưa kích hoạt`). Bấm **`Đăng nhập`** ở góc trên phải để kiểm thử tài khoản chờ duyệt (`phuongnam` / `123456`) hoặc tài khoản đã duyệt (`saoviet` / `123456`) để xem hồ sơ hiện hành và gửi đề nghị cập nhật thông tin.
2. **Bước 2 — Quản lý Danh mục Loại NCC ([code-ui-7.html](./QLNCC/code-ui-7.html)):**
   Với vai trò `Bộ phận Mua sắm`, bấm **`+ Thêm loại NCC`** hoặc biểu tượng `Sửa` để chỉnh sửa trực tiếp trên dòng; thử lọc theo trạng thái, chuyển `Ngừng sử dụng` và kiểm tra cảnh báo khi xóa loại NCC đã phát sinh đối tác.
3. **Bước 3 — Quản lý Hồ sơ NCC, Trợ lý AI & `OCR MST` ([code-ui-8.html](./QLNCC/code-ui-8.html)):**
   Với vai trò `Bộ phận Tài chính`, lọc danh sách hồ sơ, mở **`Trợ lý AI IAProc`** và chọn gợi ý tạo hồ sơ từ email để thấy biểu mẫu tự điền sẵn; mở hồ sơ nguồn `PORTAL` mới đồng bộ để bấm **`OCR MST`** trích xuất và đối chiếu MST; dùng nút menu **`...`** ở cột `Thao tác` để `Gửi xét duyệt`, `Thu hồi`, `Khóa/Mở khóa` hoặc `Xóa`; đổi vai trò sang `Bộ phận Mua sắm` hoặc `Cấp phê duyệt` để kiểm tra chế độ chỉ xem (icon con mắt).
4. **Bước 4 — Xét duyệt Hồ sơ NCC ([code-ui-9.html](./QLNCC/code-ui-9.html)):**
   Với vai trò `Cấp phê duyệt`, lọc hồ sơ quá hạn `>24h` ở tab `Hồ sơ chờ xét duyệt`, xem chi tiết thẩm định, thực hiện **`Phê duyệt`** (hiển thị hành động kích hoạt theo nguồn `PORTAL`/`INTERNAL`) hoặc **`Từ chối`** (bắt buộc nhập lý do), sau đó kiểm tra kết quả cập nhật sang tab `Lịch sử xét duyệt`.
5. **Bước 5 — Đánh giá & Xếp hạng NCC ([code-ui-10.html](./QLNCC/code-ui-10.html)):**
   Với vai trò `Bộ phận Mua sắm`, quản lý kỳ đánh giá ở Tab 1, chuyển sang Tab 2 để chấm điểm theo từng tiêu chí (`0–100`) và xem hệ thống tự tính điểm trung bình cùng xếp hạng `Hạng A / B / C`, sau đó kiểm tra bảng tổng hợp 3 cấp ở Tab 3 (Tổng hợp NCC $\rightarrow$ Danh sách nhân viên đánh giá $\rightarrow$ Chi tiết phiếu chấm).
