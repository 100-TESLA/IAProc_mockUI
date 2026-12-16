// 1. DỮ LIỆU MẪU
const STORAGE_KEY = "qtms-demo-state-v3";
const roles = ["Bộ phận Tài chính", "Bộ phận Mua sắm", "Cấp phê duyệt", "Bộ phận yêu cầu"];
const pageMeta = {
  overview: { title: "Tổng quan quá trình mua sắm", description: "Theo dõi yêu cầu, chào giá, lựa chọn nhà cung cấp, hợp đồng, đơn hàng và nghiệm thu." },
  requests: { title: "Phiếu yêu cầu mua sắm", description: "Lập PYC từ kế hoạch đã duyệt, theo dõi phê duyệt và tiếp nhận để phân luồng." },
  rfq: { title: "Gom nhu cầu và tổ chức chào giá", description: "Tách dòng có hợp đồng khung; gom các dòng phù hợp cùng tiền tệ thành yêu cầu báo giá." },
  quotations: { title: "Tiếp nhận và đánh giá báo giá", description: "Kiểm tra kỳ phát hành, thời hạn, nội dung, số lượng, đơn vị tính và yêu cầu kỹ thuật trước khi tổng hợp." },
  proposals: { title: "Đề xuất và phê duyệt nhà cung cấp", description: "Xem kết quả IA, chọn báo giá theo từng mặt hàng, ghi căn cứ và trình Cấp phê duyệt." },
  contracts: { title: "Quản lý hợp đồng", description: "Tạo hồ sơ từ đề xuất đã duyệt; ghi nhận kết quả đàm phán bên ngoài hệ thống và hợp đồng đã ký." },
  orders: { title: "Lập đơn đặt hàng và kiểm tra ngân sách", description: "Tạo PO theo hợp đồng hoặc đề xuất đã duyệt; đơn giá và thuế suất lấy từ nguồn được chọn." },
  "po-approval": { title: "Phê duyệt và phát hành đơn đặt hàng", description: "Cấp phê duyệt xem PO, căn cứ ngân sách và nguồn giá; Bộ phận mua sắm phát hành sau khi duyệt." },
  receipts: { title: "Nhận hàng và nghiệm thu", description: "Ghi nhận từng đợt giao của PO đã phát hành, số lượng thực nhận và kết quả kiểm tra." }
};

function createInitialState() {
  const rfqLines = [
    { id: "RFQ-L01", category: "Thiết bị CNTT", item: "Máy tính xách tay", specification: "RAM ≥ 16GB, SSD ≥ 512GB", unit: "Cái", quantity: 8, estimated: 112000000, source: "PYC-2026-013 / Dòng 1" },
    { id: "RFQ-L02", category: "Thiết bị mạng", item: "Bộ chuyển mạch mạng", specification: "24 cổng Gigabit, hỗ trợ VLAN", unit: "Cái", quantity: 4, estimated: 42000000, source: "PYC-2026-013 / Dòng 2" }
  ];
  return {
    requisitions: [
      { code: "PYC-2026-014", plan: "KHMS-2026-04", period: "Kỳ 04/2026", department: "Phòng Công nghệ", owner: "Nguyễn An", currency: "VND", justification: "Trang bị thiết bị cho nhân sự mới.", status: "Chờ phê duyệt", items: [{ id: "014-1", category: "Thiết bị CNTT", item: "Máy tính xách tay", specification: "RAM ≥ 16GB, SSD ≥ 512GB", unit: "Cái", quantity: 4, unitPrice: 14000000, vat: 10, deliveryDate: "2026-12-28", location: "Tầng 4", framework: false, rfqCode: "" }], history: [] },
      { code: "PYC-2026-013", plan: "KHMS-2026-04", period: "Kỳ 04/2026", department: "Phòng Hạ tầng", owner: "Trần Bình", currency: "VND", justification: "Thay thế và mở rộng thiết bị mạng.", status: "Đã tiếp nhận", items: [{ id: "013-1", category: "Thiết bị mạng", item: "Bộ chuyển mạch mạng", specification: "24 cổng Gigabit, hỗ trợ VLAN", unit: "Cái", quantity: 4, unitPrice: 10500000, vat: 10, deliveryDate: "2026-12-29", location: "Phòng máy chủ", framework: false, rfqCode: "RFQ-2026-010" }, { id: "013-2", category: "Thiết bị mạng", item: "Bộ định tuyến", specification: "Hỗ trợ VPN, 2 WAN", unit: "Cái", quantity: 2, unitPrice: 8000000, vat: 10, deliveryDate: "2026-12-29", location: "Phòng máy chủ", framework: true, contractCode: "HD-2026-031", rfqCode: "" }], history: [] },
      { code: "PYC-2026-012", plan: "KHMS-2026-03", period: "Kỳ 03/2026", department: "Phòng Hành chính", owner: "Lê Chi", currency: "VND", justification: "Bổ sung vật tư phục vụ công tác.", status: "Đã duyệt", items: [{ id: "012-1", category: "Văn phòng phẩm", item: "Giấy in A4", specification: "Định lượng 70gsm", unit: "Ram", quantity: 50, unitPrice: 78000, vat: 10, deliveryDate: "2026-12-30", location: "Kho hành chính", framework: false, rfqCode: "" }], history: [] },
      { code: "PYC-2026-011", plan: "KHMS-2026-04", period: "Kỳ 04/2026", department: "Phòng Hạ tầng", owner: "Phạm Duy", currency: "VND", justification: "Thay thế thiết bị đã hết hạn sử dụng.", status: "Trả về chỉnh sửa", items: [{ id: "011-1", category: "Thiết bị mạng", item: "Bộ lưu điện", specification: "Công suất tối thiểu 1500VA", unit: "Cái", quantity: 2, unitPrice: 15900000, vat: 10, deliveryDate: "2026-12-28", location: "Phòng máy chủ", framework: false, rfqCode: "" }], history: [{ actor: "Cấp phê duyệt", decision: "Trả về chỉnh sửa", comments: "Bổ sung căn cứ kỹ thuật.", at: "16/12/2026 10:30" }] }
    ],
    rfqs: [{
      code: "RFQ-2026-010", period: "Kỳ 04/2026", currency: "VND", justification: "Gom nhu cầu thiết bị CNTT và thiết bị mạng.", status: "Đang chào giá",
      lines: rfqLines, currentVersion: 1, dossierName: "Hồ sơ chào giá thiết bị CNTT", deadline: "2026-12-22", minValidity: 30,
      criteria: [{ name: "Giá", weight: 40 }, { name: "Kỹ thuật", weight: 40 }, { name: "Giao hàng", weight: 20 }],
      invited: ["Công ty Sao Việt", "Thiết bị Minh Long", "Điện tử Thành Công"],
      invitations: [{ supplier: "Công ty Sao Việt", status: "Đã gửi lời mời" }, { supplier: "Thiết bị Minh Long", status: "Đã gửi lời mời" }, { supplier: "Điện tử Thành Công", status: "Đã gửi lời mời" }],
      versions: [{ version: 1, name: "Hồ sơ chào giá thiết bị CNTT", change: "Phát hành lần đầu", deadline: "2026-12-22", issuedAt: "15/12/2026" }]
    }],
    quotations: [
      { code: "BG-2026-041", supplier: "Công ty Sao Việt", rfqCode: "RFQ-2026-010", version: 1, submittedAt: "16/12/2026 09:20", validityDays: 45, status: "Đã tiếp nhận", valid: true, details: [
        { lineId: "RFQ-L01", unitPrice: 13200000, vat: 10, quantity: 8, unit: "Cái", specificationMatch: true, delivery: "12 ngày", score: 94, terms: "Thanh toán 30 ngày" },
        { lineId: "RFQ-L02", unitPrice: 9800000, vat: 10, quantity: 4, unit: "Cái", specificationMatch: true, delivery: "10 ngày", score: 91, terms: "Thanh toán 30 ngày" }
      ] },
      { code: "BG-2026-042", supplier: "Thiết bị Minh Long", rfqCode: "RFQ-2026-010", version: 1, submittedAt: "16/12/2026 11:05", validityDays: 35, status: "Đã tiếp nhận", valid: true, details: [
        { lineId: "RFQ-L01", unitPrice: 13500000, vat: 10, quantity: 8, unit: "Cái", specificationMatch: true, delivery: "9 ngày", score: 89, terms: "Thanh toán 15 ngày" },
        { lineId: "RFQ-L02", unitPrice: 10100000, vat: 10, quantity: 4, unit: "Cái", specificationMatch: true, delivery: "8 ngày", score: 88, terms: "Thanh toán 15 ngày" }
      ] },
      { code: "BG-2026-043", supplier: "Điện tử Thành Công", rfqCode: "RFQ-2026-010", version: 1, submittedAt: "16/12/2026 12:10", validityDays: 15, status: "Không tiếp nhận", valid: false, rejectionReason: "Không đáp ứng RAM tối thiểu và thời hạn hiệu lực báo giá.", details: [
        { lineId: "RFQ-L01", unitPrice: 12100000, vat: 10, quantity: 8, unit: "Cái", specificationMatch: false, delivery: "15 ngày", score: 0, terms: "Thanh toán ngay" },
        { lineId: "RFQ-L02", unitPrice: 9500000, vat: 10, quantity: 4, unit: "Cái", specificationMatch: true, delivery: "15 ngày", score: 0, terms: "Thanh toán ngay" }
      ] }
    ],
    analyses: {},
    proposals: [{
      code: "DX-2026-004", rfqCode: "RFQ-2026-010", status: "Bản nháp", justification: "",
      items: [
        { lineId: "RFQ-L01", selectedQuote: "BG-2026-041", commitment: "", reason: "Đáp ứng cấu hình; điểm tổng hợp cao nhất trong nhóm đạt yêu cầu.", changeReason: "" },
        { lineId: "RFQ-L02", selectedQuote: "BG-2026-041", commitment: "", reason: "Giá và thời gian giao phù hợp; đáp ứng cấu hình bắt buộc.", changeReason: "" }
      ], history: []
    }],
    contracts: [
      { code: "HD-2026-031", name: "Hợp đồng khung thiết bị mạng", supplier: "Công ty Sao Việt", type: "Hợp đồng khung", status: "Đang hiệu lực", startDate: "2026-01-01", endDate: "2027-12-31", value: 450000000, usedValue: 84000000, proposalCode: "", items: [{ item: "Bộ định tuyến", quantity: 20, unitPrice: 19090909, vat: 10, unit: "Cái" }] }
    ],
    budgets: [
      { code: "PB-2026-CNTT", costCenter: "Phòng Công nghệ", limit: 180000000, status: "Đã duyệt", periodStatus: "Đang hiệu lực" },
      { code: "PB-2026-HT", costCenter: "Phòng Hạ tầng", limit: 60000000, status: "Đã duyệt", periodStatus: "Đang hiệu lực" },
      { code: "PB-2026-HC", costCenter: "Phòng Hành chính", limit: 30000000, status: "Đã duyệt", periodStatus: "Đang hiệu lực" },
      { code: "PB-2026-FROZEN", costCenter: "Phòng Hạ tầng", limit: 50000000, status: "Đã duyệt", periodStatus: "Đóng băng" }
    ],
    orders: [
      { code: "PO-2026-021", supplier: "Công ty Sao Việt", contractCode: "HD-2026-031", source: "Hợp đồng khung", status: "Đã phát hành", lines: [{ item: "Bộ định tuyến", quantity: 4, unit: "Cái", unitPrice: 19090909, vat: 10, budgetCode: "PB-2026-CNTT", costCenter: "Phòng Công nghệ", location: "Phòng máy chủ", deliveryDate: "2026-12-28", sourceRef: "PYC-2026-013 / Dòng 2" }], checks: [], history: [] },
      { code: "PO-2026-020", supplier: "Công ty Sao Việt", contractCode: "", source: "Báo giá BG-2026-041", status: "Vượt ngân sách", lines: [{ item: "Máy tính xách tay", quantity: 8, unit: "Cái", unitPrice: 13200000, vat: 10, budgetCode: "PB-2026-CNTT", costCenter: "Phòng Công nghệ", location: "Tầng 4", deliveryDate: "2026-12-28", sourceRef: "RFQ-2026-010 / Dòng RFQ-L01" }], checks: [], history: [] },
      { code: "PO-2026-019", supplier: "Thiết bị Minh Long", contractCode: "", source: "Báo giá BG-2026-042", status: "Chờ phê duyệt", lines: [{ item: "Bộ chuyển mạch mạng", quantity: 2, unit: "Cái", unitPrice: 10100000, vat: 10, budgetCode: "PB-2026-HT", costCenter: "Phòng Hạ tầng", location: "Phòng máy chủ", deliveryDate: "2026-12-30", sourceRef: "RFQ-2026-010 / Dòng RFQ-L02" }], checks: [{ at: "16/12/2026 12:00", result: "Đạt điều kiện", details: ["PB-2026-HT: còn hạn mức sau PO."] }], history: [] }
    ],
    receipts: [
      { code: "GRN-2026-011", orderCode: "PO-2026-021", date: "2026-12-15", received: 4, accepted: 4, rejected: 0, note: "Đạt yêu cầu.", status: "Đã nghiệm thu" }
    ]
  };
}
const state = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null") || createInitialState();
let activeRole = sessionStorage.getItem("qtms-role") || "Bộ phận Mua sắm";
let lastFocus = null;
let comparisonMode = "category";
state.contracts.forEach((contract) => {
  contract.items = (contract.items || []).map((item) => typeof item === "string" ? { item, quantity: contract.code === "HD-2026-031" ? 20 : 0, unit: "Cái", unitPrice: contract.code === "HD-2026-031" ? 19090909 : 0, vat: 10 } : item);
  contract.usedQuantity = Number(contract.usedQuantity || (contract.code === "HD-2026-031" ? 4 : 0));
});

// 2. HÀM RENDER GIAO DIỆN
const byId = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
})[character]);
const money = (value, currency) => new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(Number(value) || 0) + (currency === "VND" || !currency ? " đ" : " " + currency);
const dateText = (value) => value ? new Date(value + "T00:00:00").toLocaleDateString("vi-VN") : "—";
const amountForLine = (line) => Number(line.quantity || 0) * Number(line.unitPrice || 0);
const totalForOrder = (order) => order.lines.reduce((sum, line) => sum + amountForLine(line) * (1 + Number(line.vat || 0) / 100), 0);
const recordByCode = (list, code) => list.find((item) => item.code === code);
const lineById = (rfq, id) => rfq && rfq.lines.find((line) => line.id === id);

