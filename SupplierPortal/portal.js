// 1. DỮ LIỆU MẪU
const STORAGE_KEY = "iaproc-supplier-portal-demo-v1";
const AUTH_KEY = "iaproc-supplier-demo-account";
const supplier = { id: "SUP-001", code: "NCC-2026-018", name: "Công ty Sao Việt", taxCode: "0312345678" };

function createInitialState() {
  return {
    applications: [],
    knownTaxCodes: ["0312345678", "0319876543"],
    notifications: [
      { title: "Hồ sơ chào giá được phát hành lại", content: "RFQ-2026-010 đã phát hành lần 2. Báo giá lần phát hành cũ không còn hiệu lực.", sentAt: "2026-12-15 09:00", emailStatus: "Đã gửi" },
      { title: "Lời mời chào giá mới", content: "Bạn được mời tham gia RFQ-2026-012. Hạn nộp báo giá: 24/12/2026.", sentAt: "2026-12-15 10:30", emailStatus: "Đã gửi" },
      { title: "Đã nhận báo giá", content: "Báo giá BG-SV-2026-041 của bạn đã được tiếp nhận cho RFQ-2026-010, lần phát hành 2.", sentAt: "2026-12-16 09:20", emailStatus: "Đã gửi" }
    ],
    rfqs: [
      {
        rfqCode: "RFQ-2026-010",
        rfqName: "Thiết bị CNTT và thiết bị mạng",
        issueNo: 2,
        issueStatus: "SENT",
        issuedAt: "2026-12-15",
        responseDeadline: "2026-12-22",
        minValidityDays: 30,
        currency: "VND",
        paymentTerms: "Thanh toán trong 30 ngày kể từ ngày nhận đủ hồ sơ hợp lệ.",
        deliveryTerms: "Giao hàng tại địa điểm ghi trong từng dòng RFQ.",
        terms: "Báo giá bao gồm chi phí vận chuyển, lắp đặt và bảo hành. Giá chào giữ nguyên trong toàn bộ thời hạn hiệu lực.",
        criteria: ["Giá chào: 40%", "Đáp ứng kỹ thuật: 40%", "Thời gian giao hàng: 20%"],
        documents: ["Yêu cầu kỹ thuật thiết bị CNTT.pdf", "Điều khoản chào giá.pdf"],
        invitationStatus: "SUBMITTED",
        respondedAt: "2026-12-16",
        lines: [
          { id: "RFQ-L01", item: "Máy tính xách tay", specification: "RAM tối thiểu 16 GB, SSD tối thiểu 512 GB", quantity: 8, unit: "Cái", requiredDate: "2026-12-28", location: "Tầng 4, Tòa nhà IAProc" },
          { id: "RFQ-L02", item: "Bộ chuyển mạch mạng", specification: "24 cổng Gigabit, hỗ trợ VLAN", quantity: 4, unit: "Cái", requiredDate: "2026-12-30", location: "Phòng máy chủ" }
        ],
        quotations: [
          { quoteNumber: "BG-SV-2026-041", versionNo: 1, isLatest: true, submittedAt: "2026-12-16", validUntil: "2027-01-21", status: "SUBMITTED", subtotal: 105600000, vat: 10560000, total: 116160000, lines: [{ lineId: "RFQ-L01", quantity: 8, unitPrice: 13200000, vatRate: 10, specification: "RAM 16 GB, SSD 512 GB", deliveryDays: 12 }] }
        ]
      },
      {
        rfqCode: "RFQ-2026-012",
        rfqName: "Thiết bị văn phòng đợt 4",
        issueNo: 1,
        issueStatus: "SENT",
        issuedAt: "2026-12-14",
        responseDeadline: "2026-12-24",
        minValidityDays: 20,
        currency: "VND",
        paymentTerms: "Thanh toán trong 30 ngày kể từ ngày nhận đủ hồ sơ hợp lệ.",
        deliveryTerms: "Giao một lần tại kho Hành chính.",
        terms: "Báo giá ghi rõ nguồn gốc hàng hóa, chi phí vận chuyển và thời hạn bảo hành.",
        criteria: ["Giá chào: 50%", "Đáp ứng thông số: 30%", "Thời gian giao hàng: 20%"],
        documents: ["Danh mục vật tư yêu cầu.pdf"],
        invitationStatus: "PENDING",
        respondedAt: "",
        lines: [
          { id: "RFQ-L12-01", item: "Máy in laser", specification: "In hai mặt tự động, kết nối mạng", quantity: 3, unit: "Cái", requiredDate: "2027-01-10", location: "Kho Hành chính" },
          { id: "RFQ-L12-02", item: "Giấy in A4", specification: "Định lượng 70 gsm, ram 500 tờ", quantity: 60, unit: "Ram", requiredDate: "2027-01-10", location: "Kho Hành chính" }
        ],
        quotations: []
      },
      {
        rfqCode: "RFQ-2026-008",
        rfqName: "Thiết bị mạng giai đoạn 2",
        issueNo: 1,
        issueStatus: "CLOSED",
        issuedAt: "2026-11-20",
        responseDeadline: "2026-11-30",
        minValidityDays: 15,
        currency: "VND",
        paymentTerms: "Theo điều khoản trong hồ sơ.",
        deliveryTerms: "Theo hồ sơ chào giá.",
        terms: "Hồ sơ đã đóng.",
        criteria: ["Giá: 50%", "Kỹ thuật: 50%"],
        documents: [],
        invitationStatus: "DECLINED",
        respondedAt: "2026-11-24",
        lines: [{ id: "RFQ-L08-01", item: "Bộ lưu điện", specification: "Công suất tối thiểu 1500 VA", quantity: 2, unit: "Cái", requiredDate: "2026-12-10", location: "Phòng máy chủ" }],
        quotations: []
      }
    ],
    orders: [
      { code: "PO-2026-021", supplierId: "SUP-001", status: "ISSUED", issuedAt: "2026-12-10", currency: "VND", totalAmount: 84000000, deliveryAddress: "Tầng 4, Tòa nhà IAProc", paymentTerms: "Thanh toán trong 30 ngày", itemSummary: "Bộ định tuyến, 4 Cái" },
      { code: "PO-2026-016", supplierId: "SUP-001", status: "ISSUED", issuedAt: "2026-10-12", currency: "VND", totalAmount: 42000000, deliveryAddress: "Phòng máy chủ", paymentTerms: "Thanh toán trong 30 ngày", itemSummary: "Thiết bị mạng, 1 lô" },
      { code: "PO-2026-017", supplierId: "SUP-001", status: "ISSUED", issuedAt: "2026-11-08", currency: "VND", totalAmount: 36000000, deliveryAddress: "Kho Hành chính", paymentTerms: "Thanh toán trong 30 ngày", itemSummary: "Vật tư văn phòng, 1 lô" },
      { code: "PO-2026-030", supplierId: "SUP-001", status: "PENDING_APPROVAL", issuedAt: "", currency: "VND", totalAmount: 12000000, deliveryAddress: "Tầng 4, Tòa nhà IAProc", paymentTerms: "Thanh toán trong 30 ngày", itemSummary: "Phụ kiện máy tính, 1 lô" }
    ],
    invoices: [
      { invoiceNumber: "INV-SV-104", fileName: "INV-SV-104.pdf", poCode: "PO-2026-021", invoiceDate: "2026-12-12", amount: 45000000, taxAmount: 4090909, currencyCode: "VND", status: "Đã tiếp nhận", paymentStatus: "PARTIALLY_PAID", paidAmount: 30000000, advanceOffsetAmount: 5000000, paymentDueDate: "2027-01-12", lastPaidAt: "2026-12-15", submittedAt: "2026-12-12", remarks: "" },
      { invoiceNumber: "INV-SV-087", fileName: "INV-SV-087.pdf", poCode: "PO-2026-016", invoiceDate: "2026-10-20", amount: 42000000, taxAmount: 3818182, currencyCode: "VND", status: "Đã thanh toán", paymentStatus: "PAID", paidAmount: 42000000, advanceOffsetAmount: 0, paymentDueDate: "2026-11-20", lastPaidAt: "2026-11-18", submittedAt: "2026-10-21", remarks: "" },
      { invoiceNumber: "INV-SV-096", fileName: "INV-SV-096.pdf", poCode: "PO-2026-017", invoiceDate: "2026-11-12", amount: 18000000, taxAmount: 1636364, currencyCode: "VND", status: "Đang xử lý", paymentStatus: "PROCESSING", paidAmount: 0, advanceOffsetAmount: 0, paymentDueDate: "2026-12-20", lastPaidAt: "", submittedAt: "2026-11-13", remarks: "" }
    ]
  };
}

