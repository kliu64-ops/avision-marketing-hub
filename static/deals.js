// =====================================================================
// AVISION HOME REALTY INC. — Deals 交单与档案管理中心 (Deal Desk Hub)
// =====================================================================
(function () {
  const STORAGE_DEALS_KEY = "avision_mkt_deals_v1";
  const IDB_NAME = "AvisionDealsFilesDB";
  const IDB_STORE = "files";
  const IDB_VERSION = 1;

  const DEAL_STATUSES = [
    { id: "new", label: "📥 新收到", color: "#1d4ed8", bg: "#eff6ff" },
    { id: "reviewing", label: "🔍 核对文件中", color: "#b45309", bg: "#fffbeb" },
    { id: "ready", label: "✅ 待交 Deal Dept", color: "#0b3b35", bg: "#ecfdf5" },
    { id: "submitted", label: "📤 已交 Deal Dept", color: "#6d28d9", bg: "#f5f3ff" },
    { id: "closed", label: "🏁 已结案", color: "#334155", bg: "#f1f5f9" }
  ];

  const DEAL_TYPES = [
    { id: "sale", label: "买卖 Sale" },
    { id: "lease", label: "租赁 Lease" },
    { id: "precon", label: "楼花 Pre-Con" },
    { id: "assignment", label: "楼花转让 Assignment" }
  ];

  const DEAL_SIDES = [
    { id: "buyer", label: "买方 / 租客方 (Co-op)" },
    { id: "seller", label: "卖方 / 房东方 (Listing)" },
    { id: "dual", label: "双边代理 (Multiple)" }
  ];

  const DEAL_DOC_CATEGORIES = [
    { id: "trade_sheet", label: "Trade Record / Deal Sheet", required: true, keywords: ["trade", "deal sheet", "deal_sheet", "trs", "record sheet", "交单", "交易表"] },
    { id: "aps_lease", label: "APS 买卖合同 / Form 400 租约", required: true, keywords: ["aps", "agreement", "form 100", "form100", "100", "101", "form 400", "form400", "400", "lease", "offer", "purchase", "sale", "合同", "租约"] },
    { id: "coop_rep", label: "Confirmation of Co-op (Form 320/325)", required: true, keywords: ["320", "325", "coop", "co-op", "cooperation", "confirmation", "确认书"] },
    { id: "rep_agmt", label: "Listing / Buyer Rep Agreement (BRA/LRA)", required: true, keywords: ["bra", "lra", "form 200", "200", "form 300", "300", "listing agreement", "buyer rep", "representation", "委托"] },
    { id: "reco_guide", label: "RECO Info Guide / Disclosure", required: true, keywords: ["reco", "810", "wwr", "working with", "info guide", "disclosure", "指南"] },
    { id: "fintrac", label: "FINTRAC 身份核验与资金表", required: true, keywords: ["fintrac", "630", "635", "receipt of funds", "passport", "driver", "licence", "license", "id_", "_id", "身份", "护照", "驾照"] },
    { id: "deposit", label: "定金支票 / 汇款凭证 (Deposit)", required: true, keywords: ["deposit", "cheque", "check", "wire", "bank draft", "draft", "receipt", "定金", "支票", "汇款"] },
    { id: "mls_sched", label: "MLS 房源表 / Waiver / Amendment / 信用材料", required: false, keywords: ["mls", "schedule", "waiver", "123", "120", "124", "amend", "notice", "fulfillment", "status", "credit", "equifax", "employment", "paystub", "租客资料"] },
    { id: "other", label: "其他补充文件 (Other)", required: false, keywords: [] }
  ];

  // In-memory staging files for New Deal Modal before saving
  let _draftPendingFiles = [];
  let _idbPromise = null;

  function openDealsDB() {
    if (_idbPromise) return _idbPromise;
    _idbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") return resolve(null);
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    return _idbPromise;
  }

  async function saveBlobToIDB(fileId, blob) {
    const db = await openDealsDB();
    if (!db) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put({ id: fileId, blob });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function getBlobFromIDB(fileId) {
    const db = await openDealsDB();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(fileId);
      req.onsuccess = () => resolve(req.result ? req.result.blob : null);
      req.onerror = () => resolve(null);
    });
  }

  async function deleteBlobFromIDB(fileId) {
    const db = await openDealsDB();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(fileId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function autoClassifyDealFile(filename) {
    const lower = (filename || "").toLowerCase();
    for (const cat of DEAL_DOC_CATEGORIES) {
      if (cat.id === "other") continue;
      if (cat.keywords.some(kw => lower.includes(kw))) {
        return cat.id;
      }
    }
    return "other";
  }

  function formatFileSize(bytes) {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function saveDealsToStore() {
    try {
      localStorage.setItem(STORAGE_DEALS_KEY, JSON.stringify(state.deals || []));
    } catch (e) {}
  }

  window.initDealsStore = function () {
    try {
      const raw = localStorage.getItem(STORAGE_DEALS_KEY);
      state.deals = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(state.deals)) state.deals = [];
    } catch (e) {
      state.deals = [];
    }
    if (state.deals.length > 0 && !state.dealSelectedId) {
      state.dealSelectedId = state.deals[0].id;
    }
  };

  function getDealProgress(deal) {
    const reqCats = DEAL_DOC_CATEGORIES.filter(c => c.required);
    const presentSet = new Set((deal.files || []).map(f => f.category));
    const done = reqCats.filter(c => presentSet.has(c.id));
    const missing = reqCats.filter(c => !presentSet.has(c.id));
    return {
      doneCount: done.length,
      totalReq: reqCats.length,
      pct: Math.round((done.length / reqCats.length) * 100),
      missing
    };
  }

  window.setDealFilter = function (statusId) {
    state.dealFilter = statusId;
    renderApp();
  };

  window.setDealQuery = function (q) {
    state.dealQuery = q;
    renderApp();
  };

  window.selectDeal = function (id) {
    state.dealSelectedId = id;
    renderApp();
  };

  window.openNewDealModal = function (prefillAddress) {
    _draftPendingFiles = [];
    const defaultAgent = (state.agents && state.agents[0]) ? state.agents[0].name : "Kenny Liu";
    state.dealDraft = {
      address: prefillAddress || "",
      city: "",
      mls: "",
      dealType: "sale",
      side: "buyer",
      agentName: defaultAgent,
      price: "",
      closingDate: "",
      dealDeptEmail: "",
      emailSubject: "",
      notes: ""
    };
    state.showNewDealModal = true;
    renderApp();
  };

  window.closeNewDealModal = function () {
    state.showNewDealModal = false;
    state.dealDraft = null;
    _draftPendingFiles = [];
    renderApp();
  };

  window.updateDealDraftField = function (field, val) {
    if (!state.dealDraft) return;
    state.dealDraft[field] = val;
  };

  window.autoFillDealFromListing = function (listingId) {
    if (!state.dealDraft) return;
    const l = (state.listings || []).find(x => String(x.id) === String(listingId));
    if (!l) return;
    state.dealDraft.address = l.address || state.dealDraft.address;
    state.dealDraft.city = l.city || "";
    state.dealDraft.mls = l.mls_number || "";
    state.dealDraft.price = l.price || "";
    state.dealDraft.dealType = l.deal_type === "lease" ? "lease" : "sale";
    toast(`已自动带入房源资料：${l.address}`);
    renderApp();
  };

  window.handleDraftFilesInput = function (fileList) {
    if (!fileList || !fileList.length) return;
    Array.from(fileList).forEach(file => {
      _draftPendingFiles.push({
        tempId: "tmp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        file,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        category: autoClassifyDealFile(file.name)
      });
    });
    toast(`已自动识别并归类 ${fileList.length} 份文件`);
    renderApp();
  };

  window.setDraftFileCategory = function (tempId, catId) {
    const item = _draftPendingFiles.find(x => x.tempId === tempId);
    if (item) item.category = catId;
  };

  window.removeDraftFile = function (tempId) {
    _draftPendingFiles = _draftPendingFiles.filter(x => x.tempId !== tempId);
    renderApp();
  };

  window.submitNewDeal = async function () {
    const d = state.dealDraft;
    if (!d || !(d.address || "").trim()) {
      return toast("请先填写物业地址（Property Address）");
    }
    const dealId = "deal_" + Date.now();
    const savedFiles = [];
    for (const pf of _draftPendingFiles) {
      const fid = dealId + "_f_" + Math.random().toString(36).slice(2, 8);
      await saveBlobToIDB(fid, pf.file);
      savedFiles.push({
        id: fid,
        name: pf.name,
        size: pf.size,
        type: pf.type,
        category: pf.category,
        uploadedAt: new Date().toISOString()
      });
    }

    const reqCount = DEAL_DOC_CATEGORIES.filter(c => c.required).length;
    const presentReq = new Set(savedFiles.map(f => f.category));
    const allReqDone = DEAL_DOC_CATEGORIES.filter(c => c.required).every(c => presentReq.has(c.id));

    const newDeal = {
      id: dealId,
      address: d.address.trim(),
      city: (d.city || "").trim(),
      mls: (d.mls || "").trim().toUpperCase(),
      dealType: d.dealType || "sale",
      side: d.side || "buyer",
      agentName: (d.agentName || "").trim() || "未指定经纪",
      price: (d.price || "").trim(),
      closingDate: (d.closingDate || "").trim(),
      dealDeptEmail: (d.dealDeptEmail || "").trim(),
      emailSubject: (d.emailSubject || "").trim(),
      notes: (d.notes || "").trim(),
      status: allReqDone ? "ready" : (savedFiles.length > 0 ? "reviewing" : "new"),
      createdAt: new Date().toISOString(),
      submittedAt: null,
      files: savedFiles
    };

    state.deals = [newDeal, ...(state.deals || [])];
    saveDealsToStore();
    state.dealSelectedId = dealId;
    state.showNewDealModal = false;
    state.dealDraft = null;
    _draftPendingFiles = [];
    toast(`✅ 已建立 Deal：${newDeal.address}（已归档 ${savedFiles.length} 份文件）`);
    renderApp();
  };

  window.addFilesToExistingDeal = async function (dealId, fileList) {
    if (!fileList || !fileList.length) return;
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    deal.files = deal.files || [];
    for (const file of Array.from(fileList)) {
      const fid = dealId + "_f_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      await saveBlobToIDB(fid, file);
      deal.files.push({
        id: fid,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        category: autoClassifyDealFile(file.name),
        uploadedAt: new Date().toISOString()
      });
    }
    const prog = getDealProgress(deal);
    if (prog.missing.length === 0 && (deal.status === "new" || deal.status === "reviewing")) {
      deal.status = "ready";
    } else if (deal.status === "new") {
      deal.status = "reviewing";
    }
    saveDealsToStore();
    toast(`📂 已自动归类并加入 ${fileList.length} 份文件到 ${deal.address}`);
    renderApp();
  };

  window.updateDealFileCategory = function (dealId, fileId, catId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    const f = (deal.files || []).find(x => x.id === fileId);
    if (f) f.category = catId;
    saveDealsToStore();
    renderApp();
  };

  window.removeFileFromDeal = async function (dealId, fileId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    deal.files = (deal.files || []).filter(x => x.id !== fileId);
    await deleteBlobFromIDB(fileId);
    saveDealsToStore();
    toast("已移除该文件");
    renderApp();
  };

  window.updateDealStatus = function (dealId, statusId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    deal.status = statusId;
    if (statusId === "submitted" && !deal.submittedAt) {
      deal.submittedAt = new Date().toISOString();
    }
    saveDealsToStore();
    const st = DEAL_STATUSES.find(s => s.id === statusId);
    toast(`状态已更新为：${st ? st.label : statusId}`);
    renderApp();
  };

  window.updateDealField = function (dealId, field, value) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    deal[field] = value;
    saveDealsToStore();
  };

  window.deleteDeal = async function (dealId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    if (!confirm(`确定要删除 Deal「${deal.address}」及其全部 ${deal.files ? deal.files.length : 0} 份归档文件吗？`)) return;
    for (const f of (deal.files || [])) {
      await deleteBlobFromIDB(f.id);
    }
    state.deals = (state.deals || []).filter(x => x.id !== dealId);
    saveDealsToStore();
    state.dealSelectedId = state.deals.length ? state.deals[0].id : null;
    toast("已删除该 Deal");
    renderApp();
  };

  window.previewDealFile = async function (fileId, fileName) {
    const blob = await getBlobFromIDB(fileId);
    if (!blob) return toast("文件未在当前浏览器缓存中找到（如更换了设备请重新上传）");
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  window.downloadDealFile = async function (dealId, fileId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    const f = (deal.files || []).find(x => x.id === fileId);
    if (!f) return;
    const blob = await getBlobFromIDB(fileId);
    if (!blob) return toast("文件未在当前浏览器缓存中找到");
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  window.downloadAllDealFiles = async function (dealId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal || !(deal.files || []).length) return toast("该 Deal 还没有上传任何文件");
    const safeAddr = deal.address.replace(/[^\w\u4e00-\u9fa5-]+/g, "_");
    let count = 0;
    for (const f of deal.files) {
      const blob = await getBlobFromIDB(f.id);
      if (!blob) continue;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${safeAddr}_${f.category}_${f.name}`;
      a.click();
      count++;
      await new Promise(r => setTimeout(r, 260));
      setTimeout(() => URL.revokeObjectURL(url), 8000);
    }
    toast(`⬇️ 已打包下载 ${count} 份规范命名的交单文件，可直接拖入邮件发给 Deal Dept！`);
  };

  function buildDealDeptSummaryText(deal) {
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || { label: deal.dealType };
    const sideObj = DEAL_SIDES.find(s => s.id === deal.side) || { label: deal.side };
    const prog = getDealProgress(deal);
    const fileLines = (deal.files || []).map((f, i) => {
      const cat = DEAL_DOC_CATEGORIES.find(c => c.id === f.category);
      return `${i + 1}. [${cat ? cat.label : f.category}] ${f.name} (${formatFileSize(f.size)})`;
    });
    const missingLines = prog.missing.map(c => `- ${c.label}`);

    return [
      `Hi Deal Department,`,
      ``,
      `Please find below the deal submission package for processing:`,
      ``,
      `• Property Address: ${deal.address}${deal.city ? ", " + deal.city : ""}`,
      `• MLS® #: ${deal.mls || "N/A"}`,
      `• Deal Type / Side: ${typeObj.label} | ${sideObj.label}`,
      `• Agent: ${deal.agentName}`,
      `• Price / Rent: ${deal.price || "TBD"}`,
      `• Closing / Commencement Date: ${deal.closingDate || "TBD"}`,
      deal.emailSubject ? `• Source Email Ref: ${deal.emailSubject}` : null,
      deal.notes ? `• Notes: ${deal.notes}` : null,
      ``,
      `Attached Documents (${(deal.files || []).length} files | Required Checklist ${prog.doneCount}/${prog.totalReq}):`,
      ...(fileLines.length ? fileLines : ["(No files attached yet)"]),
      ...(missingLines.length ? [``, `Pending / Missing Required Items:`, ...missingLines] : [``, `✅ All required compliance documents are included.`]),
      ``,
      `Best regards,`,
      `Avision Home Realty Inc., Brokerage`,
      `Tel: 905-531-3388`
    ].filter(x => x !== null).join("\n");
  }

  window.copyDealDeptEmail = async function (dealId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    const body = buildDealDeptSummaryText(deal);
    try {
      await copyTextWithFallback(body);
      toast("📋 已复制交单汇总邮件正文！直接粘贴发给 Deal Department 即可");
    } catch (e) {
      toast("复制失败，请重试");
    }
  };

  window.openDealDeptMailto = function (dealId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || { label: deal.dealType };
    const to = encodeURIComponent(deal.dealDeptEmail || "");
    const subject = encodeURIComponent(`[Deal Submission] ${deal.address} - ${deal.agentName} (${typeObj.label})`);
    const body = encodeURIComponent(buildDealDeptSummaryText(deal));
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    if (deal.status !== "submitted" && deal.status !== "closed") {
      deal.status = "submitted";
      deal.submittedAt = new Date().toISOString();
      saveDealsToStore();
      renderApp();
    }
    toast("📧 已打开邮件草稿并将状态更新为「已交 Deal Dept」（记得把下载的附件拖进邮件）");
  };

  window.printDealCoverSheet = function (dealId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    const prog = getDealProgress(deal);
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || { label: deal.dealType };
    const sideObj = DEAL_SIDES.find(s => s.id === deal.side) || { label: deal.side };
    const win = window.open("", "_blank");
    if (!win) return toast("浏览器拦截了弹窗，请允许弹窗后重试");
    const presentSet = new Set((deal.files || []).map(f => f.category));
    win.document.write(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Deal Cover Sheet - ${escHtml(deal.address)}</title>
<style>
  body{font-family:-apple-system,'PingFang SC',sans-serif;color:#0f172a;padding:36px;max-width:820px;margin:0 auto;}
  h1{margin:0;font-size:22px;color:#112041;}
  .sub{color:#64748b;font-size:13px;margin-top:4px;}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:22px 0;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;font-size:13.5px;}
  table{width:100%;border-collapse:collapse;margin-top:14px;font-size:13px;}
  th,td{border:1px solid #cbd5e1;padding:9px 11px;text-align:left;}
  th{background:#112041;color:#fff;}
  .ok{color:#047857;font-weight:700;} .miss{color:#b91c1c;font-weight:700;}
</style></head><body>
  <h1>AVISION HOME REALTY INC. — DEAL SUBMISSION COVER SHEET</h1>
  <div class="sub">Brokerage Deal Desk · 1A-7100 Warden Ave, Markham, ON · Tel: 905-531-3388</div>
  <div class="grid">
    <div><strong>Property Address:</strong> ${escHtml(deal.address)} ${escHtml(deal.city)}</div>
    <div><strong>MLS® #:</strong> ${escHtml(deal.mls || "N/A")}</div>
    <div><strong>Agent:</strong> ${escHtml(deal.agentName)}</div>
    <div><strong>Deal Type / Side:</strong> ${escHtml(typeObj.label)} / ${escHtml(sideObj.label)}</div>
    <div><strong>Price / Rent:</strong> ${escHtml(deal.price || "TBD")}</div>
    <div><strong>Closing Date:</strong> ${escHtml(deal.closingDate || "TBD")}</div>
    <div><strong>Checklist Status:</strong> ${prog.doneCount} / ${prog.totalReq} Required Docs</div>
    <div><strong>Generated:</strong> ${new Date().toLocaleString()}</div>
  </div>
  <h3>Document Checklist & Attached Files</h3>
  <table>
    <thead><tr><th>Document Category</th><th>Status</th><th>Attached Files</th></tr></thead>
    <tbody>
      ${DEAL_DOC_CATEGORIES.map(c => {
        const matched = (deal.files || []).filter(f => f.category === c.id);
        return `<tr>
          <td>${escHtml(c.label)}${c.required ? " *" : ""}</td>
          <td class="${matched.length ? "ok" : (c.required ? "miss" : "")}">${matched.length ? "✓ Attached" : (c.required ? "Missing" : "Optional")}</td>
          <td>${matched.length ? matched.map(f => escHtml(f.name)).join("<br>") : "—"}</td>
        </tr>`;
      }).join("")}
    </tbody>
  </table>
  ${deal.notes ? `<p style="margin-top:18px;font-size:13px;"><strong>Notes:</strong> ${escHtml(deal.notes)}</p>` : ""}
  <script>setTimeout(()=>window.print(), 300);</script>
</body></html>`);
    win.document.close();
  };

  window.renderDealsTab = function () {
    const deals = state.deals || [];
    const filter = state.dealFilter || "all";
    const q = (state.dealQuery || "").trim().toLowerCase();

    const filtered = deals.filter(d => {
      if (filter !== "all" && d.status !== filter) return false;
      if (q) {
        const fnames = (d.files || []).map(f => f.name).join(" ");
        const hay = `${d.address} ${d.city} ${d.mls} ${d.agentName} ${d.notes} ${fnames}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const selected = deals.find(d => d.id === state.dealSelectedId) || filtered[0] || null;
    const countByStatus = (st) => deals.filter(d => d.status === st).length;

    return `
      <section class="deals-shell">
        <div class="deals-hero">
          <div class="deals-hero-main">
            <div class="deals-eyebrow">AVISION HOME · BROKERAGE DEAL DESK</div>
            <h2>📁 Deals 交单与档案管理中心</h2>
            <p>经纪发 Email 交单过来后，只需<strong>输入物业地址 + 拖入/上传附件</strong>，系统自动按安省 RECO/TRREB 标准归类文件、核查缺漏，确认齐备后<strong>一键打包发给 Deal Department</strong>。</p>
          </div>
          <div class="deals-hero-actions">
            <button class="btn btn-gold" style="padding:11px 20px;font-size:0.9rem;" onclick="openNewDealModal()">➕ 新建 Deal / 收单入库</button>
          </div>
        </div>

        <div class="stats-row" style="margin-bottom:0;">
          <div class="stat-card"><div class="lbl">全部 Deals</div><div class="val">${deals.length}</div><div class="sub">所有已建立的交易档案</div></div>
          <div class="stat-card"><div class="lbl">📥 新收到 / 🔍 核对中</div><div class="val">${countByStatus("new") + countByStatus("reviewing")}</div><div class="sub">等待补齐文件或复核</div></div>
          <div class="stat-card"><div class="lbl">✅ 待交 Deal Dept</div><div class="val" style="color:#0b3b35;">${countByStatus("ready")}</div><div class="sub">必备文件齐备可提交</div></div>
          <div class="stat-card"><div class="lbl">📤 已交 Deal Dept / 结案</div><div class="val" style="color:#6d28d9;">${countByStatus("submitted") + countByStatus("closed")}</div><div class="sub">已移交公司财务/行政</div></div>
        </div>

        <div class="deals-toolbar">
          <div class="filter-pills">
            <button class="filter-pill ${filter === "all" ? "active" : ""}" onclick="setDealFilter('all')">全部 (${deals.length})</button>
            ${DEAL_STATUSES.map(st => `
              <button class="filter-pill ${filter === st.id ? "active" : ""}" onclick="setDealFilter('${st.id}')">${st.label} (${countByStatus(st.id)})</button>
            `).join("")}
          </div>
          <div class="deals-search">
            <input type="text" class="inp" value="${escHtml(state.dealQuery || "")}" placeholder="搜索地址、MLS#、经纪人或文件名…" oninput="setDealQuery(this.value)" />
          </div>
        </div>

        ${deals.length === 0 ? `
          <div class="deals-empty-box">
            <div style="font-size:40px;margin-bottom:10px;">📂</div>
            <h3>还没有建立任何 Deal 档案</h3>
            <p>当公司经纪发 Email 交单过来时，点下方按钮输入物业地址并把邮件里的 PDF / 合同 / FINTRAC / 支票照片直接拖进来，系统会自动帮你分类整理并生成发给 Deal Department 的交单包。</p>
            <button class="btn btn-primary" style="margin-top:14px;padding:10px 22px;" onclick="openNewDealModal()">➕ 立即建立第一个 Deal</button>
          </div>
        ` : `
          <div class="deals-workspace">
            <div class="deals-list-col">
              ${filtered.length === 0 ? `<div class="deals-list-empty">当前筛选条件下没有匹配的 Deal。</div>` : filtered.map(d => {
                const st = DEAL_STATUSES.find(s => s.id === d.status) || DEAL_STATUSES[0];
                const prog = getDealProgress(d);
                const isSel = selected && selected.id === d.id;
                return `
                  <article class="deal-list-card ${isSel ? "active" : ""}" onclick="selectDeal('${d.id}')">
                    <div class="dlc-top">
                      <span class="dlc-status" style="color:${st.color};background:${st.bg};">${st.label}</span>
                      <span class="dlc-date">${d.closingDate ? "交房 " + escHtml(d.closingDate) : new Date(d.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div class="dlc-addr">${escHtml(d.address)}</div>
                    <div class="dlc-meta">
                      <span>👤 ${escHtml(d.agentName)}</span>
                      ${d.mls ? `<span>· MLS® ${escHtml(d.mls)}</span>` : ""}
                      ${d.price ? `<span>· ${escHtml(d.price)}</span>` : ""}
                    </div>
                    <div class="dlc-prog-row">
                      <div class="dlc-prog-bar"><div class="dlc-prog-fill" style="width:${prog.pct}%;"></div></div>
                      <span class="dlc-prog-txt">${(d.files || []).length} 份文件 · 必备 ${prog.doneCount}/${prog.totalReq}</span>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>

            <div class="deals-detail-col">
              ${selected ? renderDealDetailPanel(selected) : `<div class="deals-list-empty">请在左侧选择一个 Deal 查看详情。</div>`}
            </div>
          </div>
        `}
      </section>
    `;
  };

  function renderDealDetailPanel(deal) {
    const st = DEAL_STATUSES.find(s => s.id === deal.status) || DEAL_STATUSES[0];
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || { label: deal.dealType };
    const sideObj = DEAL_SIDES.find(s => s.id === deal.side) || { label: deal.side };
    const prog = getDealProgress(deal);

    return `
      <div class="deal-detail-card">
        <div class="dd-header">
          <div>
            <div class="dd-badges">
              <span class="dlc-status" style="color:${st.color};background:${st.bg};">${st.label}</span>
              <span class="badge">${escHtml(typeObj.label)}</span>
              <span class="badge">${escHtml(sideObj.label)}</span>
              ${deal.mls ? `<span class="badge">MLS® ${escHtml(deal.mls)}</span>` : ""}
            </div>
            <h3>${escHtml(deal.address)}${deal.city ? ` <span class="dd-city">· ${escHtml(deal.city)}</span>` : ""}</h3>
            <div class="dd-sub">
              <span>👤 交单经纪：<strong>${escHtml(deal.agentName)}</strong></span>
              ${deal.price ? `<span>💰 成交价：<strong>${escHtml(deal.price)}</strong></span>` : ""}
              ${deal.closingDate ? `<span>📅 交房/起租日：<strong>${escHtml(deal.closingDate)}</strong></span>` : ""}
            </div>
          </div>
          <div class="dd-status-ctrl">
            <label>交单进度</label>
            <select onchange="updateDealStatus('${deal.id}', this.value)">
              ${DEAL_STATUSES.map(s => `<option value="${s.id}" ${deal.status === s.id ? "selected" : ""}>${s.label}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="dd-handoff-bar">
          <button class="btn btn-primary" onclick="openDealDeptMailto('${deal.id}')">📧 发邮件交给 Deal Dept</button>
          <button class="btn btn-navy" onclick="copyDealDeptEmail('${deal.id}')">📋 复制交单汇总正文</button>
          <button class="btn btn-outline" onclick="downloadAllDealFiles('${deal.id}')">⬇️ 打包下载全部附件 (${(deal.files || []).length})</button>
          <button class="btn btn-outline" onclick="printDealCoverSheet('${deal.id}')">🖨️ 交单封面表 PDF</button>
          <button class="btn btn-danger btn-sm" style="margin-left:auto;" onclick="deleteDeal('${deal.id}')">🗑️ 删除</button>
        </div>

        <div class="dd-checklist-box">
          <div class="dd-cl-head">
            <strong>📋 RECO / TRREB 必备文件核查（${prog.doneCount} / ${prog.totalReq}）</strong>
            <span style="font-size:12px;color:${prog.missing.length === 0 ? "#047857" : "#b45309"};font-weight:700;">
              ${prog.missing.length === 0 ? "✅ 必备文件已全部齐备，可立即提交 Deal Dept！" : `⚠️ 还缺 ${prog.missing.length} 项必备文件`}
            </span>
          </div>
          <div class="dd-cl-pills">
            ${DEAL_DOC_CATEGORIES.filter(c => c.required).map(c => {
              const has = (deal.files || []).some(f => f.category === c.id);
              return `<span class="dd-cl-pill ${has ? "ok" : "miss"}">${has ? "✓" : "○"} ${escHtml(c.label)}</span>`;
            }).join("")}
          </div>
        </div>

        <div class="dd-dropzone"
             ondragover="event.preventDefault();this.classList.add('dragover')"
             ondragleave="this.classList.remove('dragover')"
             ondrop="event.preventDefault();this.classList.remove('dragover');addFilesToExistingDeal('${deal.id}', event.dataTransfer.files)"
             onclick="document.getElementById('dealAddFileInput_${deal.id}').click()">
          <input type="file" id="dealAddFileInput_${deal.id}" multiple style="display:none;" onchange="addFilesToExistingDeal('${deal.id}', this.files);this.value='';" />
          <strong>📎 拖入或点击追加 Deal 档案文件（支持多选 PDF / 图片 / Word）</strong>
          <span>系统将根据文件名自动归类到 APS、FINTRAC、Form 320、Deposit 等对应目录</span>
        </div>

        <div class="dd-files-section">
          <h4>📂 已归档文件列表（${(deal.files || []).length} 份）</h4>
          ${!(deal.files || []).length ? `<div class="deals-list-empty">暂无文件，请把经纪发来的附件拖入上方区域。</div>` : `
            <div class="dd-file-list">
              ${deal.files.map(f => `
                <div class="dd-file-row">
                  <div class="dd-file-info">
                    <div class="dd-file-name" title="${escHtml(f.name)}">📄 ${escHtml(f.name)}</div>
                    <div class="dd-file-meta">${formatFileSize(f.size)} · ${new Date(f.uploadedAt).toLocaleString()}</div>
                  </div>
                  <select class="dd-file-cat" onchange="updateDealFileCategory('${deal.id}', '${f.id}', this.value)">
                    ${DEAL_DOC_CATEGORIES.map(c => `<option value="${c.id}" ${f.category === c.id ? "selected" : ""}>${escHtml(c.label)}</option>`).join("")}
                  </select>
                  <div class="dd-file-btns">
                    <button class="btn btn-outline btn-sm" onclick="previewDealFile('${f.id}', '${escHtml(f.name)}')">👁️ 预览</button>
                    <button class="btn btn-outline btn-sm" onclick="downloadDealFile('${deal.id}', '${f.id}')">⬇️</button>
                    <button class="btn btn-danger btn-sm" onclick="removeFileFromDeal('${deal.id}', '${f.id}')">✕</button>
                  </div>
                </div>
              `).join("")}
            </div>
          `}
        </div>

        <div class="dd-notes-section">
          <div class="row-2">
            <div class="fg">
              <label>Deal Department 收件邮箱（可选，点发邮件时自动填入）</label>
              <input class="inp" type="email" value="${escHtml(deal.dealDeptEmail || "")}" placeholder="如 deals@avisionhome.com" oninput="updateDealField('${deal.id}', 'dealDeptEmail', this.value)" />
            </div>
            <div class="fg">
              <label>来源邮件主题 / 经纪 Email 备注</label>
              <input class="inp" type="text" value="${escHtml(deal.emailSubject || "")}" placeholder="如 Re: New Deal - 155 Yorkville Ave" oninput="updateDealField('${deal.id}', 'emailSubject', this.value)" />
            </div>
          </div>
          <div class="fg" style="margin-bottom:0;">
            <label>交单备注 / 缺失材料跟进记录</label>
            <textarea class="inp" rows="2" placeholder="记录待补签文件、定金到账时间或给 Deal Dept 的特别说明…" oninput="updateDealField('${deal.id}', 'notes', this.value)">${escHtml(deal.notes || "")}</textarea>
          </div>
        </div>
      </div>
    `;
  }

  window.renderNewDealModal = function () {
    if (!state.showNewDealModal || !state.dealDraft) return "";
    const d = state.dealDraft;
    const listings = state.listings || [];
    const agents = state.agents || [];

    return `
      <div class="modal-backdrop" onclick="if(event.target===this) closeNewDealModal()">
        <div class="modal-box" style="max-width:740px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <h2 style="font-size:1.15rem;color:#112041;">➕ 新建 Deal / 收单入库</h2>
            <button class="btn btn-outline btn-sm" onclick="closeNewDealModal()">✕ 关闭</button>
          </div>

          ${listings.length ? `
            <div class="fg" style="background:#f0fdfa;border:1px solid #99f6e4;padding:10px 12px;border-radius:12px;">
              <label style="color:#0b3b35;">⚡ 快速关联公司现有房源（选填，选完自动带入地址/MLS/价格）</label>
              <select onchange="if(this.value) autoFillDealFromListing(this.value)">
                <option value="">— 手动输入新地址，或从现有房源快速选择 —</option>
                ${listings.map(l => `<option value="${l.id}">${escHtml(l.address)} (${escHtml(l.mls_number || l.city || "")} · ${escHtml(l.price || "")})</option>`).join("")}
              </select>
            </div>
          ` : ""}

          <div class="row-2">
            <div class="fg">
              <label>物业地址 Property Address *</label>
              <input class="inp" type="text" value="${escHtml(d.address)}" placeholder="例：155 Yorkville Ave #1817" oninput="updateDealDraftField('address', this.value)" />
            </div>
            <div class="fg">
              <label>城市 City</label>
              <input class="inp" type="text" value="${escHtml(d.city)}" placeholder="例：Markham / Toronto" oninput="updateDealDraftField('city', this.value)" />
            </div>
          </div>

          <div class="row-3">
            <div class="fg">
              <label>交单经纪人 Agent</label>
              <input class="inp" list="avisionAgentsDatalist" value="${escHtml(d.agentName)}" placeholder="选择或输入经纪名字" oninput="updateDealDraftField('agentName', this.value)" />
              <datalist id="avisionAgentsDatalist">
                ${agents.map(a => `<option value="${escHtml(a.name)}"></option>`).join("")}
              </datalist>
            </div>
            <div class="fg">
              <label>交易类型 Deal Type</label>
              <select onchange="updateDealDraftField('dealType', this.value)">
                ${DEAL_TYPES.map(t => `<option value="${t.id}" ${d.dealType === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
              </select>
            </div>
            <div class="fg">
              <label>代理方 Side</label>
              <select onchange="updateDealDraftField('side', this.value)">
                ${DEAL_SIDES.map(s => `<option value="${s.id}" ${d.side === s.id ? "selected" : ""}>${s.label}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="row-3">
            <div class="fg">
              <label>MLS® 编号</label>
              <input class="inp" type="text" value="${escHtml(d.mls)}" placeholder="例：N13864798" oninput="updateDealDraftField('mls', this.value)" />
            </div>
            <div class="fg">
              <label>成交价 / 租金 Price</label>
              <input class="inp" type="text" value="${escHtml(d.price)}" placeholder="例：$1,288,000 或 $2,600/mo" oninput="updateDealDraftField('price', this.value)" />
            </div>
            <div class="fg">
              <label>交房 / 起租日期 Closing</label>
              <input class="inp" type="date" value="${escHtml(d.closingDate)}" oninput="updateDealDraftField('closingDate', this.value)" />
            </div>
          </div>

          <div class="fg">
            <label>📎 批量上传经纪发来的 Deal 文件（自动识别归类）</label>
            <div class="dd-dropzone"
                 ondragover="event.preventDefault();this.classList.add('dragover')"
                 ondragleave="this.classList.remove('dragover')"
                 ondrop="event.preventDefault();this.classList.remove('dragover');handleDraftFilesInput(event.dataTransfer.files)"
                 onclick="document.getElementById('newDealFileInput').click()">
              <input type="file" id="newDealFileInput" multiple style="display:none;" onchange="handleDraftFilesInput(this.files);this.value='';" />
              <strong>点击选择或直接把邮件附件全部拖到这里</strong>
              <span>支持多选 PDF、JPG、PNG、DOCX；系统自动匹配 APS / Form 400 / Form 320 / FINTRAC / Deposit 等分类</span>
            </div>
          </div>

          ${_draftPendingFiles.length ? `
            <div class="dd-file-list" style="margin-bottom:14px;max-height:180px;overflow-y:auto;">
              ${_draftPendingFiles.map(pf => `
                <div class="dd-file-row">
                  <div class="dd-file-info">
                    <div class="dd-file-name">📄 ${escHtml(pf.name)}</div>
                    <div class="dd-file-meta">${formatFileSize(pf.size)}</div>
                  </div>
                  <select class="dd-file-cat" onchange="setDraftFileCategory('${pf.tempId}', this.value)">
                    ${DEAL_DOC_CATEGORIES.map(c => `<option value="${c.id}" ${pf.category === c.id ? "selected" : ""}>${escHtml(c.label)}</option>`).join("")}
                  </select>
                  <button class="btn btn-danger btn-sm" onclick="removeDraftFile('${pf.tempId}')">✕</button>
                </div>
              `).join("")}
            </div>
          ` : ""}

          <div class="row-2">
            <div class="fg">
              <label>Deal Dept 收件邮箱（选填）</label>
              <input class="inp" type="email" value="${escHtml(d.dealDeptEmail)}" placeholder="如 deals@avisionhome.com" oninput="updateDealDraftField('dealDeptEmail', this.value)" />
            </div>
            <div class="fg">
              <label>来源邮件标题 / 备注</label>
              <input class="inp" type="text" value="${escHtml(d.notes)}" placeholder="如：买方定金已交，待补 FINTRAC" oninput="updateDealDraftField('notes', this.value)" />
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;">
            <button class="btn btn-outline" onclick="closeNewDealModal()">取消</button>
            <button class="btn btn-primary" style="padding:10px 22px;" onclick="submitNewDeal()">✅ 建立 Deal 档案 (${_draftPendingFiles.length} 份文件)</button>
          </div>
        </div>
      </div>
    `;
  };
})();