function persist() {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function remainingReceiptQuantity(order) {
  return Number(order.lines[0].quantity) - state.receipts.filter((receipt) => receipt.orderCode === order.code).reduce((sum, receipt) => sum + Number(receipt.received), 0);
}

function showToast(message) {
  const toast = byId("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => { toast.hidden = true; }, 3000);
}

function openDialog(title, fields, action, submitLabel) {
  lastFocus = document.activeElement;
  byId("dialogTitle").textContent = title;
  byId("dialogBody").innerHTML = fields;
  byId("dialogForm").dataset.formAction = action;
  byId("dialogForm").noValidate = true;
  byId("dialogSubmit").textContent = submitLabel || "Lưu";
  byId("dialogBackdrop").hidden = false;
  const firstField = byId("dialogBody").querySelector("input:not([type=hidden]), select, textarea");
  if (firstField) firstField.focus();
}

function closeDialog() {
  byId("dialogBackdrop").hidden = true;
  byId("dialogForm").reset();
  byId("dialogBody").innerHTML = "";
  if (lastFocus && lastFocus.isConnected) lastFocus.focus();
}

function updateRoleControls() {
  document.querySelectorAll("[data-requires-role]").forEach((control) => {
    control.hidden = control.dataset.requiresRole !== activeRole;
  });
  const selector = byId("roleSelector");
  if (selector && roles.includes(activeRole)) selector.value = activeRole;
}

function renderPageChrome() {
  const page = document.body.dataset.page || "overview";
  const meta = pageMeta[page] || pageMeta.overview;
  document.title = "IAProc — " + meta.title;
  byId("pageTitle").textContent = meta.title;
  byId("pageDescription").textContent = meta.description;
  byId("breadcrumbCurrent").textContent = meta.title;
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    const active = link.dataset.pageLink === page;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
    link.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-flow-link]").forEach((link) => {
    link.setAttribute("aria-current", link.dataset.flowLink === page ? "step" : "false");
  });
  updateRoleControls();
}

function renderRequests() {
  const table = byId("requisitionTable");
  if (!table) return;
  const query = (byId("requestSearch").value || "").trim().toLocaleLowerCase("vi");
  const status = byId("requestStatus").value;
  const rows = state.requisitions.filter((request) => {
    const matchesText = [request.code, request.plan, request.department, request.owner].join(" ").toLocaleLowerCase("vi").includes(query);
    return matchesText && (!status || request.status === status);
  });
  byId("requestCount").textContent = "Tổng cộng: " + rows.length + " phiếu";
  table.innerHTML = rows.length ? rows.map((request) => {
    const total = request.items.reduce((sum, item) => sum + amountForLine(item), 0);
    const editable = ["Bản nháp", "Trả về chỉnh sửa"].includes(request.status);
    return `<tr><td><b>${escapeHtml(request.code)}</b></td><td>${escapeHtml(request.plan)}<br><span class="muted">${escapeHtml(request.period)} · ${escapeHtml(request.currency)}</span></td><td>${escapeHtml(request.department)}<br><span class="muted">${escapeHtml(request.owner)}</span></td><td>${request.items.map((item) => escapeHtml(item.item) + " · " + Number(item.quantity) + " " + escapeHtml(item.unit)).join("<br>")}</td><td class="num">${money(total, request.currency)}</td><td class="plain-state">${escapeHtml(request.status)}</td><td class="table-actions"><button type="button" data-action="view-request" data-id="${escapeHtml(request.code)}">Chi tiết</button>${editable ? `<button type="button" data-action="edit-request" data-id="${escapeHtml(request.code)}" data-requires-role="Bộ phận yêu cầu">Sửa</button>` : ""}${request.status === "Bản nháp" ? `<button type="button" data-action="delete-request" data-id="${escapeHtml(request.code)}" data-requires-role="Bộ phận yêu cầu">Xóa</button>` : ""}${editable ? `<button type="button" data-action="submit-request" data-id="${escapeHtml(request.code)}" data-requires-role="Bộ phận yêu cầu">Gửi duyệt</button>` : ""}${request.status === "Chờ phê duyệt" ? `<button type="button" data-action="approve-request" data-id="${escapeHtml(request.code)}" data-requires-role="Cấp phê duyệt">Phê duyệt</button><button type="button" data-action="return-request" data-id="${escapeHtml(request.code)}" data-requires-role="Cấp phê duyệt">Trả về</button><button type="button" data-action="reject-request" data-id="${escapeHtml(request.code)}" data-requires-role="Cấp phê duyệt">Từ chối</button>` : ""}${request.status === "Đã duyệt" ? `<button type="button" data-action="receive-request" data-id="${escapeHtml(request.code)}" data-requires-role="Bộ phận Mua sắm">Tiếp nhận</button>` : ""}</td></tr>`;
  }).join("") : `<tr><td class="empty-state" colspan="7">Không tìm thấy dữ liệu phù hợp.</td></tr>`;
  renderRouting();
}

function renderRouting() {
  const target = byId("routingTable");
  if (!target) return;
  const rows = state.requisitions.filter((request) => request.status === "Đã tiếp nhận");
  target.innerHTML = rows.flatMap((request) => request.items.map((item) => `<tr><td>${escapeHtml(request.code)}</td><td>${escapeHtml(item.item)} · ${Number(item.quantity)} ${escapeHtml(item.unit)}</td><td>${item.framework ? escapeHtml(item.contractCode || "Còn hiệu lực") : "Không có hợp đồng khung phù hợp"}</td><td class="plain-state">${item.framework ? "Lập PO theo hợp đồng" : "Gom vào RFQ"}</td><td>${escapeHtml(request.status)}</td></tr>`)).join("") || `<tr><td class="empty-state" colspan="5">Chưa có phiếu được tiếp nhận.</td></tr>`;
}

function renderEligibleLines() {
  const target = byId("eligibleRequisitions");
  if (!target) return;
  const candidates = state.requisitions.flatMap((request) => request.status === "Đã tiếp nhận" ? request.items.filter((item) => !item.framework && !item.rfqCode).map((item) => ({ request, item })) : []);
  target.innerHTML = candidates.length ? candidates.map(({ request, item }) => `<tr><td><input class="request-line-select" type="checkbox" value="${escapeHtml(request.code + "|" + item.id)}" aria-label="Chọn " ></td><td>${escapeHtml(request.code)}<br><span class="muted">${escapeHtml(item.id)}</span></td><td>${escapeHtml(item.category)}<br><b>${escapeHtml(item.item)}</b><br><span class="muted">${escapeHtml(item.specification)}</span></td><td>${escapeHtml(item.unit)} · ${Number(item.quantity)}</td><td>Chưa có</td><td class="plain-state">Đủ điều kiện gom</td></tr>`).join("") : `<tr><td class="empty-state" colspan="6">Không có dòng PYC đủ điều kiện gom vào RFQ.</td></tr>`;
  target.querySelectorAll(".request-line-select").forEach((checkbox) => {
    const [code, id] = checkbox.value.split("|");
    checkbox.setAttribute("aria-label", "Chọn " + code + " dòng " + id + " để gom vào RFQ");
  });
}

function renderRfqs() {
  const table = byId("rfqTable");
  if (!table) return;
  table.innerHTML = state.rfqs.length ? state.rfqs.map((rfq) => `<tr><td><b>${escapeHtml(rfq.code)}</b><br><span class="muted">${escapeHtml(rfq.dossierName || "Chưa có hồ sơ")}</span></td><td>${escapeHtml(rfq.period)}<br>${escapeHtml(rfq.currency)}</td><td>${rfq.lines.map((line) => escapeHtml(line.item) + " · " + Number(line.quantity) + " " + escapeHtml(line.unit)).join("<br>")}</td><td>${[...new Set(rfq.lines.map((line) => line.source))].map(escapeHtml).join("<br>") || "Chưa liên kết PYC"}</td><td>${rfq.currentVersion ? "Lần " + rfq.currentVersion : "Chưa phát hành"}<br><span class="muted">${rfq.versions.length} phiên bản lưu</span></td><td>${dateText(rfq.deadline)}</td><td class="plain-state">${escapeHtml(rfq.status)}</td><td class="table-actions">${rfq.status === "Bản nháp" || rfq.status === "Đang chào giá" ? `<button type="button" data-action="new-dossier" data-id="${escapeHtml(rfq.code)}" data-requires-role="Bộ phận Mua sắm">${rfq.currentVersion ? "Sửa / phát hành lại" : "Tạo hồ sơ"}</button>` : ""}${rfq.dossierDraft ? `<button type="button" data-action="issue-dossier" data-id="${escapeHtml(rfq.code)}" data-requires-role="Bộ phận Mua sắm">Phát hành hồ sơ</button>` : ""}${rfq.status === "Đang chào giá" ? `<button type="button" data-action="close-rfq" data-id="${escapeHtml(rfq.code)}" data-requires-role="Bộ phận Mua sắm">Đóng RFQ</button>` : ""}${["Bản nháp", "Đang chào giá"].includes(rfq.status) ? `<button type="button" data-action="cancel-rfq" data-id="${escapeHtml(rfq.code)}" data-requires-role="Bộ phận Mua sắm">Hủy RFQ</button>` : ""}</td></tr>`).join("") : `<tr><td class="empty-state" colspan="8">Chưa có yêu cầu báo giá.</td></tr>`;
  renderEligibleLines();
}

function getCurrentRfq() {
  return state.rfqs.find((rfq) => rfq.status === "Đang chào giá") ||
    state.rfqs.find((rfq) => state.proposals.some((proposal) => proposal.rfqCode === rfq.code)) || null;
}

function validQuotes(rfq) {
  if (!rfq) return [];
  return state.quotations.filter((quote) => quote.rfqCode === rfq.code && quote.version === rfq.currentVersion && quote.status === "Đã tiếp nhận" && quote.valid);
}

function renderQuotations() {
  const quoteTable = byId("quotationTable");
  if (!quoteTable) return;
  const rfq = getCurrentRfq();
  const quotes = state.quotations.filter((quote) => !rfq || quote.rfqCode === rfq.code);
  byId("quoteCount").textContent = "Tổng cộng: " + quotes.length + " báo giá";
  quoteTable.innerHTML = quotes.map((quote) => {
    const versionCurrent = rfq && quote.version === rfq.currentVersion;
    const minValidity = rfq ? Number(rfq.minValidity || 0) : 0;
    const canAccept = quote.status === "Chờ đối chiếu" && versionCurrent && Number(quote.validityDays) >= minValidity;
    return `<tr><td><b>${escapeHtml(quote.code)}</b></td><td>${escapeHtml(quote.supplier)}</td><td>${escapeHtml(quote.rfqCode)}<br><span class="muted">Lần ${Number(quote.version)}</span></td><td>${escapeHtml(quote.submittedAt)}<br>${Number(quote.validityDays)} ngày hiệu lực</td><td>${versionCurrent ? "Đúng kỳ hiện hành" : "Kỳ phát hành cũ"}</td><td class="plain-state">${escapeHtml(quote.status)}${quote.rejectionReason ? `<br><span class="muted">${escapeHtml(quote.rejectionReason)}</span>` : ""}</td><td class="table-actions">${canAccept ? `<button type="button" data-action="accept-quote" data-id="${escapeHtml(quote.code)}" data-requires-role="Bộ phận Mua sắm">Tiếp nhận</button><button type="button" data-action="reject-quote" data-id="${escapeHtml(quote.code)}" data-requires-role="Bộ phận Mua sắm">Không tiếp nhận</button>` : ""}</td></tr>`;
  }).join("") || `<tr><td class="empty-state" colspan="7">Chưa có báo giá đồng bộ từ Cổng nhà cung cấp.</td></tr>`;
  renderComparison();
}

function renderComparison() {
  const target = byId("comparisonTable");
  if (!target) return;
  const rfq = getCurrentRfq();
  const quotes = validQuotes(rfq);
  const details = quotes.flatMap((quote) => quote.details.map((detail) => ({ quote, detail, line: lineById(rfq, detail.lineId) })).filter((record) => record.line));
  if (comparisonMode === "supplier") details.sort((a, b) => a.quote.supplier.localeCompare(b.quote.supplier, "vi"));
  else details.sort((a, b) => a.line.category.localeCompare(b.line.category, "vi") || a.line.item.localeCompare(b.line.item, "vi"));
  target.innerHTML = details.length ? details.map(({ quote, detail, line }) => {
    const overEstimate = amountForLine({ quantity: detail.quantity, unitPrice: detail.unitPrice }) > Number(line.estimated || 0);
    return `<tr><td>${escapeHtml(line.category)}<br><b>${escapeHtml(line.item)}</b></td><td>${escapeHtml(quote.supplier)}</td><td>${detail.specificationMatch && Number(detail.quantity) === Number(line.quantity) && detail.unit === line.unit ? "Đáp ứng" : "Không đáp ứng"}</td><td class="num">${money(detail.unitPrice, rfq.currency)}${overEstimate ? "<br><span class=\"muted\">Vượt dự toán dòng</span>" : ""}</td><td class="num">${Number(detail.vat)}%</td><td>${escapeHtml(detail.delivery)}<br><span class="muted">${escapeHtml(detail.terms)}</span></td><td class="num">${Number(detail.score)} / 100</td><td class="plain-state">${detail.specificationMatch ? "Đủ điều kiện" : "Không đạt"}</td></tr>`;
  }).join("") : `<tr><td class="empty-state" colspan="8">Chưa có báo giá hợp lệ thuộc lần phát hành hiện hành.</td></tr>`;
}