const state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || createInitialState();
let selectedRfqCode = "";

// 2. HÀM RENDER GIAO DIỆN
const byId = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
})[character]);
const money = (value, currency) => new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(Number(value) || 0) + (currency === "VND" || !currency ? " đ" : " " + currency);
const dateText = (value) => value ? new Date(value + "T00:00:00").toLocaleDateString("vi-VN") : "—";
const responseStatusText = (status) => ({
  PENDING: "Chưa phản hồi",
  SUBMITTED: "Đã nộp",
  DECLINED: "Đã từ chối",
  EXPIRED: "Hết hạn"
})[status] || status;
const approvalStatusText = (status) => ({
  DRAFT: "Bản nháp",
  PENDING_BPTC_REVIEW: "Chờ Bộ phận Tài chính xét duyệt",
  PENDING_APPROVAL: "Chờ phê duyệt",
  REVISION_REQUIRED: "Yêu cầu bổ sung",
  APPROVED: "Đã phê duyệt",
  REJECTED: "Từ chối"
})[status] || status;
const todayIso = () => {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const addDays = (value, days) => {
  const date = new Date(value + "T00:00:00");
  date.setDate(date.getDate() + Number(days));
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const findRfq = (code) => state.rfqs.find((rfq) => rfq.rfqCode === code);
const latestQuotation = (rfq) => (rfq.quotations || []).find((quote) => quote.isLatest);
const orderByCode = (code) => state.orders.find((order) => order.code === code);
const invoicesForOrder = (code) => state.invoices.filter((invoice) => invoice.poCode === code && invoice.status !== "Từ chối");
const invoicedValue = (code) => invoicesForOrder(code).reduce((total, invoice) => total + Number(invoice.amount), 0);
const outstandingOrderValue = (order) => Math.max(0, Number(order.totalAmount) - invoicedValue(order.code));
const outstandingInvoiceValue = (invoice) => Math.max(0, Number(invoice.amount) - Number(invoice.paidAmount || 0) - Number(invoice.advanceOffsetAmount || 0));

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderSupplierProfile() {
  const target = byId("profileStatusSummary");
  if (!target) return;
  target.innerHTML = [
    ["Mã nhà cung cấp", "NCC-2026-007"],
    ["Trạng thái hoạt động", "Đang hoạt động"],
    ["Mã số thuế (OCR MST)", "0317223344"],
    ["Hạng (Điểm)", "Hạng A (90.5)"]
  ].map(([label, value]) => `<div><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</div>`).join("");

  const fields = [
    ["profCode", "NCC-2026-007"],
    ["profTaxCode", "0317223344"],
    ["profName", "Công ty TNHH Giải pháp Phần mềm Sao Việt"],
    ["profCategory", "Thiết bị CNTT"],
    ["profLegalRep", "Phan Gia Huy"],
    ["profAddress", "Tầng 9, Tòa nhà Viettel Complex, Quận 10, TP. Hồ Chí Minh"],
    ["profContactName", "Đinh Quỳnh Nhi"],
    ["profPhone", "0902556677"],
    ["profEmail", "hopdong@saovietsoft.vn"],
    ["profBankAccount", "104598273610"],
    ["profBankName", "Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)"],
    ["profBankBranch", "Chi nhánh Kỳ Đồng"],
    ["profBankHolder", "Công ty TNHH Giải pháp Phần mềm Sao Việt"]
  ];
  fields.forEach(([id, value]) => {
    const field = byId(id);
    if (field) field.value = value;
  });
  byId("profDkkdName").textContent = "GPKD_SaoViet_2026.pdf";
  byId("profDkkdSize").textContent = " (2.2 MB)";

  const editableIds = ["profName", "profCategory", "profLegalRep", "profAddress", "profContactName", "profPhone", "profEmail", "profBankAccount", "profBankName", "profBankBranch", "profBankHolder"];
  const setEditing = (editing) => {
    editableIds.forEach((id) => {
      const field = byId(id);
      if (field) field.disabled = !editing;
    });
    byId("btnStartEditProfile").hidden = editing;
    byId("profUploadAction").hidden = !editing;
    byId("profileEditFooter").hidden = !editing;
  };

  byId("btnStartEditProfile").addEventListener("click", () => setEditing(true));
  byId("btnCancelEditProfile").addEventListener("click", () => setEditing(false));
  byId("btnSubmitProfileUpdate").addEventListener("click", () => {
    setEditing(false);
    byId("profilePendingUpdateNotice").hidden = false;
    showToast("Đã gửi yêu cầu cập nhật thông tin tới Bộ phận Tài chính.");
  });
  byId("btnUploadNewDkkd").addEventListener("click", () => byId("profDkkdInput").click());
  byId("profDkkdInput").addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    byId("profDkkdName").textContent = file.name;
    byId("profDkkdSize").textContent = " (" + (file.size / 1024 / 1024).toFixed(1) + " MB)";
  });
  setEditing(false);
}

