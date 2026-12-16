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

## Module 2: Quá trình mua sắm (QTMS)

Mở [QTMS/index.html](./QTMS/index.html) trực tiếp trên trình duyệt để xem giao diện demo độc lập, không cần cài đặt hay chạy máy chủ. Mỗi mục của quá trình mua sắm là một trang HTML riêng; giao diện dùng chung được tách thành [QTMS/qtms.css](./QTMS/qtms.css) và [QTMS/qtms.js](./QTMS/qtms.js). Đường dẫn cũ [QTMS/code-ui-12.html](./QTMS/code-ui-12.html) vẫn chuyển đến trang tổng quan.

| Mục | Trang |
|---|---|
| Tổng quan quá trình | [QTMS/index.html](./QTMS/index.html) |
| Phiếu yêu cầu mua sắm | [QTMS/phieu-yeu-cau.html](./QTMS/phieu-yeu-cau.html) |
| Hồ sơ chào giá | [QTMS/ho-so-chao-gia.html](./QTMS/ho-so-chao-gia.html) |
| Đánh giá & lựa chọn NCC | [QTMS/danh-gia-ncc.html](./QTMS/danh-gia-ncc.html) |
| Đề xuất & phê duyệt NCC | [QTMS/de-xuat-ncc.html](./QTMS/de-xuat-ncc.html) |
| Hợp đồng | [QTMS/hop-dong.html](./QTMS/hop-dong.html) |
| Đơn đặt hàng | [QTMS/don-dat-hang.html](./QTMS/don-dat-hang.html) |
| Phê duyệt & phát hành PO | [QTMS/phe-duyet-po.html](./QTMS/phe-duyet-po.html) |
| Nhận hàng & nghiệm thu | [QTMS/nhan-hang-nghiem-thu.html](./QTMS/nhan-hang-nghiem-thu.html) |

IA được thể hiện như công cụ phân tích theo từng bước — đối chiếu báo giá và kiểm tra điều kiện ngân sách PO — có kết quả cùng căn cứ hiển thị ngay trong màn hình. IA không phải hộp chat, không tự chọn NCC thay người dùng và không tự phê duyệt.

## Module 3: Cổng thông tin Nhà cung cấp (Supplier Portal)

Mở [SupplierPortal/index.html](./SupplierPortal/index.html) để vào màn hình chào của Cổng Nhà cung cấp. Nhà cung cấp chưa đăng nhập chỉ chọn **Đăng ký hồ sơ** hoặc **Đăng nhập**; sau khi đăng nhập mới truy cập tổng quan, lời mời chào giá và hóa đơn/thanh toán.

| Luồng | Trang |
|---|---|
| Màn hình vào cổng với lựa chọn đăng ký hoặc đăng nhập | [SupplierPortal/index.html](./SupplierPortal/index.html) |
| Đăng nhập và kiểm tra điều kiện tài khoản đã được duyệt | [SupplierPortal/dang-nhap.html](./SupplierPortal/dang-nhap.html) |
| Đăng ký hồ sơ, tải tài liệu pháp lý và theo dõi xét duyệt | [SupplierPortal/dang-ky.html](./SupplierPortal/dang-ky.html) |
| Tổng quan sau đăng nhập | [SupplierPortal/tong-quan.html](./SupplierPortal/tong-quan.html) |
| Xem lời mời, hồ sơ RFQ, lập/nộp lại hoặc từ chối báo giá | [SupplierPortal/loi-moi-chao-gia.html](./SupplierPortal/loi-moi-chao-gia.html) |
| Nộp hóa đơn cho PO đã phát hành và tra cứu tiến độ thanh toán | [SupplierPortal/hoa-don-thanh-toan.html](./SupplierPortal/hoa-don-thanh-toan.html) |

Giao diện tuân thủ bảng màu, góc vuông, trạng thái chữ thuần và quy tắc biểu mẫu từ [QLNCC/UI_RULES_QLNCC.md](./QLNCC/UI_RULES_QLNCC.md). Dữ liệu nghiệp vụ được lưu trong trình duyệt để trình diễn; tệp chọn trong biểu mẫu không được tải lên máy chủ. Portal thật cần xác thực tài khoản đã duyệt, phân quyền dữ liệu theo NCC và đồng bộ dữ liệu/tài liệu với hệ thống nội bộ.

Quy ước demo đã chốt: nhà cung cấp chọn loại dự kiến và Bộ phận mua sắm xác nhận khi xét duyệt; số ngày hiệu lực tối thiểu tính từ hạn nộp RFQ; mã trạng thái thanh toán được hiển thị nguyên trạng theo dữ liệu nội bộ. Thông báo email chỉ được mô phỏng, không gửi email thật.

## Cách chạy demo nhanh

1. Không cần cài đặt hay chạy build tool — mở trực tiếp bất kỳ file HTML nào trong thư mục `QLNCC/`, `QTMS/` hoặc `SupplierPortal/` bằng trình duyệt (Chrome, Edge, Firefox).
2. Trên các màn hình nội bộ (`code-ui-7.html` đến `code-ui-10.html`), sử dụng thanh điều hướng bên trái (**Quản lý Nhà cung cấp**) để chuyển nhanh giữa 4 màn hình.
3. Trên QLNCC, dropdown **`Vai trò demo`** giữ 3 vai trò **`Bộ phận Tài chính`**, **`Bộ phận Mua sắm`** và **`Cấp phê duyệt`**. QTMS có thêm **`Bộ phận yêu cầu`** để kiểm thử lập và gửi PYC.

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