function runAnalysis() {
  const rfq = getCurrentRfq();
  if (!rfq) {
    showToast("Chưa có RFQ để phân tích.");
    return;
  }
  const quotes = validQuotes(rfq);
  const categories = [...new Set(rfq.lines.map((line) => line.category + "|" + line.item))];
  const recommendations = categories.map((key) => {
    const line = rfq.lines.find((entry) => entry.category + "|" + entry.item === key);
    const candidates = quotes.map((quote) => {
      const detail = quote.details.find((entry) => entry.lineId === line.id);
      return detail && detail.specificationMatch && Number(detail.quantity) === Number(line.quantity) && detail.unit === line.unit ? { quote, detail } : null;
    }).filter(Boolean);
    const minPrice = candidates.reduce((lowest, candidate) => Math.min(lowest, Number(candidate.detail.unitPrice)), Number.POSITIVE_INFINITY);
    const minDelivery = candidates.reduce((lowest, candidate) => Math.min(lowest, Number.parseFloat(candidate.detail.delivery) || Number.POSITIVE_INFINITY), Number.POSITIVE_INFINITY);
    candidates.forEach((candidate) => {
      const deliveryDays = Number.parseFloat(candidate.detail.delivery);
      const breakdown = rfq.criteria.map((criterion) => {
        const label = criterion.name.toLocaleLowerCase("vi");
        let score;
        if (label.includes("giá")) score = minPrice / Number(candidate.detail.unitPrice) * 100;
        else if (label.includes("giao")) score = Number.isFinite(deliveryDays) && Number.isFinite(minDelivery) ? minDelivery / deliveryDays * 100 : 0;
        else score = Number(candidate.detail.score);
        return { name: criterion.name, weight: Number(criterion.weight), score: Number.isFinite(score) ? score : 0 };
      });
      candidate.weightedScore = breakdown.reduce((sum, criterion) => sum + criterion.score * criterion.weight / 100, 0);
      candidate.breakdown = breakdown;
    });
    candidates.sort((a, b) => b.weightedScore - a.weightedScore);
    return candidates.length ? {
      lineId: line.id, quoteCode: candidates[0].quote.code, score: Math.round(candidates[0].weightedScore * 10) / 10,
      breakdown: candidates[0].breakdown,
      reason: "Đáp ứng yêu cầu bắt buộc; điểm giá, kỹ thuật và giao hàng được tính theo trọng số của hồ sơ."
    } : { lineId: line.id, quoteCode: "", score: 0, breakdown: [], reason: "Không có báo giá đã tiếp nhận đáp ứng yêu cầu bắt buộc." };
  });
  state.analyses[rfq.code] = { recommendations, at: new Date().toLocaleString("vi-VN") };
  persist();
  renderAnalysis();
  showToast("Đã hoàn tất đối chiếu; kết quả chỉ mang tính hỗ trợ.");
}

function renderAnalysis() {
  const panel = byId("evaluationResult");
  if (!panel) return;
  const rfq = getCurrentRfq();
  const analysis = rfq && state.analyses[rfq.code];
  if (!analysis) return;
  const recommendations = analysis.recommendations.map((recommendation) => {
    const line = lineById(rfq, recommendation.lineId);
    const quote = recordByCode(state.quotations, recommendation.quoteCode);
    const criteria = (recommendation.breakdown || []).map((criterion) => `${escapeHtml(criterion.name)} ${Number(criterion.score).toFixed(1)} × ${Number(criterion.weight)}%`).join("; ");
    return `<li><b>${escapeHtml(line ? line.item : recommendation.lineId)}:</b> ${quote ? escapeHtml(quote.supplier) + " · " + Number(recommendation.score).toFixed(1) + "/100" : "Không có nhà cung cấp phù hợp"} — ${escapeHtml(recommendation.reason)}${criteria ? `<br><span class="muted">${criteria}</span>` : ""}</li>`;
  }).join("");
  panel.innerHTML = `<h2>Kết quả hỗ trợ từ IA · ${escapeHtml(analysis.at)}</h2><p>Đã kiểm tra yêu cầu kỹ thuật, số lượng và đơn vị tính trước khi xếp hạng. Báo giá vượt dự toán được giữ lại để người mua sắm xem xét.</p><ul class="check-list">${recommendations}</ul><p class="muted">IA không chọn thay Bộ phận mua sắm và không tự phê duyệt.</p>`;
}

function renderProposal() {
  const target = byId("proposalTable");
  if (!target) return;
  const proposal = state.proposals[state.proposals.length - 1];
  if (!proposal) {
    target.innerHTML = `<tr><td class="empty-state" colspan="7">Chưa có đề xuất. Chạy phân tích IA rồi tạo đề xuất.</td></tr>`;
    byId("proposalStatus").textContent = "Chưa tạo";
    return;
  }
  const rfq = recordByCode(state.rfqs, proposal.rfqCode);
  byId("proposalStatus").textContent = "Mã " + proposal.code + " · " + proposal.status;
  const editable = ["Bản nháp", "Trả về"].includes(proposal.status) && activeRole === "Bộ phận Mua sắm";
  target.innerHTML = proposal.items.map((item) => {
    const line = lineById(rfq, item.lineId);
    const analysis = state.analyses[proposal.rfqCode];
    const suggestion = analysis && analysis.recommendations.find((entry) => entry.lineId === item.lineId);
    const recommendedQuote = suggestion && recordByCode(state.quotations, suggestion.quoteCode);
    const options = validQuotes(rfq).filter((quote) => quote.details.some((detail) => detail.lineId === item.lineId && detail.specificationMatch)).map((quote) => `<option value="${escapeHtml(quote.code)}" ${quote.code === item.selectedQuote ? "selected" : ""}>${escapeHtml(quote.supplier)} · ${escapeHtml(quote.code)}</option>`).join("");
    const selectedQuote = recordByCode(state.quotations, item.selectedQuote);
    const selectedDetail = selectedQuote && selectedQuote.details.find((detail) => detail.lineId === item.lineId);
    return `<tr data-proposal-line="${escapeHtml(item.lineId)}"><td>${escapeHtml(line ? line.category : "")}<br><b>${escapeHtml(line ? line.item : item.lineId)}</b></td><td>${recommendedQuote ? escapeHtml(recommendedQuote.supplier) + " · " + Number(suggestion.score) + "/100" : "Không có đề xuất đạt yêu cầu"}</td><td><select class="proposal-supplier" aria-label="Nhà cung cấp được chọn" ${editable ? "" : "disabled"}><option value="">Chọn báo giá</option>${options}</select><span class="muted">${selectedQuote ? escapeHtml(selectedQuote.supplier) : ""}</span></td><td class="num">${selectedDetail ? money(selectedDetail.unitPrice, rfq.currency) : "—"}</td><td><textarea class="proposal-reason" rows="2" aria-label="Căn cứ lựa chọn" ${editable ? "" : "disabled"}>${escapeHtml(item.reason)}</textarea></td><td><select class="proposal-commitment" aria-label="Hình thức cam kết" ${editable ? "" : "disabled"}><option value="">Chọn hình thức</option><option value="Lập hợp đồng" ${item.commitment === "Lập hợp đồng" ? "selected" : ""}>Lập hợp đồng</option><option value="Không lập hợp đồng" ${item.commitment === "Không lập hợp đồng" ? "selected" : ""}>Không lập hợp đồng</option></select></td><td><textarea class="proposal-change-reason" rows="2" aria-label="Lý do đổi nhà cung cấp" ${editable ? "" : "disabled"}>${escapeHtml(item.changeReason)}</textarea></td></tr>`;
  }).join("");
  byId("proposalJustification").value = proposal.justification || "";
  byId("proposalJustification").disabled = !editable;
  byId("proposalHistory").innerHTML = proposal.history.length ? proposal.history.map((entry) => `<li>${escapeHtml(entry.at)} · ${escapeHtml(entry.actor)} · ${escapeHtml(entry.decision)}${entry.comments ? " — " + escapeHtml(entry.comments) : ""}</li>`).join("") : "<li>Chưa có quyết định được ghi nhận.</li>";
  updateRoleControls();
}

function renderContracts() {
  const target = byId("contractTable");
  if (!target) return;
  target.innerHTML = state.contracts.map((contract) => {
    const activate = contract.status !== "Đang hiệu lực" && state.orders.some((order) => order.contractCode === contract.code && order.status === "Đã duyệt");
    const sourceProposal = contract.proposalCode ? "Đề xuất " + contract.proposalCode : "Hợp đồng khung";
    return `<tr><td><b>${escapeHtml(contract.code)}</b><br>${escapeHtml(contract.name)}</td><td>${escapeHtml(contract.supplier)}</td><td>${escapeHtml(contract.type)}<br><span class="muted">${escapeHtml(sourceProposal)}</span></td><td>${dateText(contract.startDate)} – ${dateText(contract.endDate)}</td><td class="num">${money(contract.value)}</td><td class="num">${money(contract.usedValue)}</td><td class="plain-state">${escapeHtml(contract.status)}</td><td class="table-actions">${contract.status === "Bản nháp" ? `<button type="button" data-action="start-negotiation" data-id="${escapeHtml(contract.code)}" data-requires-role="Bộ phận Mua sắm">Bắt đầu đàm phán</button>` : ""}${contract.status === "Đang đàm phán" ? `<button type="button" data-action="negotiation-result" data-id="${escapeHtml(contract.code)}" data-result="Thành công" data-requires-role="Bộ phận Mua sắm">Ghi nhận thành công</button><button type="button" data-action="negotiation-result" data-id="${escapeHtml(contract.code)}" data-result="Không thành công" data-requires-role="Bộ phận Mua sắm">Ghi nhận không thành công</button>` : ""}${contract.status === "Chờ hoàn thiện hồ sơ" ? `<button type="button" data-action="finalize-contract" data-id="${escapeHtml(contract.code)}" data-requires-role="Bộ phận Mua sắm">Ghi nhận hồ sơ đã ký</button>` : ""}${activate ? `<button type="button" data-action="activate-contract" data-id="${escapeHtml(contract.code)}" data-requires-role="Bộ phận Mua sắm">Kích hoạt hợp đồng</button>` : ""}</td></tr>`;
  }).join("") || `<tr><td class="empty-state" colspan="8">Chưa có hợp đồng.</td></tr>`;
}

function budgetCheck(order) {
  const messages = [];
  let valid = true;
  const reservedByBudget = new Map();
  order.lines.forEach((line) => {
    const budget = recordByCode(state.budgets, line.budgetCode);
    if (!budget) {
      valid = false;
      messages.push(line.item + ": Không tìm thấy ngân sách phân bổ " + line.budgetCode + ".");
      return;
    }
    if (budget.status !== "Đã duyệt" || budget.periodStatus !== "Đang hiệu lực") {
      valid = false;
      messages.push(line.item + ": Ngân sách chưa được duyệt, đang đóng băng hoặc kỳ không hiệu lực.");
      return;
    }
    if (line.costCenter !== budget.costCenter) {
      valid = false;
      messages.push(line.item + ": đơn vị chịu phí không khớp ngân sách " + budget.code + ".");
      return;
    }
    const occupied = state.orders.filter((other) => other.code !== order.code && ["Chờ phê duyệt", "Đã duyệt", "Đã phát hành"].includes(other.status))
      .flatMap((other) => other.lines.filter((otherLine) => otherLine.budgetCode === line.budgetCode));
    const remaining = Number(budget.limit) - occupied.reduce((sum, occupiedLine) => sum + amountForLine(occupiedLine) * (1 + Number(occupiedLine.vat || 0) / 100), 0) - (reservedByBudget.get(line.budgetCode) || 0);
    const amount = amountForLine(line) * (1 + Number(line.vat || 0) / 100);
    reservedByBudget.set(line.budgetCode, (reservedByBudget.get(line.budgetCode) || 0) + amount);
    if (amount > remaining) {
      valid = false;
      messages.push(line.item + ": vượt " + money(amount - remaining) + " so với hạn mức còn lại " + money(remaining) + ".");
    } else {
      messages.push(line.item + ": đạt điều kiện; còn " + money(remaining - amount) + " sau khi tính dòng này.");
    }
  });
  return { valid, messages, at: new Date().toLocaleString("vi-VN") };
}

function runBudgetCheck(order) {
  const result = budgetCheck(order);
  order.checks = order.checks || [];
  order.checks.push({ at: result.at, result: result.valid ? "Đạt điều kiện" : "Không đạt", details: result.messages });
  if (!result.valid) order.status = "Vượt ngân sách";
  else if (["Vượt ngân sách", "Trả về chỉnh sửa"].includes(order.status)) order.status = "Bản nháp";
  return result;
}

function renderOrders() {
  const target = byId("orderTable");
  if (!target) return;
  target.innerHTML = state.orders.map((order) => {
    const lastCheck = order.checks[order.checks.length - 1];
    const preTax = order.lines.reduce((sum, line) => sum + amountForLine(line), 0);
    const tax = order.lines.reduce((sum, line) => sum + amountForLine(line) * Number(line.vat || 0) / 100, 0);
    const lines = order.lines.map((line) => escapeHtml(line.item) + " · " + Number(line.quantity) + " " + escapeHtml(line.unit) + "<br><span class=\"muted\">" + escapeHtml(line.costCenter) + " · " + escapeHtml(line.sourceRef || "") + "</span>").join("<br>");
    const actions = [];
    if (["Bản nháp", "Vượt ngân sách", "Trả về chỉnh sửa"].includes(order.status)) actions.push(`<button type="button" data-action="edit-po" data-id="${escapeHtml(order.code)}" data-requires-role="Bộ phận Mua sắm">Điều chỉnh</button>`);
    if (["Bản nháp", "Vượt ngân sách", "Trả về chỉnh sửa"].includes(order.status)) actions.push(`<button type="button" data-action="check-po" data-id="${escapeHtml(order.code)}" data-requires-role="Bộ phận Mua sắm">Kiểm tra lại</button>`);
    if (order.status === "Bản nháp" && lastCheck && lastCheck.result === "Đạt điều kiện") actions.push(`<button type="button" data-action="submit-po" data-id="${escapeHtml(order.code)}" data-requires-role="Bộ phận Mua sắm">Gửi duyệt</button>`);
    return `<tr><td><b>${escapeHtml(order.code)}</b><br><span class="muted">${escapeHtml(order.source)}</span></td><td>${escapeHtml(order.supplier)}<br><span class="muted">${escapeHtml(order.contractCode || "Không lập hợp đồng")}</span></td><td>${lines}</td><td>${order.lines.map((line) => escapeHtml(line.budgetCode)).join("<br>")}</td><td class="num">${money(preTax)}</td><td class="num">${money(tax)}</td><td class="num">${money(preTax + tax)}</td><td class="plain-state">${lastCheck ? escapeHtml(lastCheck.result) : "Chưa kiểm tra"}</td><td class="plain-state">${escapeHtml(order.status)}</td><td class="table-actions">${actions.join("")}</td></tr>`;
  }).join("") || `<tr><td class="empty-state" colspan="10">Chưa có đơn đặt hàng.</td></tr>`;
  renderBudgetSummary();
}

function renderBudgetSummary() {
  const details = byId("budgetDetails");
  const summary = byId("budgetSummary");
  if (!details || !summary) return;
  const recent = state.orders.filter((order) => order.checks.length).slice(-3).reverse();
  details.innerHTML = recent.map((order) => {
    const result = order.checks[order.checks.length - 1];
    return `<div class="ia-fact"><b>${escapeHtml(order.code)} · ${escapeHtml(result.at)} · ${escapeHtml(result.result)}</b><ul class="check-list">${result.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul></div>`;
  }).join("");
  summary.textContent = recent.length ? "Đã lưu " + recent.length + " kết quả kiểm tra gần nhất. PO vượt hạn mức không thể gửi xét duyệt." : "Kết quả kiểm tra sẽ hiển thị sau khi lưu hoặc chạy kiểm tra lại.";
}