function showToast(message) {
  const toast = byId("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => { toast.hidden = true; }, 3000);
}

function renderOverview() {
  if (!byId("overviewInvitations")) return;
  const invitations = state.rfqs.filter((rfq) => rfq.issueStatus === "SENT");
  const pending = invitations.filter((rfq) => rfq.invitationStatus === "PENDING" && rfq.responseDeadline >= todayIso()).length;
  const quotes = state.rfqs.reduce((count, rfq) => count + (rfq.quotations || []).filter((quote) => quote.status === "SUBMITTED" && quote.isLatest).length, 0);
  const issuedOrders = state.orders.filter((order) => order.supplierId === supplier.id && order.status === "ISSUED");
  const unpaid = state.invoices.reduce((total, invoice) => total + outstandingInvoiceValue(invoice), 0);
  byId("pendingInvitationCount").textContent = pending;
  byId("submittedQuoteCount").textContent = quotes;
  byId("issuedOrderCount").textContent = issuedOrders.length;
  byId("unpaidTotal").textContent = money(unpaid);
  byId("overviewInvitations").innerHTML = invitations.slice(0, 4).map((rfq) => `<tr><td><strong>${escapeHtml(rfq.rfqCode)}</strong><br>${escapeHtml(rfq.rfqName)}</td><td>Lần ${rfq.issueNo}</td><td>${dateText(rfq.responseDeadline)}</td><td class="plain-state">${escapeHtml(responseStatusText(rfq.invitationStatus))}</td></tr>`).join("") || `<tr><td colspan="4" class="empty-state">Chưa có lời mời chào giá.</td></tr>`;
  byId("notificationList").innerHTML = state.notifications.slice().reverse().slice(0, 4).map((notification) => `<li><strong>${escapeHtml(notification.title)}</strong><p>${escapeHtml(notification.content)}</p><time>${escapeHtml(notification.sentAt)}, Email: ${escapeHtml(notification.emailStatus || "Đã gửi")}</time></li>`).join("") || `<li class="empty-state">Chưa có thông báo.</li>`;
  byId("overviewInvoices").innerHTML = state.invoices.slice(0, 4).map((invoice) => `<tr><td>${escapeHtml(invoice.invoiceNumber)}</td><td>${escapeHtml(invoice.poCode)}</td><td class="num">${money(invoice.amount, invoice.currencyCode)}</td><td class="plain-state">${escapeHtml(invoice.paymentStatus || "Chưa có dữ liệu thanh toán")}</td><td class="num">${money(outstandingInvoiceValue(invoice), invoice.currencyCode)}</td></tr>`).join("") || `<tr><td colspan="5" class="empty-state">Chưa có hóa đơn.</td></tr>`;
}

function showFieldError(form, name, message) {
  const error = form.querySelector(`[data-error-for="${name}"]`);
  if (error) error.textContent = message || "";
  const field = form.elements.namedItem(name);
  if (field && field.setAttribute) {
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }
}

function clearFormErrors(form) {
  form.querySelectorAll("[data-error-for]").forEach((error) => { error.textContent = ""; });
  form.querySelectorAll("[aria-invalid='true']").forEach((field) => field.removeAttribute("aria-invalid"));
}

function focusFirstError(form) {
  const invalid = form.querySelector("[aria-invalid='true']");
  if (invalid) invalid.focus();
}

function renderApplicationStatus() {
  const target = byId("applicationStatus");
  if (!target) return;
  if (!state.applications.length) {
    target.innerHTML = `<p class="muted">Chưa gửi hồ sơ đăng ký nào trên trình duyệt này.</p>`;
    return;
  }
  target.innerHTML = state.applications.slice().reverse().map((application) => `<div class="detail-grid"><div class="detail-cell"><strong>Mã hồ sơ</strong>${escapeHtml(application.code)}</div><div class="detail-cell"><strong>Tên doanh nghiệp</strong>${escapeHtml(application.legalName)}</div><div class="detail-cell"><strong>Mã số thuế</strong>${escapeHtml(application.taxCode)}</div><div class="detail-cell"><strong>Địa chỉ trụ sở chính</strong>${escapeHtml(application.headquartersAddress)}</div><div class="detail-cell"><strong>Loại NCC dự kiến</strong>${escapeHtml(application.supplierType)}, Chờ xác nhận khi xét duyệt</div><div class="detail-cell"><strong>Trạng thái duyệt hồ sơ</strong><span class="plain-state">${escapeHtml(application.approvalStatus)} - ${escapeHtml(approvalStatusText(application.approvalStatus))}</span></div><div class="detail-cell"><strong>Trạng thái hoạt động</strong><span class="plain-state">${escapeHtml(application.operationStatus || "Chưa áp dụng")}</span></div><div class="detail-cell"><strong>Lý do trạng thái</strong>${escapeHtml(application.statusReason || "—")}</div><div class="detail-cell"><strong>Người liên hệ chính</strong>${escapeHtml(application.contact.name)}, ${escapeHtml(application.contact.position)}<br>${escapeHtml(application.contact.phone)}, ${escapeHtml(application.contact.email)}${application.contact.isPrimaryContact ? "<br>Người liên hệ chính" : ""}${application.contact.isLegalRepresentative ? "<br>Người đại diện theo pháp luật" : ""}</div><div class="detail-cell"><strong>Tài khoản ngân hàng mặc định</strong>${escapeHtml(application.bankAccount.accountNumber)}, ${escapeHtml(application.bankAccount.bankName)}${application.bankAccount.branchName ? ", CN " + escapeHtml(application.bankAccount.branchName) : ""}<br>Chủ tài khoản: ${escapeHtml(application.bankAccount.beneficiaryName)}<br>Trạng thái: ${escapeHtml(application.bankAccount.status || "ACTIVE")}</div><div class="detail-cell"><strong>Ngành hàng cung cấp</strong>${application.categories.map(escapeHtml).join(", ")}</div><div class="detail-cell"><strong>Thời điểm gửi</strong>${dateText(application.submittedAt)}</div><div class="detail-cell"><strong>Tài liệu đính kèm</strong>${application.documents.map((document) => escapeHtml(document.name) + ", " + escapeHtml(document.type) + (document.issueDate ? ", Cấp " + dateText(document.issueDate) : "") + (document.expiryDate ? ", Hết hạn " + dateText(document.expiryDate) : "")).join("<br>")}</div></div><ol class="timeline">${application.history.map((item) => `<li><strong>${escapeHtml(item.status)} - ${escapeHtml(approvalStatusText(item.status))}</strong><p>${escapeHtml(item.comments)}</p><time>${dateText(item.changedAt)}</time></li>`).join("")}</ol>`).join("");
}

function selectedOptions(select) {
  return Array.from(select.selectedOptions).map((option) => option.value);
}

function validateRegistration(form) {
  clearFormErrors(form);
  let valid = true;
  const requiredNames = ["legalName", "taxCode", "headquartersAddress", "supplierType", "transactionPhone", "transactionEmail", "contactName", "contactPosition", "contactPhone", "contactEmail", "accountNumber", "bankName", "beneficiaryName", "documentType"];
  requiredNames.forEach((name) => {
    const field = form.elements.namedItem(name);
    if (!String(field.value || "").trim()) {
      showFieldError(form, name, "Trường này là bắt buộc.");
      valid = false;
    } else if (field.type === "email" && !field.validity.valid) {
      showFieldError(form, name, "Email chưa đúng định dạng.");
      valid = false;
    }
  });
  const taxCodeField = form.elements.namedItem("taxCode");
  const taxCode = String(taxCodeField.value || "").replace(/\D/g, "");
  if (taxCode && !/^\d{10}(\d{3})?$/.test(taxCode)) {
    showFieldError(form, "taxCode", "Mã số thuế cần có 10 hoặc 13 chữ số.");
    valid = false;
  } else if (taxCode && state.knownTaxCodes.includes(taxCode)) {
    showFieldError(form, "taxCode", "Mã số thuế này đã có hồ sơ trên hệ thống.");
    valid = false;
  }
  if (!selectedOptions(form.elements.namedItem("itemCategories")).length) {
    showFieldError(form, "itemCategories", "Chọn ít nhất một ngành hàng cung cấp.");
    valid = false;
  }
  const files = Array.from(form.elements.namedItem("legalDocuments").files || []);
  if (!files.length) {
    showFieldError(form, "legalDocuments", "Tải lên ít nhất một tài liệu pháp lý.");
    valid = false;
  } else if (files.some((file) => file.size > 10 * 1024 * 1024 || !/\.(pdf|jpe?g|png)$/i.test(file.name))) {
    showFieldError(form, "legalDocuments", "Mỗi tệp phải là PDF, JPG hoặc PNG và không quá 10 MB.");
    valid = false;
  }
  const issueDate = form.elements.namedItem("documentIssueDate").value;
  const expiryDate = form.elements.namedItem("documentExpiryDate").value;
  if (issueDate && expiryDate && expiryDate < issueDate) {
    showFieldError(form, "documentExpiryDate", "Ngày hết hạn không thể trước ngày cấp.");
    valid = false;
  }
  if (!valid) focusFirstError(form);
  return valid;
}

function registerSupplier(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateRegistration(form)) return;
  const values = new FormData(form);
  const taxCode = String(values.get("taxCode")).replace(/\D/g, "");
  const files = Array.from(form.elements.namedItem("legalDocuments").files || []);
  const application = {
    code: "HS-" + new Date().getFullYear() + "-" + String(state.applications.length + 1).padStart(3, "0"),
    legalName: String(values.get("legalName")).trim(),
    taxCode,
    headquartersAddress: String(values.get("headquartersAddress")).trim(),
    supplierType: String(values.get("supplierType")),
    categories: selectedOptions(form.elements.namedItem("itemCategories")),
    phone: String(values.get("transactionPhone")).trim(),
    email: String(values.get("transactionEmail")).trim(),
    contact: { name: String(values.get("contactName")).trim(), position: String(values.get("contactPosition")).trim(), phone: String(values.get("contactPhone")).trim(), email: String(values.get("contactEmail")).trim(), isLegalRepresentative: form.elements.namedItem("legalRepresentative").checked, isPrimaryContact: form.elements.namedItem("primaryContact").checked },
    bankAccount: { accountNumber: String(values.get("accountNumber")).trim(), bankName: String(values.get("bankName")).trim(), branchName: String(values.get("branchName") || "").trim(), beneficiaryName: String(values.get("beneficiaryName")).trim(), isDefault: true, status: "ACTIVE" },
    documents: files.map((file) => ({ name: file.name, type: String(values.get("documentType")), issueDate: String(values.get("documentIssueDate") || ""), expiryDate: String(values.get("documentExpiryDate") || ""), description: String(values.get("documentDescription") || "").trim() })),
    approvalStatus: "PENDING_BPTC_REVIEW",
    operationStatus: "",
    statusReason: "",
    submittedAt: todayIso(),
    history: [{ status: "PENDING_BPTC_REVIEW", comments: "Hồ sơ đã được chuyển về hệ thống nội bộ để Bộ phận mua sắm xét duyệt.", changedAt: todayIso() }]
  };
  state.applications.push(application);
  state.knownTaxCodes.push(taxCode);
  state.notifications.push({ title: "Đã tiếp nhận hồ sơ đăng ký", content: "Mã hồ sơ " + application.code + " đang chờ Bộ phận mua sắm xét duyệt.", sentAt: new Date().toLocaleString("vi-VN"), emailStatus: "Đã gửi" });
  persist();
  renderApplicationStatus();
  form.reset();
  showToast("Đã gửi hồ sơ đăng ký. Tài khoản sẽ được cấp sau khi hồ sơ được phê duyệt.");
  byId("applicationStatusPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderInvitations() {
  const table = byId("invitationTable");
  if (!table) return;
  table.innerHTML = state.rfqs.map((rfq) => {
    const current = rfq.issueStatus === "SENT";
    const isOpen = current && rfq.responseDeadline >= todayIso();
    const responseLabel = rfq.invitationStatus === "PENDING" && !isOpen ? "Hết hạn" : responseStatusText(rfq.invitationStatus);
    return `<tr><td><strong>${escapeHtml(rfq.rfqCode)}</strong></td><td>${escapeHtml(rfq.rfqName)}</td><td>Lần ${rfq.issueNo}<br><span class="muted">${current ? "Hiện hành" : "Không còn hiệu lực"}</span></td><td>${dateText(rfq.issuedAt)}</td><td>${dateText(rfq.responseDeadline)}</td><td class="plain-state">${escapeHtml(responseLabel)}</td><td><button class="button" type="button" data-action="view-invitation" data-code="${escapeHtml(rfq.rfqCode)}">Xem hồ sơ</button></td></tr>`;
  }).join("") || `<tr><td colspan="7" class="empty-state">Không có lời mời chào giá.</td></tr>`;
  byId("invitationCount").textContent = "Tổng cộng: " + state.rfqs.length + " lời mời";
  renderQuotationHistory();
}

function canRespond(rfq) {
  return rfq && rfq.issueStatus === "SENT" && rfq.responseDeadline >= todayIso() && !["DECLINED", "EXPIRED"].includes(rfq.invitationStatus);
}

function renderInvitationDetails(rfq) {
  selectedRfqCode = rfq.rfqCode;
  const details = byId("rfqDetails");
  details.hidden = false;
  byId("rfqTitle").textContent = rfq.rfqCode + " — " + rfq.rfqName;
  byId("rfqMetadata").innerHTML = [
    ["Lần phát hành", "Lần " + rfq.issueNo + ", " + (rfq.issueStatus === "SENT" ? "Hiện hành" : "Không còn hiệu lực")],
    ["Hạn nộp báo giá", dateText(rfq.responseDeadline)],
    ["Hiệu lực tối thiểu", rfq.minValidityDays + " ngày kể từ hạn nộp"],
    ["Loại tiền tệ", rfq.currency],
    ["Điều khoản thanh toán", rfq.paymentTerms],
    ["Điều kiện giao hàng", rfq.deliveryTerms]
  ].map(([label, value]) => `<div class="detail-cell"><strong>${escapeHtml(label)}</strong>${escapeHtml(value)}</div>`).join("");
  byId("rfqLines").innerHTML = rfq.lines.map((line) => `<tr><td>${escapeHtml(line.id)}</td><td><strong>${escapeHtml(line.item)}</strong><br>${escapeHtml(line.specification)}</td><td>${Number(line.quantity)} ${escapeHtml(line.unit)}</td><td>${dateText(line.requiredDate)}</td><td>${escapeHtml(line.location)}</td></tr>`).join("");
  byId("rfqCriteria").innerHTML = `<ul>${rfq.criteria.map((criterion) => `<li>${escapeHtml(criterion)}</li>`).join("")}</ul>`;
  byId("rfqTerms").textContent = rfq.terms;
  byId("rfqDocuments").innerHTML = (rfq.documents || []).map((documentName) => `<li>${escapeHtml(documentName)} <span class="muted">(tài liệu mẫu)</span></li>`).join("") || `<li>Không có tài liệu đính kèm.</li>`;
  const active = canRespond(rfq);
  byId("startQuotation").disabled = !active;
  byId("startQuotation").textContent = latestQuotation(rfq) ? "Nộp lại báo giá" : "Tham gia và lập báo giá";
  byId("declineInvitation").hidden = !active || rfq.invitationStatus !== "PENDING";
  byId("quotationArea").hidden = true;
  details.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderQuotationLines(rfq) {
  byId("quotationLines").innerHTML = rfq.lines.map((line, index) => `<tr data-line-row="${escapeHtml(line.id)}">
    <td><input type="checkbox" class="quote-line-check" value="${escapeHtml(line.id)}" aria-label="Chào giá mặt hàng ${escapeHtml(line.item)}" /></td>
    <td><strong>${escapeHtml(line.item)}</strong><br><span class="muted">${escapeHtml(line.specification)}, Yêu cầu ${Number(line.quantity)} ${escapeHtml(line.unit)}</span></td>
    <td><input class="num-input quote-line-input" data-line="${index}" data-field="quantity" type="number" min="1" step="1" inputmode="numeric" aria-label="Số lượng chào ${escapeHtml(line.item)}" disabled /><div class="field-error" data-line-error="quantity" aria-live="polite"></div></td>
    <td><input class="num-input quote-line-input" data-line="${index}" data-field="unitPrice" type="number" min="1" step="1" inputmode="numeric" aria-label="Đơn giá ${escapeHtml(line.item)}" disabled /><div class="field-error" data-line-error="unitPrice" aria-live="polite"></div></td>
    <td><input class="num-input quote-line-input" data-line="${index}" data-field="vatRate" type="number" min="0" max="100" step="1" inputmode="numeric" value="10" aria-label="Thuế suất VAT ${escapeHtml(line.item)}" disabled /><div class="field-error" data-line-error="vatRate" aria-live="polite"></div></td>
    <td class="num" data-line-total="${index}">0 đ</td>
    <td><input class="quote-line-input" data-line="${index}" data-field="brandModel" aria-label="Nhãn hiệu hoặc model ${escapeHtml(line.item)}" disabled /></td>
    <td><input class="quote-line-input" data-line="${index}" data-field="specification" aria-label="Thông số nhà cung cấp chào ${escapeHtml(line.item)}" disabled /><div class="field-error" data-line-error="specification" aria-live="polite"></div></td>
    <td><input class="quote-line-input" data-line="${index}" data-field="originCountry" aria-label="Xuất xứ ${escapeHtml(line.item)}" disabled /></td>
    <td><input class="num-input quote-line-input" data-line="${index}" data-field="deliveryDays" type="number" min="1" step="1" inputmode="numeric" aria-label="Thời gian giao hàng ${escapeHtml(line.item)}" disabled /><div class="field-error" data-line-error="deliveryDays" aria-live="polite"></div></td>
    <td><input class="num-input quote-line-input" data-line="${index}" data-field="warrantyMonths" type="number" min="0" step="1" inputmode="numeric" aria-label="Thời hạn bảo hành ${escapeHtml(line.item)}" value="12" disabled /></td>
  </tr>`).join("");
  byId("quotationRfqCode").textContent = rfq.rfqCode + ", Lần " + rfq.issueNo;
  byId("quotationCurrency").value = rfq.currency;
  byId("paymentTerms").value = rfq.paymentTerms;
  byId("deliveryTerms").value = rfq.deliveryTerms;
  byId("quotationDate").value = todayIso();
  const minimumDate = addDays(rfq.responseDeadline, rfq.minValidityDays);
  byId("validUntil").min = minimumDate;
  byId("validityHint").textContent = "Báo giá phải có hiệu lực ít nhất đến " + dateText(minimumDate) + " (hạn nộp + " + rfq.minValidityDays + " ngày).";
  const previous = latestQuotation(rfq);
  const form = byId("quotationForm");
  form.elements.namedItem("supplierQuoteNumber").value = previous ? previous.quoteNumber.replace(/-\d+$/, "") + "-" + (previous.versionNo + 1) : "BG-SV-" + rfq.rfqCode.slice(-3) + "-01";
  form.elements.namedItem("validUntil").value = minimumDate;
  form.elements.namedItem("quotationNotes").value = "";
  byId("quotationArea").hidden = false;
  calculateQuotationTotals();
}

function calculateQuotationTotals() {
  const table = byId("quotationLines");
  if (!table) return;
  let subtotal = 0;
  let vatTotal = 0;
  table.querySelectorAll(".quote-line-check:checked").forEach((checkbox) => {
    const row = checkbox.closest("tr");
    const field = (name) => Number(row.querySelector(`[data-field="${name}"]`).value || 0);
    const lineAmount = field("quantity") * field("unitPrice");
    const tax = Math.round(lineAmount * field("vatRate") / 100);
    subtotal += lineAmount;
    vatTotal += tax;
    row.querySelector("[data-line-total]").textContent = money(lineAmount + tax);
  });
  table.querySelectorAll(".quote-line-check:not(:checked)").forEach((checkbox) => {
    checkbox.closest("tr").querySelector("[data-line-total]").textContent = "0 đ";
  });
  byId("subtotalAmount").textContent = money(subtotal);
  byId("vatAmount").textContent = money(vatTotal);
  byId("grandTotal").textContent = money(subtotal + vatTotal);
}

function renderQuotationHistory() {
  const target = byId("quotationHistory");
  if (!target) return;
  const rows = state.rfqs.flatMap((rfq) => (rfq.quotations || []).map((quote) => ({ rfq, quote })));
  target.innerHTML = rows.length ? rows.map(({ rfq, quote }) => `<tr><td>${escapeHtml(quote.quoteNumber)}</td><td>${escapeHtml(rfq.rfqCode)}, Lần ${rfq.issueNo}</td><td>${quote.versionNo}${quote.isLatest ? ", Bản mới nhất" : ", Đã thay thế"}</td><td>${dateText(quote.submittedAt)}</td><td>${dateText(quote.validUntil)}</td><td class="num">${money(quote.total, rfq.currency)}</td><td class="plain-state">${escapeHtml(quote.status === "SUBMITTED" ? "Đã nộp" : quote.status)}</td></tr>`).join("") : `<tr><td colspan="7" class="empty-state">Chưa có báo giá nào được nộp.</td></tr>`;
}

function showQuoteError(name, message) {
  const form = byId("quotationForm");
  const error = form.querySelector(`[data-error-for="${name}"]`);
  if (error) error.textContent = message || "";
  const field = form.elements.namedItem(name);
  if (field && field.setAttribute) {
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }
}

function validateQuotation(form, rfq) {
  clearFormErrors(form);
  byId("quotationFormError").textContent = "";
  form.querySelectorAll("[data-line-error]").forEach((error) => { error.textContent = ""; });
  let valid = true;
  ["supplierQuoteNumber", "quotationDate", "validUntil", "paymentTerms", "deliveryTerms"].forEach((name) => {
    if (!String(form.elements.namedItem(name).value || "").trim()) {
      showQuoteError(name, "Trường này là bắt buộc.");
      valid = false;
    }
  });
  if (form.elements.namedItem("quotationDate").value > rfq.responseDeadline || todayIso() > rfq.responseDeadline) {
    showQuoteError("quotationDate", "Đã quá hạn nộp báo giá của lần phát hành này.");
    valid = false;
  }
  const minimumDate = addDays(rfq.responseDeadline, rfq.minValidityDays);
  if (form.elements.namedItem("validUntil").value && form.elements.namedItem("validUntil").value < minimumDate) {
    showQuoteError("validUntil", "Hiệu lực báo giá phải đến ít nhất " + dateText(minimumDate) + ".");
    valid = false;
  }
  const selected = Array.from(form.querySelectorAll(".quote-line-check:checked"));
  if (!selected.length) {
    byId("quotationFormError").textContent = "Chọn ít nhất một mặt hàng để báo giá.";
    form.querySelector(".quote-line-check").focus();
    valid = false;
  }
  let firstLineInput = null;
  selected.forEach((checkbox) => {
    const row = checkbox.closest("tr");
    const line = rfq.lines[Number(row.querySelector("[data-line]").dataset.line)];
    const values = {};
    row.querySelectorAll("[data-field]").forEach((input) => { values[input.dataset.field] = input.value; });
    const problems = {
      quantity: !Number.isInteger(Number(values.quantity)) || Number(values.quantity) <= 0 ? "Nhập số lượng nguyên lớn hơn 0." : "",
      unitPrice: !Number.isFinite(Number(values.unitPrice)) || Number(values.unitPrice) <= 0 ? "Nhập đơn giá lớn hơn 0." : "",
      vatRate: !Number.isFinite(Number(values.vatRate)) || Number(values.vatRate) < 0 || Number(values.vatRate) > 100 ? "Thuế suất cần từ 0 đến 100%." : "",
      specification: !String(values.specification || "").trim() ? "Nhập nhãn hiệu hoặc thông số chào." : "",
      deliveryDays: !Number.isInteger(Number(values.deliveryDays)) || Number(values.deliveryDays) < 1 ? "Nhập số ngày giao hàng nguyên lớn hơn 0." : ""
    };
    Object.keys(problems).forEach((name) => {
      const error = row.querySelector(`[data-line-error="${name}"]`);
      error.textContent = problems[name];
      const input = row.querySelector(`[data-field="${name}"]`);
      if (problems[name]) {
        input.setAttribute("aria-invalid", "true");
        firstLineInput = firstLineInput || input;
        valid = false;
      } else {
        input.removeAttribute("aria-invalid");
      }
    });
  });
  if (!valid) {
    focusFirstError(form);
    if (firstLineInput && form.querySelector("[aria-invalid='true']") === null) firstLineInput.focus();
  }
  return valid;
}

function submitQuotation(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const rfq = findRfq(selectedRfqCode);
  if (!canRespond(rfq)) {
    showToast("Lần phát hành này không còn nhận báo giá.");
    return;
  }
  if (!validateQuotation(form, rfq)) return;
  const quoteLines = Array.from(form.querySelectorAll(".quote-line-check:checked")).map((checkbox) => {
    const row = checkbox.closest("tr");
    const values = {};
    row.querySelectorAll("[data-field]").forEach((input) => { values[input.dataset.field] = input.value; });
    return {
      lineId: checkbox.value,
      quantity: Number(values.quantity),
      unitPrice: Number(values.unitPrice),
      vatRate: Number(values.vatRate),
      specification: String(values.specification).trim(),
      brandModel: String(values.brandModel || "").trim(),
      originCountry: String(values.originCountry || "").trim(),
      deliveryDays: Number(values.deliveryDays),
      warrantyMonths: Number(values.warrantyMonths || 0)
    };
  });
  const subtotal = quoteLines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  const vat = quoteLines.reduce((sum, line) => sum + Math.round(line.quantity * line.unitPrice * line.vatRate / 100), 0);
  (rfq.quotations || []).forEach((quote) => { quote.isLatest = false; });
  const previous = (rfq.quotations || []).reduce((max, quote) => Math.max(max, Number(quote.versionNo)), 0);
  const values = new FormData(form);
  const quotation = {
    quoteNumber: String(values.get("supplierQuoteNumber")).trim(),
    versionNo: previous + 1,
    isLatest: true,
    submittedAt: todayIso(),
    validUntil: String(values.get("validUntil")),
    currency: rfq.currency,
    paymentTerms: String(values.get("paymentTerms")).trim(),
    deliveryTerms: String(values.get("deliveryTerms")).trim(),
    notes: String(values.get("quotationNotes") || "").trim(),
    documents: Array.from(form.elements.namedItem("quotationDocuments").files || []).map((file) => file.name),
    status: "SUBMITTED",
    subtotal,
    vat,
    total: subtotal + vat,
    lines: quoteLines.map((line) => ({ ...line, unit: rfq.lines.find((rfqLine) => rfqLine.id === line.lineId).unit }))
  };
  rfq.quotations.push(quotation);
  rfq.invitationStatus = "SUBMITTED";
  rfq.respondedAt = todayIso();
  state.notifications.push({ title: "Đã nộp báo giá", content: quotation.quoteNumber + ", " + rfq.rfqCode + ", Lần " + rfq.issueNo + ", Phiên bản " + quotation.versionNo + ".", sentAt: new Date().toLocaleString("vi-VN"), emailStatus: "Đã gửi" });
  persist();
  renderInvitations();
  form.reset();
  byId("quotationArea").hidden = true;
  showToast("Đã nộp báo giá. Bản mới nhất đã được ghi nhận cho lần phát hành hiện hành.");
}

function declineInvitation() {
  const rfq = findRfq(selectedRfqCode);
  if (!canRespond(rfq) || rfq.invitationStatus !== "PENDING") return;
  if (!window.confirm("Bạn xác nhận từ chối tham gia " + rfq.rfqCode + " lần " + rfq.issueNo + "?")) return;
  rfq.invitationStatus = "DECLINED";
  rfq.respondedAt = todayIso();
  state.notifications.push({ title: "Đã từ chối lời mời chào giá", content: "Bạn đã từ chối " + rfq.rfqCode + ", lần phát hành " + rfq.issueNo + ".", sentAt: new Date().toLocaleString("vi-VN"), emailStatus: "Đã gửi" });
  persist();
  renderInvitations();
  byId("rfqDetails").hidden = true;
  showToast("Đã cập nhật trạng thái từ chối chào giá.");
}

function eligibleOrders() {
  return state.orders.filter((order) => order.supplierId === supplier.id && order.status === "ISSUED");
}

function renderOrderOptions() {
  const select = byId("invoiceOrder");
  if (!select) return;
  const eligible = eligibleOrders();
  const previous = select.value;
  const available = eligible.filter((order) => outstandingOrderValue(order) > 0);
  select.innerHTML = available.length ? available.map((order) => `<option value="${escapeHtml(order.code)}">${escapeHtml(order.code)}, Còn lập hóa đơn ${money(outstandingOrderValue(order), order.currency)}</option>`).join("") : `<option value="">Không có đơn đặt hàng đủ điều kiện</option>`;
  select.disabled = !available.length;
  if (available.some((order) => order.code === previous)) select.value = previous;
  renderSelectedOrderSummary();
}

function renderSelectedOrderSummary() {
  const select = byId("invoiceOrder");
  if (!select) return;
  const order = orderByCode(select.value);
  const summary = byId("invoiceOrderSummary");
  if (!order) {
    summary.textContent = "Hiện không có PO đã phát hành còn giá trị để lập hóa đơn.";
    byId("orderEligibility").textContent = "Chỉ PO đã phát hành thuộc nhà cung cấp này được phép chọn.";
    byId("invoiceCurrency").value = "";
    return;
  }
  summary.innerHTML = `<strong>${escapeHtml(order.code)}</strong>, Tổng giá trị PO: ${money(order.totalAmount, order.currency)}, Đã lập hóa đơn: ${money(invoicedValue(order.code), order.currency)}, Còn được lập hóa đơn: <strong>${money(outstandingOrderValue(order), order.currency)}</strong>`;
  byId("orderEligibility").textContent = "Đã phát hành " + dateText(order.issuedAt) + ", " + order.itemSummary + ", " + order.deliveryAddress;
  byId("invoiceCurrency").value = order.currency;
}

function renderInvoices() {
  const table = byId("invoiceTable");
  if (!table) return;
  renderOrderOptions();
  table.innerHTML = state.invoices.length ? state.invoices.map((invoice) => {
    const paymentStatus = invoice.paymentStatus || "Chưa có dữ liệu thanh toán";
    return `<tr><td><strong>${escapeHtml(invoice.invoiceNumber)}</strong><br><span class="muted">${escapeHtml(invoice.fileName || "Chưa có tên tệp")}</span></td><td>${dateText(invoice.invoiceDate)}</td><td>${escapeHtml(invoice.poCode)}</td><td class="num">${money(invoice.amount, invoice.currencyCode)}</td><td class="plain-state">${escapeHtml(invoice.status)}</td><td class="plain-state">${escapeHtml(paymentStatus)}</td><td class="num">${money(invoice.paidAmount || 0, invoice.currencyCode)}</td><td class="num">${money(invoice.advanceOffsetAmount || 0, invoice.currencyCode)}</td><td class="num">${money(outstandingInvoiceValue(invoice), invoice.currencyCode)}</td><td>${dateText(invoice.paymentDueDate)}</td></tr>`;
  }).join("") : `<tr><td colspan="10" class="empty-state">Chưa có hóa đơn được nộp.</td></tr>`;
  byId("orderTable").innerHTML = state.orders.filter((order) => order.supplierId === supplier.id).map((order) => `<tr><td>${escapeHtml(order.code)}</td><td>${dateText(order.issuedAt)}</td><td class="num">${money(order.totalAmount, order.currency)}</td><td class="num">${money(invoicedValue(order.code), order.currency)}</td><td class="num">${money(outstandingOrderValue(order), order.currency)}</td><td class="plain-state">${escapeHtml(order.status === "ISSUED" ? "Đã phát hành" : order.status === "PENDING_APPROVAL" ? "Chờ phê duyệt" : order.status)}</td></tr>`).join("");
}

function validateInvoice(form) {
  clearFormErrors(form);
  let valid = true;
  const requiredNames = ["poCode", "invoiceNumber", "invoiceDate", "invoiceAmount", "invoiceFile"];
  requiredNames.forEach((name) => {
    const field = form.elements.namedItem(name);
    if (!field || !String(field.value || "").trim()) {
      showFieldError(form, name, "Trường này là bắt buộc.");
      valid = false;
    }
  });
  const order = orderByCode(form.elements.namedItem("poCode").value);
  if (!order || order.supplierId !== supplier.id || order.status !== "ISSUED") {
    showFieldError(form, "poCode", "Chỉ được nộp hóa đơn cho PO đã phát hành thuộc nhà cung cấp này.");
    valid = false;
  }
  const amount = Number(form.elements.namedItem("invoiceAmount").value);
  if (order && Number.isFinite(amount) && amount > outstandingOrderValue(order)) {
    showFieldError(form, "invoiceAmount", "Giá trị vượt phần PO còn được lập hóa đơn (" + money(outstandingOrderValue(order)) + ").");
    valid = false;
  }
  if (form.elements.namedItem("invoiceAmount").value && (!Number.isInteger(amount) || amount <= 0)) {
    showFieldError(form, "invoiceAmount", "Nhập số tiền nguyên lớn hơn 0.");
    valid = false;
  }
  const taxAmount = Number(form.elements.namedItem("taxAmount").value || 0);
  if (!Number.isInteger(taxAmount) || taxAmount < 0 || taxAmount > amount) {
    showFieldError(form, "taxAmount", "Tiền thuế phải là số nguyên từ 0 đến giá trị hóa đơn.");
    valid = false;
  }
  const invoiceNumber = String(form.elements.namedItem("invoiceNumber").value || "").trim().toLocaleLowerCase("vi");
  if (invoiceNumber && state.invoices.some((invoice) => invoice.invoiceNumber.toLocaleLowerCase("vi") === invoiceNumber)) {
    showFieldError(form, "invoiceNumber", "Số hóa đơn đã tồn tại.");
    valid = false;
  }
  const file = form.elements.namedItem("invoiceFile").files[0];
  if (file && (file.size > 10 * 1024 * 1024 || !/\.(pdf|jpe?g|png)$/i.test(file.name))) {
    showFieldError(form, "invoiceFile", "Tệp phải là PDF, JPG hoặc PNG và không quá 10 MB.");
    valid = false;
  }
  if (!valid) focusFirstError(form);
  return valid;
}

function submitInvoice(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateInvoice(form)) return;
  const values = new FormData(form);
  const invoice = {
    invoiceNumber: String(values.get("invoiceNumber")).trim(),
    poCode: String(values.get("poCode")),
    invoiceDate: String(values.get("invoiceDate")),
    amount: Number(values.get("invoiceAmount")),
    taxAmount: Number(values.get("taxAmount") || 0),
    currencyCode: String(values.get("currencyCode") || "VND"),
    fileName: form.elements.namedItem("invoiceFile").files[0].name,
    status: "Đã nộp",
    paymentStatus: "",
    paidAmount: 0,
    advanceOffsetAmount: 0,
    paymentDueDate: "",
    lastPaidAt: "",
    submittedAt: todayIso(),
    remarks: String(values.get("remarks") || "").trim()
  };
  state.invoices.unshift(invoice);
  state.notifications.push({ title: "Đã tiếp nhận hóa đơn", content: invoice.invoiceNumber + " cho " + invoice.poCode + " đã được chuyển về hệ thống nội bộ.", sentAt: new Date().toLocaleString("vi-VN"), emailStatus: "Đã gửi" });
  persist();
  renderInvoices();
  form.reset();
  byId("invoiceDate").value = todayIso();
  byId("invoiceTaxAmount").value = "0";
  showToast("Đã nộp hóa đơn và chuyển thông tin về hệ thống nội bộ.");
}

function initializePage() {
  const page = document.body.dataset.page;
  const isAuthenticated = sessionStorage.getItem(AUTH_KEY) === supplier.id;
  const protectedPages = ["overview", "quotations", "invoices", "supplier-profile"];
  if (protectedPages.includes(page) && !isAuthenticated) {
    window.location.replace("index.html");
    return;
  }
  if ((page === "welcome" || page === "login") && isAuthenticated) {
    window.location.replace("tong-quan.html");
    return;
  }
  if (protectedPages.includes(page)) {
    document.body.classList.remove("auth-pending");
    const accountName = byId("accountName");
    if (accountName) accountName.textContent = supplier.name;
  }
  if (page === "overview") renderOverview();
  if (page === "registration") renderApplicationStatus();
  if (page === "quotations") renderInvitations();
  if (page === "invoices") {
    byId("invoiceDate").value = todayIso();
    renderInvoices();
  }
  if (page === "supplier-profile") renderSupplierProfile();
}

function handleLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  clearFormErrors(form);
  const loginError = byId("loginError");
  loginError.textContent = "";
  loginError.hidden = true;
  loginError.classList.remove("is-italic");
  const username = String(form.elements.namedItem("username").value || "").trim().toLocaleLowerCase("vi");
  const password = String(form.elements.namedItem("password").value || "");
  let valid = true;
  ["username", "password"].forEach((name) => {
    if (!String(form.elements.namedItem(name).value || "").trim()) {
      showFieldError(form, name, "Trường này là bắt buộc.");
      valid = false;
    }
  });
  if (!valid) {
    focusFirstError(form);
    return;
  }
  if (username === "phuongnam" && password === "123456") {
    loginError.classList.add("is-italic");
    loginError.textContent = "Tài khoản chưa được kích hoạt. Vui lòng chờ Bộ phận Tài chính và Cấp phê duyệt xử lý hồ sơ.";
    loginError.hidden = false;
    return;
  }
  if (username !== "saoviet" || password !== "123456") {
    byId("loginError").textContent = "Tên đăng nhập hoặc mật khẩu không đúng.";
    return;
  }
  sessionStorage.setItem(AUTH_KEY, supplier.id);
  window.location.href = "tong-quan.html";
}