function renderPoApprovals() {
  const target = byId("poApprovalTable");
  if (!target) return;
  const items = state.orders.filter((order) => order.status !== "Bản nháp" && order.status !== "Vượt ngân sách");
  byId("poApprovalCount").textContent = "Tổng cộng: " + items.length + " đơn";
  target.innerHTML = items.map((order) => {
    const lastCheck = order.checks[order.checks.length - 1];
    let actions = "";
    if (order.status === "Chờ phê duyệt") actions = `<button type="button" data-action="approve-po" data-id="${escapeHtml(order.code)}" data-requires-role="Cấp phê duyệt">Duyệt</button><button type="button" data-action="return-po" data-id="${escapeHtml(order.code)}" data-requires-role="Cấp phê duyệt">Trả về</button><button type="button" data-action="reject-po" data-id="${escapeHtml(order.code)}" data-requires-role="Cấp phê duyệt">Từ chối</button>`;
    if (order.status === "Đã duyệt") {
      const contract = recordByCode(state.contracts, order.contractCode);
      if (contract && contract.status !== "Đang hiệu lực") actions = `<button type="button" data-action="activate-contract" data-id="${escapeHtml(contract.code)}" data-requires-role="Bộ phận Mua sắm">Kích hoạt hợp đồng</button>`;
      else actions = `<button type="button" data-action="issue-po" data-id="${escapeHtml(order.code)}" data-requires-role="Bộ phận Mua sắm">Phát hành PO</button>`;
    }
    return `<tr><td><b>${escapeHtml(order.code)}</b></td><td>${escapeHtml(order.supplier)}</td><td>${escapeHtml(order.contractCode || order.source)}</td><td class="num">${money(totalForOrder(order))}</td><td class="plain-state">${lastCheck ? escapeHtml(lastCheck.result) : "Chưa kiểm tra"}</td><td class="plain-state">${escapeHtml(order.status)}</td><td class="table-actions">${actions}</td></tr>`;
  }).join("") || `<tr><td class="empty-state" colspan="7">Chưa có PO chờ xử lý ở chặng này.</td></tr>`;
  const history = state.orders.flatMap((order) => order.history.map((entry) => ({ ...entry, orderCode: order.code })));
  byId("poApprovalHistory").innerHTML = history.length ? history.map((entry) => `<li>${escapeHtml(entry.at)} · ${escapeHtml(entry.orderCode)} · ${escapeHtml(entry.actor)} · ${escapeHtml(entry.decision)}${entry.comments ? " — " + escapeHtml(entry.comments) : ""}</li>`).join("") : "<li>Chưa có quyết định phê duyệt.</li>";
}

function renderReceipts() {
  const target = byId("receiptTable");
  if (!target) return;
  target.innerHTML = state.receipts.map((receipt) => {
    const order = recordByCode(state.orders, receipt.orderCode);
    return `<tr><td><b>${escapeHtml(receipt.code)}</b></td><td>${escapeHtml(receipt.orderCode)}</td><td>${escapeHtml(order ? order.supplier : "—")}</td><td>${dateText(receipt.date)}</td><td class="num">${Number(receipt.received)}</td><td class="num">${Number(receipt.accepted)} / ${Number(receipt.rejected)}</td><td class="plain-state">${escapeHtml(receipt.status)}</td><td>${escapeHtml(receipt.note || "—")}</td></tr>`;
  }).join("") || `<tr><td class="empty-state" colspan="8">Chưa có phiếu nhận hàng.</td></tr>`;
}

function renderOverview() {
  if (!byId("workQueue")) return;
  byId("metricRequests").textContent = String(state.requisitions.filter((item) => ["Bản nháp", "Chờ phê duyệt", "Trả về chỉnh sửa"].includes(item.status)).length).padStart(2, "0");
  byId("metricRfqs").textContent = String(state.rfqs.filter((item) => item.status === "Đang chào giá").length).padStart(2, "0");
  byId("metricOrders").textContent = String(state.orders.filter((item) => ["Vượt ngân sách", "Chờ phê duyệt", "Đã duyệt"].includes(item.status)).length).padStart(2, "0");
  byId("metricReceipts").textContent = String(state.receipts.length).padStart(2, "0");
  const tasks = [];
  if (state.requisitions.some((item) => item.status === "Chờ phê duyệt")) tasks.push(["Phiếu yêu cầu", "Xét duyệt PYC đang chờ", "Cấp phê duyệt", "requests"]);
  if (state.requisitions.some((item) => item.status === "Đã duyệt")) tasks.push(["Phiếu yêu cầu", "Tiếp nhận PYC đã duyệt", "Bộ phận Mua sắm", "requests"]);
  if (state.orders.some((item) => item.status === "Vượt ngân sách")) tasks.push(["Đơn đặt hàng", "Điều chỉnh PO vượt hạn mức", "Bộ phận Mua sắm", "orders"]);
  if (state.orders.some((item) => item.status === "Chờ phê duyệt")) tasks.push(["Duyệt PO", "Xem xét PO đã đạt kiểm tra ngân sách", "Cấp phê duyệt", "po-approval"]);
  if (!tasks.length) tasks.push(["Quá trình mua sắm", "Không có việc cần xử lý", "—", "overview"]);
  byId("workQueue").innerHTML = tasks.map(([stage, task, role, page]) => `<tr><td>${escapeHtml(stage)}</td><td>${escapeHtml(task)}</td><td class="plain-state">${escapeHtml(role)}</td><td><a href="${page === "overview" ? "index.html" : page === "po-approval" ? "phe-duyet-po.html" : page === "orders" ? "don-dat-hang.html" : "phieu-yeu-cau.html"}">Mở danh sách</a></td></tr>`).join("");
}

function renderAll() {
  renderPageChrome();
  renderOverview();
  renderRequests();
  renderRfqs();
  renderQuotations();
  renderAnalysis();
  renderProposal();
  renderContracts();
  renderOrders();
  renderPoApprovals();
  renderReceipts();
  updateRoleControls();
}

function requestForm(request) {
  const item = request ? request.items[0] : {};
  const plans = ["KHMS-2026-04", "KHMS-2026-03"];
  return `
    <input type="hidden" name="code" value="${escapeHtml(request ? request.code : "")}" />
    <div class="content-grid">
      <div class="field"><label for="requestPlan">Kế hoạch mua sắm đã duyệt *</label><select id="requestPlan" name="plan" required>${plans.map((plan) => `<option ${request && request.plan === plan ? "selected" : ""}>${plan}</option>`).join("")}</select><div class="form-error" data-error="plan"></div></div>
      <div class="field"><label for="requestPeriod">Kỳ mua sắm *</label><input id="requestPeriod" name="period" required value="${escapeHtml(request ? request.period : "Kỳ 04/2026")}" /><div class="form-error" data-error="period"></div></div>
      <div class="field"><label for="requestDepartment">Đơn vị yêu cầu *</label><input id="requestDepartment" name="department" required value="${escapeHtml(request ? request.department : "")}" /><div class="form-error" data-error="department"></div></div>
      <div class="field"><label for="requestOwner">Người lập *</label><input id="requestOwner" name="owner" required value="${escapeHtml(request ? request.owner : "")}" /><div class="form-error" data-error="owner"></div></div>
      <div class="field"><label for="requestCurrency">Loại tiền tệ *</label><select id="requestCurrency" name="currency"><option value="VND">VND</option><option value="USD" ${request && request.currency === "USD" ? "selected" : ""}>USD</option><option value="EUR" ${request && request.currency === "EUR" ? "selected" : ""}>EUR</option></select></div>
      <div class="field"><label for="requestPriority">Mức độ ưu tiên</label><select id="requestPriority" name="priority"><option>Bình thường</option><option ${request && request.priority === "Cao" ? "selected" : ""}>Cao</option></select></div>
      <div class="field"><label for="requestCategory">Danh mục hàng hóa *</label><input id="requestCategory" name="category" required value="${escapeHtml(item.category || "")}" /><div class="form-error" data-error="category"></div></div>
      <div class="field"><label for="requestItem">Tên mặt hàng *</label><input id="requestItem" name="item" required value="${escapeHtml(item.item || "")}" /><div class="form-error" data-error="item"></div></div>
      <div class="field full"><label for="requestSpecification">Yêu cầu kỹ thuật *</label><textarea id="requestSpecification" name="specification" rows="2" required>${escapeHtml(item.specification || "")}</textarea><div class="form-error" data-error="specification"></div></div>
      <div class="field"><label for="requestUnit">Đơn vị tính *</label><input id="requestUnit" name="unit" required value="${escapeHtml(item.unit || "Cái")}" /><div class="form-error" data-error="unit"></div></div>
      <div class="field"><label for="requestQuantity">Số lượng *</label><input id="requestQuantity" name="quantity" type="number" min="1" step="1" data-integer-step="true" required value="${escapeHtml(item.quantity || "")}" /><div class="form-error" data-error="quantity"></div></div>
      <div class="field"><label for="requestUnitPrice">Đơn giá dự toán *</label><input id="requestUnitPrice" name="unitPrice" type="number" min="1" required value="${escapeHtml(item.unitPrice || "")}" /><div class="form-error" data-error="unitPrice"></div></div>
      <div class="field"><label for="requestVat">Thuế suất VAT (%)</label><input id="requestVat" name="vat" type="number" min="0" max="100" value="${escapeHtml(item.vat == null ? 10 : item.vat)}" /></div>
      <div class="field"><label for="requestDeliveryDate">Ngày giao yêu cầu *</label><input id="requestDeliveryDate" name="deliveryDate" type="date" required value="${escapeHtml(item.deliveryDate || "")}" /><div class="form-error" data-error="deliveryDate"></div></div>
      <div class="field"><label for="requestLocation">Địa điểm giao *</label><input id="requestLocation" name="location" required value="${escapeHtml(item.location || "")}" /><div class="form-error" data-error="location"></div></div>
      <div class="field full"><label for="requestJustification">Giải trình chung *</label><textarea id="requestJustification" name="justification" rows="3" required>${escapeHtml(request ? request.justification : "")}</textarea><div class="form-error" data-error="justification"></div></div>
    </div>`;
}

function rfqForm() {
  const lines = pendingGroupedLines.map(({ request, item }) => `${request.code} · ${item.item}`);
  return `
    <input type="hidden" name="sourceLines" value="${escapeHtml(pendingGroupedLines.map(({ request, item }) => request.code + "|" + item.id).join(","))}" />
    <div class="content-grid">
      <div class="field"><label for="rfqPeriod">Kỳ mua sắm *</label><input id="rfqPeriod" name="period" required value="Kỳ 04/2026" /><div class="form-error" data-error="period"></div></div>
      <div class="field"><label for="rfqCurrency">Loại tiền tệ *</label><select id="rfqCurrency" name="currency"><option value="VND" ${pendingGroupedLines[0] && pendingGroupedLines[0].request.currency === "VND" ? "selected" : ""}>VND</option><option value="USD" ${pendingGroupedLines[0] && pendingGroupedLines[0].request.currency === "USD" ? "selected" : ""}>USD</option><option value="EUR" ${pendingGroupedLines[0] && pendingGroupedLines[0].request.currency === "EUR" ? "selected" : ""}>EUR</option></select></div>
      <div class="field full"><label>Dòng PYC đã chọn</label><div class="field-help">${lines.map(escapeHtml).join("<br>") || "Chưa chọn dòng PYC."}</div></div>
      <div class="field full"><label for="rfqJustification">Giải trình chung *</label><textarea id="rfqJustification" name="justification" rows="3" required></textarea><div class="form-error" data-error="justification"></div></div>
    </div>`;
}

function dossierForm(rfq) {
  const supplierOptions = ["Công ty Sao Việt", "Thiết bị Minh Long", "Điện tử Thành Công", "Công nghệ Bắc Á"];
  const existing = rfq.dossierDraft || {};
  return `
    <input type="hidden" name="rfqCode" value="${escapeHtml(rfq.code)}" />
    <div class="content-grid">
      <div class="field full"><label for="dossierName">Tên hồ sơ chào giá *</label><input id="dossierName" name="name" required value="${escapeHtml(existing.name || rfq.dossierName || "")}" /><div class="form-error" data-error="name"></div></div>
      <div class="field"><label for="dossierDeadline">Hạn nộp báo giá *</label><input id="dossierDeadline" name="deadline" type="date" required value="${escapeHtml(existing.deadline || rfq.deadline || "")}" /><div class="form-error" data-error="deadline"></div></div>
      <div class="field"><label for="dossierValidity">Hiệu lực tối thiểu (ngày) *</label><input id="dossierValidity" name="minValidity" type="number" min="1" required value="${escapeHtml(existing.minValidity || rfq.minValidity || 30)}" /><div class="form-error" data-error="minValidity"></div></div>
      <fieldset class="field full"><legend>Nhà cung cấp có hồ sơ đã duyệt *</legend><div class="selection-list">${supplierOptions.map((supplier, index) => `<label class="selection-row" for="supplierInvite${index}"><input id="supplierInvite${index}" type="checkbox" name="suppliers" value="${escapeHtml(supplier)}" ${((existing.invited || rfq.invited || []).includes(supplier)) ? "checked" : ""} />${escapeHtml(supplier)}</label>`).join("")}</div><div class="form-error" data-error="suppliers"></div></fieldset>
      <div class="field"><label for="weightPrice">Trọng số giá (%) *</label><input id="weightPrice" name="weightPrice" type="number" min="0" max="100" required value="${escapeHtml(existing.criteria ? existing.criteria[0].weight : 40)}" /><div class="form-error" data-error="weightPrice"></div></div>
      <div class="field"><label for="weightTechnical">Trọng số kỹ thuật (%) *</label><input id="weightTechnical" name="weightTechnical" type="number" min="0" max="100" required value="${escapeHtml(existing.criteria ? existing.criteria[1].weight : 40)}" /><div class="form-error" data-error="weightTechnical"></div></div>
      <div class="field"><label for="weightDelivery">Trọng số giao hàng (%) *</label><input id="weightDelivery" name="weightDelivery" type="number" min="0" max="100" required value="${escapeHtml(existing.criteria ? existing.criteria[2].weight : 20)}" /><div class="form-error" data-error="weightDelivery"></div></div>
      <div class="field"><label>Tổng trọng số</label><input value="100% theo điều kiện lưu" readonly /></div>
      <div class="field full"><label for="dossierPayment">Điều khoản thanh toán</label><textarea id="dossierPayment" name="payment" rows="2">${escapeHtml(existing.payment || "Theo thỏa thuận trong báo giá")}</textarea></div>
      <div class="field full"><label for="dossierDelivery">Điều kiện giao hàng</label><textarea id="dossierDelivery" name="delivery" rows="2">${escapeHtml(existing.delivery || "Giao đến địa điểm ghi trong từng dòng RFQ")}</textarea></div>
      <div class="field full"><label for="dossierChange">Nội dung thay đổi và hạn nộp mới${rfq.currentVersion ? " *" : ""}</label><textarea id="dossierChange" name="change" rows="2" ${rfq.currentVersion ? "required" : ""}>${escapeHtml(existing.change || "")}</textarea><div class="form-error" data-error="change"></div></div>
    </div>`;
}

function newContractForm() {
  const eligible = state.proposals.filter((proposal) => proposal.status === "Đã duyệt" && proposal.items.some((item) => item.commitment === "Lập hợp đồng"));
  if (!eligible.length) return "";
  return `
    <div class="content-grid">
      <div class="field full"><label for="contractProposal">Đề xuất NCC đã duyệt *</label><select id="contractProposal" name="proposalCode" required>${eligible.map((proposal) => `<option value="${escapeHtml(proposal.code)}">${escapeHtml(proposal.code)} · ${escapeHtml(proposal.rfqCode)}</option>`).join("")}</select></div>
      <div class="field"><label for="contractCode">Mã hợp đồng *</label><input id="contractCode" name="code" required value="HD-2026-${String(32 + state.contracts.length).padStart(3, "0")}" /></div>
      <div class="field"><label for="contractName">Tên hợp đồng *</label><input id="contractName" name="name" required /></div>
      <div class="field"><label for="contractType">Loại hợp đồng *</label><select id="contractType" name="type"><option>Hợp đồng mua sắm</option><option>Hợp đồng khung</option></select></div>
      <div class="field"><label for="contractStart">Ngày hiệu lực *</label><input id="contractStart" name="startDate" type="date" required /></div>
      <div class="field"><label for="contractEnd">Ngày hết hạn *</label><input id="contractEnd" name="endDate" type="date" required /></div>
      <div class="field"><label for="contractValue">Giá trị hợp đồng *</label><input id="contractValue" name="value" type="number" min="1" required /></div>
    </div>`;
}

function orderForm(order) {
  const contracts = state.contracts.filter((contract) => ["Đang hiệu lực", "Chờ kích hoạt"].includes(contract.status));
  const approvedProposals = state.proposals.filter((proposal) => proposal.status === "Đã duyệt");
  if (!order && !contracts.length && !approvedProposals.length) return "";
  const choices = [
    ...contracts.map((contract) => `<option value="contract|${escapeHtml(contract.code)}">${escapeHtml(contract.code)} · ${escapeHtml(contract.supplier)} · ${escapeHtml(contract.status)}</option>`),
    ...approvedProposals.map((proposal) => `<option value="proposal|${escapeHtml(proposal.code)}">${escapeHtml(proposal.code)} · Báo giá đã duyệt</option>`)
  ].join("");
  const line = order ? order.lines[0] : {};
  return `
    <input type="hidden" name="code" value="${escapeHtml(order ? order.code : "")}" />
    <div class="content-grid">
      <div class="field full"><label for="poSource">Nguồn lập PO *</label><select id="poSource" name="source" required ${order ? "disabled" : ""}>${choices}</select><div class="form-error" data-error="source"></div></div>
      <div class="field"><label for="poSupplier">Nhà cung cấp *</label><input id="poSupplier" name="supplier" required readonly value="${escapeHtml(order ? order.supplier : "")}" /></div>
      <div class="field"><label for="poItem">Mặt hàng *</label><input id="poItem" name="item" required value="${escapeHtml(line.item || "")}" /></div>
      <div class="field"><label for="poQuantity">Số lượng *</label><input id="poQuantity" name="quantity" type="number" min="1" step="1" data-integer-step="true" required value="${escapeHtml(line.quantity || "")}" /><div class="form-error" data-error="quantity"></div></div>
      <div class="field"><label for="poUnit">Đơn vị tính *</label><input id="poUnit" name="unit" required value="${escapeHtml(line.unit || "Cái")}" /></div>
      <div class="field"><label for="poUnitPrice">Đơn giá theo nguồn *</label><input id="poUnitPrice" name="unitPrice" type="number" readonly value="${escapeHtml(line.unitPrice || "")}" /><small class="field-help">Không chỉnh sửa đơn giá tại PO.</small></div>
      <div class="field"><label for="poVat">Thuế suất VAT (%)</label><input id="poVat" name="vat" type="number" readonly value="${escapeHtml(line.vat == null ? 10 : line.vat)}" /></div>
      <div class="field"><label for="poCostCenter">Đơn vị chịu phí *</label><input id="poCostCenter" name="costCenter" required value="${escapeHtml(line.costCenter || "")}" /><div class="form-error" data-error="costCenter"></div></div>
      <div class="field"><label for="poBudget">Ngân sách phân bổ *</label><select id="poBudget" name="budgetCode" required><option value="">Chọn ngân sách</option>${state.budgets.map((budget) => `<option value="${escapeHtml(budget.code)}" ${line.budgetCode === budget.code ? "selected" : ""}>${escapeHtml(budget.code)} · ${escapeHtml(budget.status)} · ${escapeHtml(budget.periodStatus)}</option>`).join("")}</select><div class="form-error" data-error="budgetCode"></div></div>
      <div class="field"><label for="poLocation">Địa điểm giao hàng *</label><input id="poLocation" name="location" required value="${escapeHtml(line.location || "")}" /><div class="form-error" data-error="location"></div></div>
      <div class="field"><label for="poDeliveryDate">Ngày giao yêu cầu *</label><input id="poDeliveryDate" name="deliveryDate" type="date" required value="${escapeHtml(line.deliveryDate || "")}" /><div class="form-error" data-error="deliveryDate"></div></div>
      <div class="field full"><label for="poTerms">Điều khoản lấy từ hợp đồng/báo giá</label><textarea id="poTerms" name="terms" rows="2" readonly>${escapeHtml(order ? order.terms || "" : "")}</textarea></div>
    </div>`;
}

function validateForm(form) {
  const errors = {};
  form.querySelectorAll("[required]").forEach((field) => {
    if (!String(field.value || "").trim()) errors[field.name] = "Vui lòng nhập thông tin này.";
  });
  form.querySelectorAll('input[type="number"]').forEach((field) => {
    if (field.value === "") return;
    const value = Number(field.value);
    if (!Number.isFinite(value)) errors[field.name] = "Giá trị phải là số hợp lệ.";
    else if (field.min !== "" && value < Number(field.min)) errors[field.name] = "Giá trị tối thiểu là " + field.min + ".";
    else if (field.max !== "" && value > Number(field.max)) errors[field.name] = "Giá trị không được vượt quá " + field.max + ".";
    else if (field.dataset.integerStep === "true" && !Number.isInteger(value)) errors[field.name] = "Số lượng phải là số nguyên; mỗi lần tăng hoặc giảm là 1 đơn vị.";
  });
  const action = form.dataset.formAction;
  if (action === "dossier") {
    const total = ["weightPrice", "weightTechnical", "weightDelivery"].reduce((sum, name) => sum + Number(new FormData(form).get(name) || 0), 0);
    if (total !== 100) errors.weightPrice = "Tổng trọng số phải bằng 100%.";
    if (!new FormData(form).getAll("suppliers").length) errors.suppliers = "Chọn ít nhất một nhà cung cấp đã được duyệt.";
  }
  if (action === "request-decision" && new FormData(form).get("decision") !== "Duyệt" && !String(new FormData(form).get("comments") || "").trim()) errors.comments = "Vui lòng nhập ý kiến.";
  if (action === "proposal-decision" && !String(new FormData(form).get("comments") || "").trim()) errors.comments = "Vui lòng nhập ý kiến hoặc lý do.";
  if (action === "po-decision" && !String(new FormData(form).get("comments") || "").trim()) errors.comments = "Vui lòng nhập ý kiến hoặc lý do.";
  if (action === "negotiation-failed" && !String(new FormData(form).get("comments") || "").trim()) errors.comments = "Vui lòng nhập lý do đàm phán không thành công.";
  if (action === "receipt") {
    const data = new FormData(form);
    if (Number(data.get("received")) !== Number(data.get("accepted")) + Number(data.get("rejected"))) errors.received = "Số thực nhận phải bằng số được nghiệm thu cộng số không được nghiệm thu.";
    if (Number(data.get("accepted")) + Number(data.get("rejected")) > Number(data.get("ordered"))) errors.accepted = "Tổng số được và không được nghiệm thu không thể vượt số lượng PO còn lại.";
  }
  return errors;
}

function showFormErrors(form, errors) {
  const oldSummary = form.querySelector(".form-error-summary");
  if (oldSummary) oldSummary.remove();
  form.querySelectorAll("[data-error]").forEach((node) => {
    node.textContent = errors[node.dataset.error] ? "Lỗi: " + errors[node.dataset.error] : "";
  });
  form.querySelectorAll("[name]").forEach((field) => {
    if (errors[field.name]) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  });
  if (Object.keys(errors).length) {
    const summary = document.createElement("div");
    summary.className = "form-error-summary";
    summary.setAttribute("role", "alert");
    summary.setAttribute("tabindex", "-1");
    const heading = document.createElement("p");
    heading.textContent = "Có " + Object.keys(errors).length + " lỗi cần kiểm tra:";
    summary.appendChild(heading);
    const list = document.createElement("ul");
    Object.keys(errors).forEach((name) => {
      const item = document.createElement("li");
      const link = document.createElement("button");
      link.type = "button";
      link.textContent = name + ": " + errors[name];
      link.addEventListener("click", () => {
        const field = form.querySelector(`[name="${name}"]`);
        if (field) field.focus();
      });
      item.appendChild(link);
      list.appendChild(item);
    });
    summary.appendChild(list);
    byId("dialogBody").prepend(summary);
    summary.focus();
  }
  const first = Object.keys(errors)[0];
  if (first) {
    const field = form.querySelector(`[name="${first}"]`);
    if (field && !form.querySelector(".form-error-summary")) field.focus();
  }
}

function appendHistory(target, decision, comments) {
  target.history = target.history || [];
  target.history.push({ actor: activeRole, decision, comments: comments || "", at: new Date().toLocaleString("vi-VN") });
}