// 3. XỬ LÝ SỰ KIỆN & MODAL
document.addEventListener("DOMContentLoaded", () => {
  initializePage();

  document.querySelectorAll("[data-logout]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      sessionStorage.removeItem(AUTH_KEY);
      window.location.href = "index.html";
    });
  });

  const loginForm = byId("loginForm");
  if (loginForm) loginForm.addEventListener("submit", handleLogin);

  const registrationForm = byId("registrationForm");
  if (registrationForm) registrationForm.addEventListener("submit", registerSupplier);

  const quotationForm = byId("quotationForm");
  if (quotationForm) {
    quotationForm.addEventListener("submit", submitQuotation);
    quotationForm.addEventListener("input", calculateQuotationTotals);
    quotationForm.addEventListener("change", (event) => {
      if (event.target.matches(".quote-line-check")) {
        const row = event.target.closest("tr");
        row.querySelectorAll(".quote-line-input").forEach((input) => {
          input.disabled = !event.target.checked;
          if (!event.target.checked) {
            input.removeAttribute("aria-invalid");
            row.querySelectorAll("[data-line-error]").forEach((error) => { error.textContent = ""; });
          }
        });
      }
      calculateQuotationTotals();
    });
    byId("startQuotation").addEventListener("click", () => {
      const rfq = findRfq(selectedRfqCode);
      if (!canRespond(rfq)) return;
      renderQuotationLines(rfq);
      byId("quotationArea").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    byId("cancelQuotation").addEventListener("click", () => { byId("quotationArea").hidden = true; });
    byId("declineInvitation").addEventListener("click", declineInvitation);
    byId("closeRfqDetails").addEventListener("click", () => { byId("rfqDetails").hidden = true; byId("quotationArea").hidden = true; });
    byId("invitationTable").addEventListener("click", (event) => {
      const button = event.target.closest("[data-action='view-invitation']");
      if (button) renderInvitationDetails(findRfq(button.dataset.code));
    });
  }

  const invoiceForm = byId("invoiceForm");
  if (invoiceForm) {
    invoiceForm.addEventListener("submit", submitInvoice);
    byId("invoiceOrder").addEventListener("change", renderSelectedOrderSummary);
  }
});