function nextCode(list, prefix) {
  const number = list.reduce((max, entry) => {
    const match = String(entry.code || "").match(/(\d+)$/);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0) + 1;
  return prefix + "-2026-" + String(number).padStart(3, "0");
}

function saveRequest(data) {
  const existing = data.get("code") && recordByCode(state.requisitions, data.get("code"));
  const item = {
    id: existing ? existing.items[0].id : (data.get("code") || "NEW") + "-1",
    category: String(data.get("category")).trim(), item: String(data.get("item")).trim(),
    specification: String(data.get("specification")).trim(), unit: String(data.get("unit")).trim(),
    quantity: Number(data.get("quantity")), unitPrice: Number(data.get("unitPrice")),
    vat: Number(data.get("vat") || 0), deliveryDate: data.get("deliveryDate"), location: String(data.get("location")).trim(),
    framework: existing ? existing.items[0].framework : false, rfqCode: existing ? existing.items[0].rfqCode : ""
  };
  if (existing) {
    existing.plan = String(data.get("plan"));
    existing.period = String(data.get("period"));
    existing.department = String(data.get("department")).trim();
    existing.owner = String(data.get("owner")).trim();
    existing.currency = String(data.get("currency"));
    existing.priority = String(data.get("priority"));
    existing.justification = String(data.get("justification")).trim();
    existing.items[0] = item;
    existing.status = "Bản nháp";
    showToast("Đã lưu thay đổi PYC ở trạng thái bản nháp.");
  } else {
    const request = { code: nextCode(state.requisitions, "PYC"), plan: String(data.get("plan")), period: String(data.get("period")), department: String(data.get("department")).trim(), owner: String(data.get("owner")).trim(), currency: String(data.get("currency")), priority: String(data.get("priority")), justification: String(data.get("justification")).trim(), status: "Bản nháp", items: [item], history: [] };
    item.id = request.code + "-1";
    state.requisitions.unshift(request);
    showToast("Đã lưu PYC ở trạng thái bản nháp.");
  }
}

function createRfq(data) {
  const sourceKeys = String(data.get("sourceLines") || "").split(",").filter(Boolean);
  if (!sourceKeys.length) {
    showToast("Chọn ít nhất một dòng PYC đã tiếp nhận.");
    return false;
  }
  const selected = sourceKeys.map((key) => {
    const [requestCode, itemId] = key.split("|");
    const request = recordByCode(state.requisitions, requestCode);
    return request && { request, item: request.items.find((line) => line.id === itemId) };
  }).filter((entry) => entry && entry.item);
  if (!selected.length || selected.some(({ request, item }) => request.status !== "Đã tiếp nhận" || item.framework || item.rfqCode)) {
    showToast("Một hoặc nhiều dòng PYC đã được phân luồng hoặc không còn khả dụng.");
    return false;
  }
  const currencies = [...new Set(selected.map((entry) => entry.request.currency))];
  if (currencies.length !== 1 || currencies[0] !== data.get("currency")) {
    showToast("Các phiếu gom chung phải cùng loại tiền tệ.");
    return false;
  }
  const grouped = new Map();
  selected.forEach(({ request, item }) => {
    const key = [item.category, item.item, item.specification, item.unit].join("|");
    const existing = grouped.get(key);
    if (existing) {
      existing.quantity += Number(item.quantity);
      existing.estimated += amountForLine(item);
      existing.source += ", " + request.code + " / " + item.id;
      existing.sourceLines.push({ requestCode: request.code, itemId: item.id });
    } else {
      grouped.set(key, {
        id: "RFQ-L" + String(grouped.size + 1).padStart(2, "0"), category: item.category, item: item.item,
        specification: item.specification, unit: item.unit, quantity: Number(item.quantity), estimated: amountForLine(item),
        source: request.code + " / " + item.id, sourceLines: [{ requestCode: request.code, itemId: item.id }]
      });
    }
    item.rfqCode = "pending";
  });
  const rfq = { code: nextCode(state.rfqs, "RFQ"), period: String(data.get("period")), currency: String(data.get("currency")), justification: String(data.get("justification")).trim(), status: "Bản nháp", lines: [...grouped.values()], currentVersion: 0, dossierName: "", deadline: "", minValidity: 0, criteria: [], invited: [], invitations: [], versions: [] };
  rfq.lines.forEach((line) => line.sourceLines.forEach((source) => {
    const request = recordByCode(state.requisitions, source.requestCode);
    const item = request && request.items.find((entry) => entry.id === source.itemId);
    if (item) item.rfqCode = rfq.code;
  }));
  state.rfqs.unshift(rfq);
  showToast("Đã gom " + selected.length + " dòng thành " + rfq.lines.length + " dòng RFQ.");
  return true;
}

function saveDossier(data) {
  const rfq = recordByCode(state.rfqs, data.get("rfqCode"));
  if (!rfq) {
    showToast("Không tìm thấy RFQ cần cập nhật.");
    return;
  }
  const criteria = [
    { name: "Giá", weight: Number(data.get("weightPrice")) },
    { name: "Kỹ thuật", weight: Number(data.get("weightTechnical")) },
    { name: "Giao hàng", weight: Number(data.get("weightDelivery")) }
  ];
  rfq.dossierDraft = {
    name: String(data.get("name")).trim(), deadline: String(data.get("deadline")), minValidity: Number(data.get("minValidity")),
    invited: data.getAll("suppliers"), criteria, payment: String(data.get("payment") || "").trim(),
    delivery: String(data.get("delivery") || "").trim(), change: String(data.get("change") || "").trim()
  };
  persist();
  renderRfqs();
  closeDialog();
  showToast("Đã lưu hồ sơ chào giá dạng nháp. Phát hành để tạo kỳ chào giá.");
}

function issueDossier(rfq) {
  if (!rfq.dossierDraft) {
    showToast("Tạo hoặc chỉnh sửa hồ sơ chào giá trước khi phát hành.");
    return;
  }
  const draft = rfq.dossierDraft;
  if (draft.criteria.reduce((sum, criterion) => sum + criterion.weight, 0) !== 100 || !draft.invited.length) {
    showToast("Hồ sơ chưa đủ tiêu chí 100% hoặc chưa chọn nhà cung cấp.");
    return;
  }
  const version = rfq.currentVersion + 1;
  rfq.currentVersion = version;
  rfq.dossierName = draft.name;
  rfq.deadline = draft.deadline;
  rfq.minValidity = draft.minValidity;
  rfq.criteria = draft.criteria;
  rfq.invited = draft.invited;
  rfq.invitations = draft.invited.map((supplier) => ({ supplier, status: "Đã gửi lời mời", version }));
  rfq.versions.push({ version, name: draft.name, change: draft.change || (version === 1 ? "Phát hành lần đầu" : "Cập nhật hồ sơ"), deadline: draft.deadline, issuedAt: new Date().toLocaleDateString("vi-VN") });
  rfq.status = "Đang chào giá";
  delete rfq.dossierDraft;
  persist();
  renderAll();
  showToast("Đã phát hành lần " + version + " và lưu lịch sử phát hành.");
}

function proposalDecision(proposal, decision, comments) {
  if (proposal.status !== "Chờ duyệt") {
    showToast("Đề xuất không còn ở trạng thái chờ duyệt.");
    return;
  }
  const status = decision === "Duyệt" ? "Đã duyệt" : decision === "Trả về" ? "Trả về" : "Từ chối";
  proposal.status = status;
  appendHistory(proposal, status, comments);
  if (status === "Đã duyệt") {
    const rfq = recordByCode(state.rfqs, proposal.rfqCode);
    if (rfq) rfq.status = "Đã lựa chọn NCC";
  }
  persist();
  renderAll();
  closeDialog();
  showToast("Đã ghi nhận quyết định: " + status + ".");
}

function createContract(data) {
  const proposal = recordByCode(state.proposals, data.get("proposalCode"));
  if (!proposal || proposal.status !== "Đã duyệt") {
    showToast("Chỉ tạo hợp đồng từ đề xuất NCC đã duyệt.");
    return false;
  }
  const chosen = proposal.items.find((item) => item.commitment === "Lập hợp đồng");
  const quote = chosen && recordByCode(state.quotations, chosen.selectedQuote);
  if (!quote) {
    showToast("Đề xuất không có báo giá hợp lệ cho hình thức lập hợp đồng.");
    return false;
  }
  const contractQuotes = proposal.items.filter((item) => item.commitment === "Lập hợp đồng").map((item) => recordByCode(state.quotations, item.selectedQuote));
  if (contractQuotes.some((item) => !item || item.supplier !== quote.supplier)) {
    showToast("Một hợp đồng chỉ được tạo cho các mặt hàng cùng một nhà cung cấp.");
    return false;
  }
  if (recordByCode(state.contracts, String(data.get("code")).trim())) {
    showToast("Mã hợp đồng đã tồn tại.");
    return false;
  }
  const value = Number(data.get("value"));
  const contractItems = proposal.items.filter((item) => item.commitment === "Lập hợp đồng").map((item) => {
    const line = lineById(recordByCode(state.rfqs, proposal.rfqCode), item.lineId);
    const selectedQuote = recordByCode(state.quotations, item.selectedQuote);
    const detail = selectedQuote && selectedQuote.details.find((entry) => entry.lineId === item.lineId);
    return { item: line ? line.item : "", quantity: line ? line.quantity : 0, unit: line ? line.unit : "", unitPrice: detail ? detail.unitPrice : 0, vat: detail ? detail.vat : 0 };
  });
  const expectedValue = contractItems.reduce((sum, item) => sum + Number(item.quantity) * Number(item.unitPrice) * (1 + Number(item.vat) / 100), 0);
  if (value < expectedValue) {
    showToast("Giá trị hợp đồng không thể thấp hơn tổng giá trị các dòng được đề xuất.");
    return false;
  }
  const contract = {
    code: String(data.get("code")).trim(), name: String(data.get("name")).trim(), supplier: quote.supplier,
    type: String(data.get("type")), status: "Bản nháp", startDate: String(data.get("startDate")), endDate: String(data.get("endDate")),
    value, usedValue: 0, usedQuantity: 0, proposalCode: proposal.code, items: contractItems,
    documentName: "", negotiationReason: ""
  };
  if (new Date(contract.endDate) <= new Date(contract.startDate)) {
    showToast("Ngày hết hạn phải sau ngày hiệu lực.");
    return false;
  }
  state.contracts.unshift(contract);
  appendHistory(contract, "Tạo hồ sơ hợp đồng", "");
  return true;
}

function sourceDetails(source) {
  const [type, code] = String(source || "").split("|");
  if (type === "contract") {
    const contract = recordByCode(state.contracts, code);
    const item = contract && contract.items[0];
    return contract && item && typeof item === "object" ? { type, code, supplier: contract.supplier, contractCode: contract.code, item: item.item, unit: item.unit || "Cái", unitPrice: item.unitPrice, vat: item.vat, terms: "Theo điều khoản hợp đồng " + contract.code } : null;
  }
  if (type === "proposal") {
    const proposal = recordByCode(state.proposals, code);
    const chosen = proposal && proposal.items.find((entry) => entry.commitment === "Không lập hợp đồng");
    const quote = chosen && recordByCode(state.quotations, chosen.selectedQuote);
    const rfq = proposal && recordByCode(state.rfqs, proposal.rfqCode);
    const line = chosen && lineById(rfq, chosen.lineId);
    const detail = quote && quote.details.find((entry) => chosen && entry.lineId === chosen.lineId);
    return quote && line && detail ? { type, code: proposal.code, supplier: quote.supplier, contractCode: "", item: line.item, unit: line.unit, unitPrice: detail.unitPrice, vat: detail.vat, terms: detail.terms } : null;
  }
  return null;
}

function createOrder(data) {
  const source = sourceDetails(data.get("source"));
  if (!source) {
    showToast("Không tìm thấy nguồn hợp đồng hoặc đề xuất đã duyệt.");
    return false;
  }
  const order = {
    code: String(data.get("code") || nextCode(state.orders, "PO")).trim(),
    supplier: source.supplier, contractCode: source.contractCode, source: source.type === "contract" ? "Hợp đồng " + source.code : "Đề xuất " + source.code,
    terms: source.terms, status: "Bản nháp", checks: [], history: [],
    lines: [{
      item: source.item, quantity: Number(data.get("quantity")), unit: String(data.get("unit")).trim(),
      unitPrice: Number(source.unitPrice), vat: Number(source.vat || 0), budgetCode: String(data.get("budgetCode")),
      costCenter: String(data.get("costCenter")).trim(), location: String(data.get("location")).trim(),
      deliveryDate: String(data.get("deliveryDate")), sourceRef: source.code
    }]
  };
  if (recordByCode(state.orders, order.code)) {
    showToast("Mã PO đã tồn tại.");
    return false;
  }
  if (!validateContractCapacity(order)) return false;
  state.orders.unshift(order);
  runBudgetCheck(order);
  return true;
}

function saveOrderAdjustment(data) {
  const order = recordByCode(state.orders, data.get("code"));
  if (!order || !["Bản nháp", "Vượt ngân sách", "Trả về chỉnh sửa"].includes(order.status)) {
    showToast("PO này không còn được phép chỉnh sửa.");
    return false;
  }
  const line = order.lines[0];
  line.quantity = Number(data.get("quantity"));
  line.budgetCode = String(data.get("budgetCode"));
  line.costCenter = String(data.get("costCenter")).trim();
  line.location = String(data.get("location")).trim();
  line.deliveryDate = String(data.get("deliveryDate"));
  if (!validateContractCapacity(order)) return false;
  runBudgetCheck(order);
  showToast("Đã lưu điều chỉnh và chạy lại kiểm tra ngân sách.");
  return true;
}

function validateContractCapacity(order) {
  if (!order.contractCode) return true;
  const contract = recordByCode(state.contracts, order.contractCode);
  if (!contract) {
    showToast("Không tìm thấy hợp đồng làm căn cứ cho PO.");
    return false;
  }
  if (!["Đang hiệu lực", "Chờ kích hoạt"].includes(contract.status)) {
    showToast("Hợp đồng chưa đủ điều kiện lập hoặc điều chỉnh PO.");
    return false;
  }
  const reservingStatuses = ["Bản nháp", "Vượt ngân sách", "Trả về chỉnh sửa", "Chờ phê duyệt", "Đã duyệt"];
  const reservedOrders = state.orders.filter((other) => other.code !== order.code && other.contractCode === contract.code && reservingStatuses.includes(other.status));
  const reservedValue = reservedOrders.reduce((sum, other) => sum + totalForOrder(other), 0);
  const reservedQuantity = reservedOrders.reduce((sum, other) => sum + Number(other.lines[0].quantity), 0);
  const contractLine = contract.items.find((item) => item.item === order.lines[0].item);
  if (!contractLine) {
    showToast("Mặt hàng PO không nằm trong phạm vi hợp đồng.");
    return false;
  }
  if (Number(contract.usedValue) + reservedValue + totalForOrder(order) > Number(contract.value)) {
    showToast("Giá trị PO vượt giá trị còn lại của hợp đồng sau khi tính các PO đang xử lý.");
    return false;
  }
  if (Number(contract.usedQuantity || 0) + reservedQuantity + Number(order.lines[0].quantity) > Number(contractLine.quantity)) {
    showToast("Số lượng PO vượt số lượng còn lại theo hợp đồng.");
    return false;
  }
  return true;
}

function decideOrder(order, decision, comments) {
  if (order.status !== "Chờ phê duyệt") {
    showToast("PO không còn ở trạng thái chờ phê duyệt.");
    return;
  }
  const result = decision === "Duyệt" ? "Đã duyệt" : decision === "Trả về" ? "Trả về chỉnh sửa" : "Từ chối";
  order.status = result;
  appendHistory(order, result, comments);
  if (result === "Đã duyệt" && order.contractCode) {
    const contract = recordByCode(state.contracts, order.contractCode);
    if (contract && contract.status !== "Đang hiệu lực") contract.status = "Chờ kích hoạt";
  }
  persist();
  renderAll();
  closeDialog();
  showToast("Đã cập nhật " + order.code + ": " + result + ".");
}

function createReceipt(data) {
  const order = recordByCode(state.orders, data.get("orderCode"));
  if (!order || order.status !== "Đã phát hành") {
    showToast("Chỉ lập phiếu nhận cho PO đã phát hành.");
    return false;
  }
  const received = Number(data.get("received"));
  const accepted = Number(data.get("accepted"));
  const rejected = Number(data.get("rejected"));
  const remaining = remainingReceiptQuantity(order);
  if (received !== accepted + rejected || received > remaining || received <= 0) {
    showToast("Số lượng nhận phải khớp với kết quả nghiệm thu và không vượt số PO còn lại.");
    return false;
  }
  const receipt = {
    code: nextCode(state.receipts, "GRN"), orderCode: order.code, date: String(data.get("date")),
    received, accepted, rejected, note: String(data.get("note") || "").trim(),
    status: rejected > 0 ? "Nghiệm thu một phần" : "Đã nghiệm thu"
  };
  state.receipts.unshift(receipt);
  return true;
}

function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const errors = validateForm(form);
  showFormErrors(form, errors);
  if (Object.keys(errors).length) return;
  const data = new FormData(form);
  const action = form.dataset.formAction;
  let success = true;
  if (action === "request") saveRequest(data);
  if (action === "request-decision") {
    const request = recordByCode(state.requisitions, data.get("code"));
    if (!request || request.status !== "Chờ phê duyệt") success = false;
    else {
      const decision = data.get("decision");
      request.status = decision === "Duyệt" ? "Đã duyệt" : decision === "Trả về" ? "Trả về chỉnh sửa" : "Từ chối";
      appendHistory(request, request.status, data.get("comments"));
    }
  }
  if (action === "delete-request") success = deleteRequest(data);
  if (action === "rfq") success = createRfq(data);
  if (action === "dossier") {
    saveDossier(data);
    return;
  }
  if (action === "quote-rejection") {
    const quote = recordByCode(state.quotations, data.get("code"));
    if (!quote || quote.status !== "Chờ đối chiếu") success = false;
    else {
      quote.status = "Không tiếp nhận";
      quote.valid = false;
      quote.rejectionReason = String(data.get("comments")).trim();
    }
  }
  if (action === "proposal-decision") {
    const proposal = state.proposals[state.proposals.length - 1];
    proposalDecision(proposal, data.get("decision"), String(data.get("comments")).trim());
    return;
  }
  if (action === "negotiation-failed") {
    const contract = recordByCode(state.contracts, data.get("code"));
    if (!contract) success = false;
    else {
      contract.status = "Đàm phán không thành công";
      contract.negotiationReason = String(data.get("comments")).trim();
      const proposal = recordByCode(state.proposals, contract.proposalCode);
      if (proposal) proposal.status = "Trả về";
      appendHistory(contract, "Đàm phán không thành công", contract.negotiationReason);
    }
  }
  if (action === "contract") success = createContract(data);
  if (action === "contract-file") {
    const contract = recordByCode(state.contracts, data.get("code"));
    const document = data.get("document");
    if (!contract || contract.status !== "Chờ hoàn thiện hồ sơ" || !document || !document.name) success = false;
    else {
      contract.documentName = document.name;
      contract.status = "Chờ kích hoạt";
      appendHistory(contract, "Hồ sơ hợp đồng đã ký được lưu", document.name);
    }
  }
  if (action === "order") success = createOrder(data);
  if (action === "order-adjustment") success = saveOrderAdjustment(data);
  if (action === "po-decision") {
    const order = recordByCode(state.orders, data.get("code"));
    if (!order) success = false;
    else {
      decideOrder(order, data.get("decision"), String(data.get("comments")).trim());
      return;
    }
  }
  if (action === "receipt") success = createReceipt(data);
  if (!success) {
    showToast("Không thể hoàn tất thao tác. Kiểm tra trạng thái và dữ liệu được yêu cầu.");
    return;
  }
  persist();
  closeDialog();
  renderAll();
  if (action === "request") showToast("Đã lưu phiếu yêu cầu ở trạng thái bản nháp.");
  if (action === "rfq") showToast("Đã tạo yêu cầu báo giá dạng nháp.");
  if (action === "contract") showToast("Đã tạo hồ sơ hợp đồng dạng nháp.");
  if (action === "contract-file") showToast("Đã lưu hồ sơ hợp đồng đã ký; hợp đồng chờ kích hoạt sau khi PO đầu tiên được duyệt.");
  if (action === "order") showToast("Đã lưu PO và tự động kiểm tra ngân sách.");
  if (action === "receipt") showToast("Đã lưu phiếu nhận hàng và kết quả nghiệm thu.");
  if (action === "request-decision") showToast("Đã ghi nhận quyết định PYC.");
}

function openRequestDialog(request) {
  if (request && !["Bản nháp", "Trả về chỉnh sửa"].includes(request.status)) {
    showToast("Chỉ sửa PYC ở trạng thái bản nháp hoặc trả về chỉnh sửa.");
    return;
  }
  openDialog(request ? "Chỉnh sửa phiếu yêu cầu" : "Tạo phiếu yêu cầu mua sắm", requestForm(request), "request", request ? "Lưu thay đổi" : "Lưu bản nháp");
}

function openRfqDialog() {
  const selected = [...document.querySelectorAll(".request-line-select:checked")];
  if (!selected.length) {
    showToast("Chọn các dòng PYC chưa có hợp đồng khung và chưa thuộc RFQ.");
    return;
  }
  pendingGroupedLines = selected.map((checkbox) => {
    const [code, id] = checkbox.value.split("|");
    const request = recordByCode(state.requisitions, code);
    const item = request && request.items.find((entry) => entry.id === id);
    return request && item ? { request, item } : null;
  }).filter(Boolean);
  const currencies = [...new Set(pendingGroupedLines.map((entry) => entry.request.currency))];
  if (currencies.length > 1) {
    showToast("Các phiếu yêu cầu gom chung phải cùng loại tiền tệ.");
    return;
  }
  openDialog("Tạo yêu cầu báo giá từ các dòng đã chọn", rfqForm(), "rfq", "Tạo RFQ");
}

function openDossierDialog(rfq) {
  if (!rfq || !["Bản nháp", "Đang chào giá"].includes(rfq.status)) {
    showToast("Chỉ tạo hoặc phát hành lại hồ sơ khi RFQ chưa đóng.");
    return;
  }
  openDialog(rfq.currentVersion ? "Tạo bản hồ sơ phát hành lại" : "Tạo hồ sơ chào giá", dossierForm(rfq), "dossier", "Lưu bản nháp");
}

let pendingGroupedLines = [];

// 3. XỬ LÝ SỰ KIỆN & MODAL
document.getElementById("supplierAccordionBtn").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  byId("supplierAccordionMenu").hidden = expanded;
});

byId("roleSelector").addEventListener("change", (event) => {
  activeRole = event.currentTarget.value;
  sessionStorage.setItem("qtms-role", activeRole);
  renderAll();
});

byId("requestSearch")?.addEventListener("input", renderRequests);
byId("requestStatus")?.addEventListener("change", renderRequests);
byId("dialogForm").addEventListener("submit", handleFormSubmit);
byId("dialogBody").addEventListener("input", (event) => {
  if (event.target.name === "comments") {
    const error = byId("dialogBody").querySelector('[data-error="comments"]');
    if (error) error.textContent = "";
  }
});
byId("dialogBackdrop").addEventListener("click", (event) => {
  if (event.target === byId("dialogBackdrop")) closeDialog();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && byId("dialogBackdrop") && !byId("dialogBackdrop").hidden) closeDialog();
  if (event.key === "Tab" && byId("dialogBackdrop") && !byId("dialogBackdrop").hidden) {
    const dialog = byId("dialogBackdrop").querySelector('[role="dialog"]');
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href]')].filter((element) => !element.hidden);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.addEventListener("change", (event) => {
  const select = event.target;
  if (select.matches(".proposal-supplier, .proposal-commitment, .proposal-reason, .proposal-change-reason")) {
    const proposal = state.proposals[state.proposals.length - 1];
    const row = select.closest("[data-proposal-line]");
    const item = proposal && proposal.items.find((entry) => entry.lineId === row.dataset.proposalLine);
    if (!item) return;
    if (select.matches(".proposal-supplier")) item.selectedQuote = select.value;
    if (select.matches(".proposal-commitment")) item.commitment = select.value;
    if (select.matches(".proposal-reason")) item.reason = select.value;
    if (select.matches(".proposal-change-reason")) item.changeReason = select.value;
    persist();
    renderProposal();
  }
  if (select.matches(".request-line-select")) {
    const count = document.querySelectorAll(".request-line-select:checked").length;
    const summary = byId("groupSelectionSummary");
    if (summary) summary.textContent = count ? "Đã chọn " + count + " dòng" : "";
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches(".proposal-reason, .proposal-change-reason")) {
    const proposal = state.proposals[state.proposals.length - 1];
    const row = event.target.closest("[data-proposal-line]");
    const item = proposal && proposal.items.find((entry) => entry.lineId === row.dataset.proposalLine);
    if (!item) return;
    if (event.target.matches(".proposal-reason")) item.reason = event.target.value;
    else item.changeReason = event.target.value;
    persist();
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  const destination = event.target.closest("[data-go]");
  if (destination && destination.dataset.go) {
    const destinations = { requests: "phieu-yeu-cau.html", rfq: "ho-so-chao-gia.html", quotations: "danh-gia-ncc.html", proposals: "de-xuat-ncc.html", contracts: "hop-dong.html", orders: "don-dat-hang.html", "po-approval": "phe-duyet-po.html", receipts: "nhan-hang-nghiem-thu.html" };
    if (destinations[destination.dataset.go]) window.location.href = destinations[destination.dataset.go];
    return;
  }
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (action === "close-dialog") { closeDialog(); return; }
  if (action === "new-request") { openRequestDialog(); return; }
  if (action === "view-request") {
    const request = recordByCode(state.requisitions, id);
    if (!request) { showToast("Không tìm thấy phiếu yêu cầu."); return; }
    const lines = request.items.map((item) => `<li><b>${escapeHtml(item.item)}</b> · ${Number(item.quantity)} ${escapeHtml(item.unit)} · ${money(amountForLine(item), request.currency)}<br>${escapeHtml(item.specification)}<br>Giao: ${dateText(item.deliveryDate)} · ${escapeHtml(item.location)}</li>`).join("");
    const history = request.history.map((entry) => `<li>${escapeHtml(entry.at)} · ${escapeHtml(entry.actor)} · ${escapeHtml(entry.decision)}${entry.comments ? " — " + escapeHtml(entry.comments) : ""}</li>`).join("") || "<li>Chưa có lịch sử xử lý.</li>";
    openDialog("Chi tiết " + request.code, `<dl class="detail-list"><div><dt>Kế hoạch</dt><dd>${escapeHtml(request.plan)} · ${escapeHtml(request.period)}</dd></div><div><dt>Đơn vị / người lập</dt><dd>${escapeHtml(request.department)} · ${escapeHtml(request.owner)}</dd></div><div><dt>Trạng thái</dt><dd>${escapeHtml(request.status)}</dd></div><div><dt>Giải trình</dt><dd>${escapeHtml(request.justification)}</dd></div></dl><h3>Các mặt hàng</h3><ul>${lines}</ul><h3>Lịch sử</h3><ol>${history}</ol>`, "view-only", "Đóng");
    return;
  }
  if (action === "edit-request") { openRequestDialog(recordByCode(state.requisitions, id)); return; }
  if (action === "delete-request") {
    const request = recordByCode(state.requisitions, id);
    if (!request || request.status !== "Bản nháp") { showToast("Chỉ được xóa PYC ở trạng thái bản nháp."); return; }
    openDialog("Xác nhận xóa phiếu yêu cầu", `<p>Bạn có chắc muốn xóa phiếu <b>${escapeHtml(id)}</b> không?</p><input type="hidden" name="code" value="${escapeHtml(id)}" />`, "delete-request", "Xóa phiếu");
    return;
  }
  if (action === "submit-request") {
    const request = recordByCode(state.requisitions, id);
    if (!request || !["Bản nháp", "Trả về chỉnh sửa"].includes(request.status)) { showToast("PYC không ở trạng thái có thể gửi duyệt."); return; }
    request.status = "Chờ phê duyệt";
    appendHistory(request, "Gửi phê duyệt", "");
    persist(); renderAll(); showToast("Đã gửi PYC đến Cấp phê duyệt."); return;
  }
  if (["approve-request", "return-request", "reject-request"].includes(action)) {
    const request = recordByCode(state.requisitions, id);
    if (!request || request.status !== "Chờ phê duyệt") { showToast("PYC không còn chờ phê duyệt."); return; }
    const decision = action === "approve-request" ? "Duyệt" : action === "return-request" ? "Trả về" : "Từ chối";
    openDialog("Xử lý " + id, `<input type="hidden" name="code" value="${escapeHtml(id)}" /><input type="hidden" name="decision" value="${decision}" /><div class="field"><label for="decisionComments">Ý kiến${decision === "Duyệt" ? " (không bắt buộc)" : " *"}</label><textarea id="decisionComments" name="comments" rows="4" ${decision === "Duyệt" ? "" : "required"}></textarea><div class="form-error" data-error="comments"></div></div>`, "request-decision", decision);
    return;
  }
  if (action === "receive-request") {
    const request = recordByCode(state.requisitions, id);
    if (!request || request.status !== "Đã duyệt") { showToast("Chỉ tiếp nhận PYC đã duyệt."); return; }
    request.status = "Đã tiếp nhận";
    appendHistory(request, "Tiếp nhận", "");
    persist(); renderAll(); showToast("Đã tiếp nhận PYC; các dòng được phân luồng theo hợp đồng."); return;
  }
  if (action === "group-requests") { openRfqDialog(); return; }
  if (action === "new-rfq") { openRfqDialog(); return; }
  if (action === "new-dossier") { openDossierDialog(recordByCode(state.rfqs, id)); return; }
  if (action === "issue-dossier") { issueDossier(recordByCode(state.rfqs, id)); return; }
  if (action === "close-rfq" || action === "cancel-rfq") {
    const rfq = recordByCode(state.rfqs, id);
    if (!rfq || ["Đã đóng", "Đã hủy"].includes(rfq.status)) { showToast("RFQ đã kết thúc."); return; }
    rfq.status = action === "close-rfq" ? "Đã đóng" : "Đã hủy";
    if (action === "cancel-rfq") rfq.lines.forEach((line) => (line.sourceLines || []).forEach((source) => {
      const request = recordByCode(state.requisitions, source.requestCode);
      const item = request && request.items.find((entry) => entry.id === source.itemId);
      if (item && item.rfqCode === rfq.code) item.rfqCode = "";
    }));
    persist(); renderAll(); showToast(action === "close-rfq" ? "Đã đóng RFQ; không nhận thêm báo giá." : "Đã hủy RFQ và giải phóng các dòng PYC nguồn."); return;
  }
  if (action === "accept-quote") {
    const quote = recordByCode(state.quotations, id);
    const rfq = quote && recordByCode(state.rfqs, quote.rfqCode);
    const reasons = [];
    if (!quote || quote.status !== "Chờ đối chiếu") { showToast("Chỉ tiếp nhận báo giá đang chờ đối chiếu."); return; }
    if (!rfq || quote.version !== rfq.currentVersion) reasons.push("không thuộc lần phát hành hiện hành");
    if (rfq && Number(quote.validityDays) < Number(rfq.minValidity)) reasons.push("hiệu lực báo giá thấp hơn mức tối thiểu");
    if (quote.details.some((detail) => !detail.specificationMatch)) reasons.push("không đáp ứng yêu cầu kỹ thuật");
    if (reasons.length) { showToast("Không tiếp nhận: " + reasons.join("; ") + "."); return; }
    quote.status = "Đã tiếp nhận"; quote.valid = true; quote.receivedAt = new Date().toLocaleString("vi-VN");
    persist(); renderAll(); showToast("Đã tiếp nhận báo giá hợp lệ."); return;
  }
  if (action === "reject-quote") {
    openDialog("Không tiếp nhận báo giá", `<input type="hidden" name="code" value="${escapeHtml(id)}" /><div class="field"><label for="quoteReason">Lý do không tiếp nhận *</label><textarea id="quoteReason" name="comments" rows="4" required></textarea><div class="form-error" data-error="comments"></div></div>`, "quote-rejection", "Ghi nhận lý do");
    return;
  }
  if (action === "comparison-view") { comparisonMode = button.dataset.view; renderComparison(); return; }
  if (action === "run-evaluation") { runAnalysis(); return; }
  if (action === "create-proposal") {
    const rfq = getCurrentRfq();
    const analysis = rfq && state.analyses[rfq.code];
    if (!analysis) { showToast("Chạy phân tích IA trước khi tạo đề xuất."); return; }
    const recommendations = analysis.recommendations.filter((item) => item.quoteCode);
    if (!recommendations.length) { showToast("Không có báo giá phù hợp để đề xuất."); return; }
    const proposal = { code: nextCode(state.proposals, "DX"), rfqCode: rfq.code, status: "Bản nháp", justification: "", items: recommendations.map((item) => ({ lineId: item.lineId, selectedQuote: item.quoteCode, commitment: "", reason: item.reason, changeReason: "" })), history: [] };
    state.proposals.push(proposal);
    persist(); renderProposal(); showToast("Đã tạo đề xuất dạng nháp cho " + recommendations.length + " dòng."); return;
  }
  if (action === "save-proposal") {
    const proposal = state.proposals[state.proposals.length - 1];
    if (!proposal || !["Bản nháp", "Trả về"].includes(proposal.status)) { showToast("Đề xuất không ở trạng thái có thể chỉnh sửa."); return; }
    proposal.justification = byId("proposalJustification").value.trim();
    persist(); showToast("Đã lưu đề xuất dạng nháp."); return;
  }
  if (action === "submit-proposal") {
    const proposal = state.proposals[state.proposals.length - 1];
    if (!proposal || !["Bản nháp", "Trả về"].includes(proposal.status)) { showToast("Đề xuất không ở trạng thái có thể trình duyệt."); return; }
    proposal.justification = byId("proposalJustification").value.trim();
    const missing = proposal.items.find((item) => !item.selectedQuote || !item.reason.trim() || !item.commitment || (item.selectedQuote !== (state.analyses[proposal.rfqCode] || { recommendations: [] }).recommendations.find((suggestion) => suggestion.lineId === item.lineId)?.quoteCode && !item.changeReason.trim()));
    if (!proposal.justification || missing) { showToast("Bổ sung giải trình chung, báo giá, căn cứ, hình thức cam kết và lý do đổi NCC (nếu có)."); byId("proposalJustification").focus(); return; }
    proposal.status = "Chờ duyệt"; appendHistory(proposal, "Trình duyệt", "");
    persist(); renderAll(); showToast("Đã trình đề xuất NCC lên Cấp phê duyệt."); return;
  }
  if (action === "approve-proposal" || action === "return-proposal" || action === "reject-proposal") {
    const proposal = state.proposals[state.proposals.length - 1];
    if (!proposal || proposal.status !== "Chờ duyệt") { showToast("Không có đề xuất đang chờ duyệt."); return; }
    const decision = action === "approve-proposal" ? "Duyệt" : action === "return-proposal" ? "Trả về" : "Từ chối";
    if (decision === "Duyệt") { proposalDecision(proposal, decision, ""); return; }
    openDialog(decision + " đề xuất NCC", `<input type="hidden" name="decision" value="${decision}" /><div class="field"><label for="proposalComment">Ý kiến / hướng xử lý *</label><textarea id="proposalComment" name="comments" rows="4" required></textarea><div class="form-error" data-error="comments"></div></div>`, "proposal-decision", "Xác nhận");
    return;
  }
  if (action === "new-contract") {
    const fields = newContractForm();
    if (!fields) { showToast("Chưa có đề xuất đã duyệt với hình thức cam kết lập hợp đồng."); return; }
    openDialog("Tạo hợp đồng từ đề xuất đã duyệt", fields, "contract", "Lưu hợp đồng nháp"); return;
  }
  if (action === "start-negotiation") {
    const contract = recordByCode(state.contracts, id);
    if (!contract || contract.status !== "Bản nháp") { showToast("Chỉ bắt đầu đàm phán cho hợp đồng nháp."); return; }
    contract.status = "Đang đàm phán"; appendHistory(contract, "Bắt đầu đàm phán ngoài hệ thống", "");
    persist(); renderAll(); showToast("Đã ghi nhận trạng thái đang đàm phán."); return;
  }
  if (action === "negotiation-result") {
    const contract = recordByCode(state.contracts, id);
    if (!contract || contract.status !== "Đang đàm phán") { showToast("Hợp đồng chưa ở trạng thái đàm phán."); return; }
    if (button.dataset.result === "Thành công") {
      contract.status = "Chờ hoàn thiện hồ sơ"; appendHistory(contract, "Đàm phán thành công", "");
      persist(); renderAll(); showToast("Đã ghi nhận đàm phán thành công; hoàn thiện hồ sơ hợp đồng."); return;
    }
    openDialog("Ghi nhận đàm phán không thành công", `<input type="hidden" name="code" value="${escapeHtml(id)}" /><div class="field"><label for="negotiationReason">Lý do *</label><textarea id="negotiationReason" name="comments" rows="4" required></textarea><div class="form-error" data-error="comments"></div></div>`, "negotiation-failed", "Ghi nhận");
    return;
  }
  if (action === "finalize-contract") {
    const contract = recordByCode(state.contracts, id);
    if (!contract || contract.status !== "Chờ hoàn thiện hồ sơ") { showToast("Hợp đồng chưa sẵn sàng hoàn thiện."); return; }
    openDialog("Hoàn thiện hồ sơ hợp đồng đã ký", `<input type="hidden" name="code" value="${escapeHtml(id)}" /><div class="field"><label for="signedContract">Bản hợp đồng đã ký *</label><input id="signedContract" name="document" type="file" required /><div class="form-error" data-error="document"></div></div>`, "contract-file", "Lưu hồ sơ");
    return;
  }
  if (action === "new-po") {
    const fields = orderForm();
    if (!fields) { showToast("Chưa có hợp đồng hoặc đề xuất đủ điều kiện lập PO."); return; }
    openDialog("Tạo đơn đặt hàng", fields, "order", "Lưu PO");
    const sourceSelector = byId("poSource");
    const updateSource = () => {
      const source = sourceDetails(sourceSelector.value);
      if (!source) return;
      byId("poSupplier").value = source.supplier;
      byId("poItem").value = source.item;
      byId("poUnit").value = source.unit;
      byId("poUnitPrice").value = source.unitPrice;
      byId("poVat").value = source.vat || 0;
      byId("poTerms").value = source.terms || "";
    };
    sourceSelector.addEventListener("change", updateSource);
    updateSource();
    return;
  }
  if (action === "check-all-budgets") {
    state.orders.forEach((order) => {
      if (["Bản nháp", "Vượt ngân sách", "Trả về chỉnh sửa"].includes(order.status)) runBudgetCheck(order);
    });
    persist(); renderAll(); showToast("Đã kiểm tra lại ngân sách từng dòng PO."); return;
  }
  if (action === "check-po") {
    const order = recordByCode(state.orders, id);
    if (!order) { showToast("Không tìm thấy PO."); return; }
    const result = runBudgetCheck(order);
    persist(); renderAll(); showToast(result.valid ? "PO đạt điều kiện ngân sách." : "PO chưa đạt; xem dòng và mức vượt trong kết quả IA."); return;
  }
  if (action === "edit-po") {
    const order = recordByCode(state.orders, id);
    if (!order) { showToast("Không tìm thấy PO."); return; }
    const line = order.lines[0];
    const fields = `
      <input type="hidden" name="code" value="${escapeHtml(order.code)}" />
      <div class="content-grid">
        <div class="field full"><label>Mặt hàng / đơn giá nguồn</label><input value="${escapeHtml(line.item)} · ${money(line.unitPrice)} (không thể sửa đơn giá)" readonly /></div>
        <div class="field"><label for="editQuantity">Số lượng *</label><input id="editQuantity" name="quantity" type="number" min="1" step="1" data-integer-step="true" value="${Number(line.quantity)}" required /><div class="form-error" data-error="quantity"></div></div>
        <div class="field"><label for="editBudget">Ngân sách phân bổ *</label><select id="editBudget" name="budgetCode">${state.budgets.map((budget) => `<option value="${escapeHtml(budget.code)}" ${budget.code === line.budgetCode ? "selected" : ""}>${escapeHtml(budget.code)} · ${escapeHtml(budget.status)} · ${escapeHtml(budget.periodStatus)}</option>`).join("")}</select></div>
        <div class="field"><label for="editCostCenter">Đơn vị chịu phí *</label><input id="editCostCenter" name="costCenter" value="${escapeHtml(line.costCenter)}" required /></div>
        <div class="field"><label for="editLocation">Địa điểm giao *</label><input id="editLocation" name="location" value="${escapeHtml(line.location)}" required /></div>
        <div class="field"><label for="editDeliveryDate">Ngày giao yêu cầu *</label><input id="editDeliveryDate" name="deliveryDate" type="date" value="${escapeHtml(line.deliveryDate)}" required /></div>
      </div>`;
    openDialog("Điều chỉnh PO và kiểm tra lại ngân sách", fields, "order-adjustment", "Lưu và kiểm tra"); return;
  }
  if (action === "submit-po") {
    const order = recordByCode(state.orders, id);
    const last = order && order.checks[order.checks.length - 1];
    if (!order || order.status !== "Bản nháp" || !last || last.result !== "Đạt điều kiện") { showToast("Chỉ gửi duyệt PO đã đạt lần kiểm tra ngân sách mới nhất."); return; }
    order.status = "Chờ phê duyệt"; appendHistory(order, "Gửi xét duyệt", "");
    persist(); renderAll(); showToast("Đã chuyển PO sang Cấp phê duyệt."); return;
  }
  if (["approve-po", "return-po", "reject-po"].includes(action)) {
    const order = recordByCode(state.orders, id);
    if (!order || order.status !== "Chờ phê duyệt") { showToast("PO không còn ở trạng thái chờ duyệt."); return; }
    if (action === "approve-po") { decideOrder(order, "Duyệt", ""); return; }
    const decision = action === "return-po" ? "Trả về" : "Từ chối";
    openDialog(decision + " PO " + id, `<input type="hidden" name="code" value="${escapeHtml(id)}" /><input type="hidden" name="decision" value="${decision}" /><div class="field"><label for="poComment">Ý kiến / lý do *</label><textarea id="poComment" name="comments" rows="4" required></textarea><div class="form-error" data-error="comments"></div></div>`, "po-decision", "Xác nhận");
    return;
  }
  if (action === "activate-contract") {
    const contract = recordByCode(state.contracts, id);
    const eligibleOrder = state.orders.find((order) => order.contractCode === id && order.status === "Đã duyệt");
    if (!contract || !eligibleOrder) { showToast("Chỉ kích hoạt hợp đồng sau khi PO đầu tiên được duyệt."); return; }
    contract.status = "Đang hiệu lực"; appendHistory(contract, "Kích hoạt sau khi duyệt PO " + eligibleOrder.code, "");
    persist(); renderAll(); showToast("Đã kích hoạt hợp đồng; có thể phát hành PO."); return;
  }
  if (action === "issue-po") {
    const order = recordByCode(state.orders, id);
    if (!order || order.status !== "Đã duyệt") { showToast("Chỉ phát hành PO đã được duyệt."); return; }
    if (order.contractCode) {
      const contract = recordByCode(state.contracts, order.contractCode);
      if (!contract || contract.status !== "Đang hiệu lực") { showToast("Kích hoạt hợp đồng trước khi phát hành PO."); return; }
      if (!validateContractCapacity(order)) return;
      contract.usedValue += totalForOrder(order);
      contract.usedQuantity = Number(contract.usedQuantity || 0) + Number(order.lines[0].quantity);
    }
    order.status = "Đã phát hành"; order.issuedAt = new Date().toLocaleString("vi-VN"); appendHistory(order, "Phát hành PO tới nhà cung cấp", "");
    persist(); renderAll(); showToast("Đã phát hành PO và ghi nhận thời điểm gửi."); return;
  }
  if (action === "new-receipt") {
    const issuedOrders = state.orders.filter((order) => order.status === "Đã phát hành" && remainingReceiptQuantity(order) > 0);
    if (!issuedOrders.length) { showToast("Chưa có PO đã phát hành để lập phiếu nhận."); return; }
    const options = issuedOrders.map((order) => `<option value="${escapeHtml(order.code)}">${escapeHtml(order.code)} · ${escapeHtml(order.supplier)}</option>`).join("");
    const fields = `<div class="content-grid"><div class="field full"><label for="receiptOrder">Đơn đặt hàng đã phát hành *</label><select id="receiptOrder" name="orderCode">${options}</select></div><div class="field"><label for="receiptDate">Ngày nhận hàng *</label><input id="receiptDate" name="date" type="date" required value="${new Date().toISOString().slice(0, 10)}" /></div><div class="field"><label for="receiptOrdered">Số lượng còn nhận theo PO</label><input id="receiptOrdered" name="ordered" type="number" step="1" readonly value="${remainingReceiptQuantity(issuedOrders[0])}" /></div><div class="field"><label for="receiptReceived">Số lượng thực nhận *</label><input id="receiptReceived" name="received" type="number" min="1" step="1" data-integer-step="true" required /></div><div class="field"><label for="receiptAccepted">Số lượng được nghiệm thu *</label><input id="receiptAccepted" name="accepted" type="number" min="0" step="1" data-integer-step="true" required /></div><div class="field"><label for="receiptRejected">Số lượng không được nghiệm thu *</label><input id="receiptRejected" name="rejected" type="number" min="0" step="1" data-integer-step="true" required value="0" /></div><div class="field full"><label for="receiptNote">Ghi chú nghiệm thu</label><textarea id="receiptNote" name="note" rows="3"></textarea></div><div class="field full"><div class="form-error" data-error="received"></div><div class="form-error" data-error="accepted"></div></div></div>`;
    openDialog("Lập phiếu nhận hàng", fields, "receipt", "Lưu phiếu nhận");
    const orderSelect = byId("receiptOrder");
    orderSelect.addEventListener("change", () => {
      const order = recordByCode(state.orders, orderSelect.value);
      byId("receiptOrdered").value = order ? remainingReceiptQuantity(order) : "";
    });
    return;
  }
});

function deleteRequest(data) {
  const request = recordByCode(state.requisitions, data.get("code"));
  if (!request || request.status !== "Bản nháp" || request.items.some((item) => item.rfqCode && item.rfqCode !== "pending")) {
    showToast("Không thể xóa PYC đã phát sinh liên kết nghiệp vụ.");
    return false;
  }
  state.requisitions = state.requisitions.filter((item) => item.code !== request.code);
  return true;
}

document.addEventListener("DOMContentLoaded", () => {
  if (!sessionStorage.getItem(STORAGE_KEY)) {
    state.orders.forEach((order) => runBudgetCheck(order));
    persist();
  }
  const existingRole = sessionStorage.getItem("qtms-role");
  if (roles.includes(existingRole)) activeRole = existingRole;
  renderAll();
});
