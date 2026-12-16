// =====================================================================
// AVISION HOME REALTY INC. — Deals 交单与档案管理中心 (Deal Desk Hub)
// Upgraded with Official 4-Track Ontario/RECO/OREA Transaction Checklists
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

  // Exact 4-track transaction types from Documents Requirement for Transactions (Rev 04.2024)
  const DEAL_TYPES = [
    {
      id: "listing_step1",
      label: "A-1. Listing 挂牌上市 (Step 1)",
      shortLabel: "Listing Step 1",
      deadlineNote: "⏰ 挂上 MLS 后 24 小时内必须提交 Head Office，否则无法预约看房（3 次催交未果将暂停挂牌，2 周后终止）。"
    },
    {
      id: "listing_step2",
      label: "A-2. Listing 成交/条件成交 (Step 2)",
      shortLabel: "Listing Step 2",
      deadlineNote: "⏰ Sold 或 Sold Conditional 后 24 小时内提交（租约成交请选 C. Lease）。律师确认交房后 3–6 个工作日结算佣金。"
    },
    {
      id: "coop_sale",
      label: "B. Co-op 买方/商业买卖",
      shortLabel: "Co-op Sale",
      deadlineNote: "⏰ Offer 被接受（Accepted）后必须立即提交给公司 Deal Department（适用于 Resale / Commercial Sale）。"
    },
    {
      id: "lease",
      label: "C. Lease 租赁交易",
      shortLabel: "Lease 租赁",
      deadlineNote: "⏰ 租约被接受（Accepted）后立即提交；Residential Tenancy Agreement 由 Listing 方准备；定金超 $10K 须交 OREA 635 & 630/631。"
    },
    {
      id: "precon",
      label: "D. Pre-Construction 楼花新房",
      shortLabel: "Pre-Con 楼花",
      deadlineNote: "⏰ 冷静期（Rescission Period）结束后、合同正式生效即刻提交给公司 Deal Department。"
    }
  ];

  // Legacy type fallback mapping for any previously saved deals
  function normalizeDealType(t) {
    if (DEAL_TYPES.some(x => x.id === t)) return t;
    if (t === "sale") return "coop_sale";
    if (t === "assignment") return "listing_step2";
    return "coop_sale";
  }

  const DEAL_SIDES = [
    { id: "seller", label: "卖方 / 房东方 (Listing)" },
    { id: "buyer", label: "买方 / 租客方 (Co-op)" },
    { id: "dual", label: "双边代理 (Multiple Rep)" },
    { id: "srp", label: "含自理方 (SRP)" }
  ];

  // Master catalog of all OREA / RECO / Office documents
  const DOC_CATALOG = {
    reco_guide: {
      id: "reco_guide",
      label: "RECO Information Guide (住宅/商业)",
      keywords: ["reco", "info guide", "information guide", "wwr", "working with", "810"]
    },
    showing_inst: {
      id: "showing_inst",
      label: "Showing Instructions (BrokerBay Form)",
      keywords: ["showing", "brokerbay", "broker bay", "看房指示"]
    },
    listing_agmt: {
      id: "listing_agmt",
      label: "Listing Agreement (200/210/271/272/520/525/530/593-595)",
      keywords: ["listing agreement", "form 200", "200", "form 210", "210", "form 271", "271", "form 272", "272", "520", "525", "530", "593", "594", "595", "挂牌协议"]
    },
    mls_data_form: {
      id: "mls_data_form",
      label: "MLS Data Form (290/291/292/296/590/592)",
      keywords: ["data form", "mls data", "290", "291", "292", "296", "590", "592"]
    },
    fintrac_id: {
      id: "fintrac_id",
      label: "FINTRAC 身份核验 (OREA 630 个人 / 631 公司+注册证)",
      keywords: ["fintrac", "630", "631", "individual identification", "corporation identification", "certificate of corp", "business reg"]
    },
    client_id: {
      id: "client_id",
      label: "客户证件复印件 Photo Copy of Client's ID",
      keywords: ["passport", "driver", "licence", "license", "photo id", "client id", "id_", "_id", "护照", "驾照", "身份证"]
    },
    fintrac_funds: {
      id: "fintrac_funds",
      label: "FINTRAC 资金来源表 (Receipt of Funds · OREA 635)",
      keywords: ["635", "receipt of funds", "funds record", "资金表"]
    },
    sale_report: {
      id: "sale_report",
      label: "Sale / Sales Report (Office Form 交单表)",
      keywords: ["sale report", "sales report", "trade record", "deal sheet", "trs", "office form", "交单表"]
    },
    mls_copy: {
      id: "mls_copy",
      label: "Copy of MLS Listing (独家挂牌除外)",
      keywords: ["mls listing", "mls sheet", "mls_", "_mls", "mls"]
    },
    form_801: {
      id: "form_801",
      label: "Offer Summary (Form 801 · 留存全部收到的 Offer)",
      keywords: ["801", "offer summary"]
    },
    aps_resale: {
      id: "aps_resale",
      label: "Agreement of Purchase & Sale (100/101/111/145/150/500/502)",
      keywords: ["aps", "agreement of purchase", "form 100", "100", "101", "111", "145", "150", "500", "502", "assignment", "purchase", "offer", "买卖合同"]
    },
    coop_320: {
      id: "coop_320",
      label: "Confirmation of Co-operation (Form 320)",
      keywords: ["320", "confirmation of co", "co-op", "coop", "cooperation"]
    },
    coop_324: {
      id: "coop_324",
      label: "Confirmation of Co-operation 租赁 (Form 324)",
      keywords: ["324", "tenant/landlord"]
    },
    bra: {
      id: "bra",
      label: "Buyer Representation Agreement (300/371/540/596)",
      keywords: ["bra", "buyer rep", "buyer representation", "300", "371", "540", "596"]
    },
    tra: {
      id: "tra",
      label: "Tenant Representation Agreement (346/372/546/597)",
      keywords: ["tra", "tenant rep", "tenant representation", "346", "372", "546", "597"]
    },
    lease_agmt: {
      id: "lease_agmt",
      label: "Agreement to Lease (400 住宅 / 501 商业 / 515 转租)",
      keywords: ["agreement to lease", "form 400", "400", "501", "515", "sub-lease", "sublease", "租约"]
    },
    ontario_lease: {
      id: "ontario_lease",
      label: "Residential Tenancy Agreement (安省标准租约 · Listing方准备)",
      keywords: ["tenancy", "standard lease", "rta", "residential tenancy", "安省租约"]
    },
    deposit_receipt: {
      id: "deposit_receipt",
      label: "Deposit Cheque Copy / Official Deposit Receipt 定金凭证",
      keywords: ["deposit", "cheque", "check", "bank draft", "draft", "wire", "receipt", "定金", "支票"]
    },
    precon_aps: {
      id: "precon_aps",
      label: "Builder Agreement of Purchase & Sale (楼花买卖合同)",
      keywords: ["builder aps", "precon", "pre-con", "aps", "purchase", "agreement", "楼花合同"]
    },
    precon_mortgage_chq: {
      id: "precon_mortgage_chq",
      label: "Mortgage Pre-Approval & Post-Dated Cheques Copy",
      keywords: ["mortgage", "pre-approval", "preapproval", "post-dated", "posted check", "posted cheque", "贷款预批"]
    },
    builder_coop: {
      id: "builder_coop",
      label: "Builder Co-op Form / Referral Form 641 / Worksheet",
      keywords: ["builder coop", "builder co-op", "641", "referral", "worksheet"]
    },
    builder_consent: {
      id: "builder_consent",
      label: "Builder Consent (仅楼花转让 Assignment 必备)",
      keywords: ["builder consent", "consent", "开发商同意"]
    },
    waiver_nof_amend: {
      id: "waiver_nof_amend",
      label: "Waiver / Notice of Fulfillment (NOF) / Amendment",
      keywords: ["waiver", "wavier", "123", "nof", "fulfillment", "124", "amend", "120", "解除条件", "修改协议"]
    },
    multi_rep: {
      id: "multi_rep",
      label: "Multiple Representation Consent (325/326/327/328)",
      keywords: ["multiple rep", "325", "326", "327", "328", "双边确认"]
    },
    srp_docs: {
      id: "srp_docs",
      label: "SRP 自理方文件 (RECO Guide for SRP & Disclosure)",
      keywords: ["srp", "self-represented", "self represented"]
    },
    disclosure_160_161: {
      id: "disclosure_160_161",
      label: "Registrant's Disclosure of Interest (Form 160 / 161)",
      keywords: ["160", "161", "disclosure of interest", "registrant"]
    },
    poa: {
      id: "poa",
      label: "Power of Attorney (Legal Letter / POA Articles)",
      keywords: ["poa", "power of attorney", "授权书"]
    },
    rental_app: {
      id: "rental_app",
      label: "Rental Application / Credit & Employment (选填)",
      keywords: ["rental app", "application", "equifax", "credit", "employment", "paystub", "租客申请"]
    },
    other: {
      id: "other",
      label: "其他补充文件 (Other)",
      keywords: []
    }
  };

  // Required & Optional checklists per transaction track (1:1 from PDF)
  const CHECKLIST_BY_TYPE = {
    listing_step1: {
      required: ["reco_guide", "showing_inst", "listing_agmt", "mls_data_form", "fintrac_id", "client_id"],
      optional: ["multi_rep", "srp_docs", "disclosure_160_161", "poa", "other"]
    },
    listing_step2: {
      required: ["sale_report", "mls_copy", "form_801", "aps_resale", "coop_320", "deposit_receipt"],
      optional: ["builder_consent", "waiver_nof_amend", "multi_rep", "disclosure_160_161", "other"]
    },
    coop_sale: {
      required: ["reco_guide", "bra", "sale_report", "mls_copy", "form_801", "coop_320", "aps_resale", "fintrac_id", "client_id", "fintrac_funds", "deposit_receipt"],
      optional: ["waiver_nof_amend", "multi_rep", "disclosure_160_161", "poa", "other"]
    },
    lease: {
      required: ["reco_guide", "sale_report", "lease_agmt", "tra", "ontario_lease", "coop_324", "deposit_receipt"],
      optional: ["multi_rep", "fintrac_id", "fintrac_funds", "disclosure_160_161", "rental_app", "other"]
    },
    precon: {
      required: ["precon_aps", "reco_guide", "fintrac_id", "client_id", "bra", "precon_mortgage_chq"],
      optional: ["builder_coop", "poa", "other"]
    }
  };

  function getChecklistForType(dealType) {
    const norm = normalizeDealType(dealType);
    const spec = CHECKLIST_BY_TYPE[norm] || CHECKLIST_BY_TYPE.coop_sale;
    const reqList = spec.required.map(id => ({ ...DOC_CATALOG[id], required: true }));
    const optList = spec.optional.map(id => ({ ...DOC_CATALOG[id], required: false }));
    return { required: reqList, optional: optList, all: [...reqList, ...optList] };
  }

  let _draftPendingFiles = [];
  let _idbPromise = null;

  function openDealsDB() {
    if (_idbPromise) return _idbPromise;
    _idbPromise = new Promise((resolve) => {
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

  function autoClassifyDealFile(filename, dealType) {
    const lower = (filename || "").toLowerCase();
    const list = getChecklistForType(dealType).all;
    // Check track-specific categories first
    for (const cat of list) {
      if (cat.id === "other") continue;
      if ((cat.keywords || []).some(kw => lower.includes(kw))) {
        return cat.id;
      }
    }
    // Fallback across all known categories
    for (const cat of Object.values(DOC_CATALOG)) {
      if (cat.id === "other") continue;
      if ((cat.keywords || []).some(kw => lower.includes(kw))) {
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
      state.deals.forEach(d => {
        d.dealType = normalizeDealType(d.dealType);
      });
    } catch (e) {
      state.deals = [];
    }
    if (state.deals.length > 0 && !state.dealSelectedId) {
      state.dealSelectedId = state.deals[0].id;
    }
  };

  function getDealProgress(deal) {
    const cl = getChecklistForType(deal.dealType);
    const presentSet = new Set((deal.files || []).map(f => f.category));
    const done = cl.required.filter(c => presentSet.has(c.id));
    const missing = cl.required.filter(c => !presentSet.has(c.id));
    return {
      doneCount: done.length,
      totalReq: cl.required.length,
      pct: cl.required.length ? Math.round((done.length / cl.required.length) * 100) : 100,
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
      dealType: "coop_sale",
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
    if (field === "dealType") {
      // Re-classify any staged files for the new transaction track and refresh checklist preview
      _draftPendingFiles.forEach(pf => {
        pf.category = autoClassifyDealFile(pf.name, val);
      });
      if (val === "listing_step1" || val === "listing_step2") state.dealDraft.side = "seller";
      else if (val === "coop_sale" || val === "precon") state.dealDraft.side = "buyer";
      renderApp();
    }
  };

  window.autoFillDealFromListing = function (listingId) {
    if (!state.dealDraft) return;
    const l = (state.listings || []).find(x => String(x.id) === String(listingId));
    if (!l) return;
    state.dealDraft.address = l.address || state.dealDraft.address;
    state.dealDraft.city = l.city || "";
    state.dealDraft.mls = l.mls_number || "";
    state.dealDraft.price = l.price || "";
    if (l.deal_type === "lease") {
      state.dealDraft.dealType = "lease";
    } else if ((l.status || "").toUpperCase().includes("SOLD")) {
      state.dealDraft.dealType = "listing_step2";
      state.dealDraft.side = "seller";
    } else {
      state.dealDraft.dealType = "listing_step1";
      state.dealDraft.side = "seller";
    }
    toast(`已自动带入房源资料：${l.address}`);
    renderApp();
  };

  window.handleDraftFilesInput = function (fileList) {
    if (!fileList || !fileList.length) return;
    const dtype = state.dealDraft ? state.dealDraft.dealType : "coop_sale";
    Array.from(fileList).forEach(file => {
      _draftPendingFiles.push({
        tempId: "tmp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        file,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        category: autoClassifyDealFile(file.name, dtype)
      });
    });
    toast(`已按当前交单类型自动识别并归类 ${fileList.length} 份文件`);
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

    const dtype = normalizeDealType(d.dealType);
    const cl = getChecklistForType(dtype);
    const presentReq = new Set(savedFiles.map(f => f.category));
    const allReqDone = cl.required.every(c => presentReq.has(c.id));

    const newDeal = {
      id: dealId,
      address: d.address.trim(),
      city: (d.city || "").trim(),
      mls: (d.mls || "").trim().toUpperCase(),
      dealType: dtype,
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

  window.addFilesToExistingDeal = async function (dealId, fileList, forcedCatId) {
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
        category: forcedCatId || autoClassifyDealFile(file.name, deal.dealType),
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
    toast(forcedCatId
      ? `✅ 已归档 ${fileList.length} 份文件并打勾：${(DOC_CATALOG[forcedCatId] || {}).label || forcedCatId}`
      : `📂 已自动识别并入档 ${fileList.length} 份文件（对应清单已自动打勾）`);
    renderApp();
  };

  window.triggerDealSlotUpload = function (dealId, catId) {
    const inp = document.getElementById("dealSlotUploadInput_" + dealId);
    if (!inp) return;
    inp.dataset.catId = catId;
    inp.click();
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

  window.updateDealTypeOnExisting = function (dealId, newType) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    deal.dealType = normalizeDealType(newType);
    saveDealsToStore();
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

  window.previewDealFile = async function (fileId) {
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
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || DEAL_TYPES[0];
    const sideObj = DEAL_SIDES.find(s => s.id === deal.side) || { label: deal.side };
    const prog = getDealProgress(deal);
    const fileLines = (deal.files || []).map((f, i) => {
      const cat = DOC_CATALOG[f.category];
      return `${i + 1}. [${cat ? cat.label : f.category}] ${f.name} (${formatFileSize(f.size)})`;
    });
    const missingLines = prog.missing.map(c => `- ${c.label}`);

    return [
      `Hi Deal Department,`,
      ``,
      `Please find below the transaction package for processing:`,
      ``,
      `• Transaction Track: ${typeObj.label}`,
      `• Property Address: ${deal.address}${deal.city ? ", " + deal.city : ""}`,
      `• MLS® #: ${deal.mls || "N/A"}`,
      `• Representation Side: ${sideObj.label}`,
      `• Submitting Agent: ${deal.agentName}`,
      `• Price / Rent: ${deal.price || "TBD"}`,
      `• Closing / Commencement Date: ${deal.closingDate || "TBD"}`,
      deal.emailSubject ? `• Source Email Ref: ${deal.emailSubject}` : null,
      deal.notes ? `• Notes: ${deal.notes}` : null,
      ``,
      `Attached Documents (${(deal.files || []).length} files | Required Checklist ${prog.doneCount}/${prog.totalReq}):`,
      ...(fileLines.length ? fileLines : ["(No files attached yet)"]),
      ...(missingLines.length ? [``, `Pending / Missing Required Documents:`, ...missingLines] : [``, `✅ All required compliance documents for ${typeObj.shortLabel} are attached.`]),
      ``,
      `Best regards,`,
      `Avision Home Realty Inc., Brokerage`,
      `Deal Dept Desk: 905-513-0808 (Mon–Fri 10am–6pm)`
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
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || DEAL_TYPES[0];
    const to = encodeURIComponent(deal.dealDeptEmail || "");
    const subject = encodeURIComponent(`[${typeObj.shortLabel}] ${deal.address} - ${deal.agentName}`);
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
    const cl = getChecklistForType(deal.dealType);
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || DEAL_TYPES[0];
    const sideObj = DEAL_SIDES.find(s => s.id === deal.side) || { label: deal.side };
    const win = window.open("", "_blank");
    if (!win) return toast("浏览器拦截了弹窗，请允许弹窗后重试");
    win.document.write(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Deal Cover Sheet - ${escHtml(deal.address)}</title>
<style>
  body{font-family:-apple-system,'PingFang SC',sans-serif;color:#0f172a;padding:34px;max-width:840px;margin:0 auto;}
  h1{margin:0;font-size:21px;color:#112041;}
  .sub{color:#64748b;font-size:12.5px;margin-top:4px;}
  .note{background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:10px 12px;font-size:12.5px;color:#92400e;margin-top:14px;}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;font-size:13px;}
  table{width:100%;border-collapse:collapse;margin-top:12px;font-size:12.5px;}
  th,td{border:1px solid #cbd5e1;padding:8px 10px;text-align:left;vertical-align:top;}
  th{background:#112041;color:#fff;}
  .ok{color:#047857;font-weight:700;} .miss{color:#b91c1c;font-weight:700;} .opt{color:#64748b;}
</style></head><body>
  <h1>AVISION HOME REALTY INC. — TRANSACTION DOCUMENT CHECKLIST</h1>
  <div class="sub">1A-7100 Warden Ave, Markham, ON · Deal Dept: 905-513-0808 (Mon–Fri, 10am–6pm)</div>
  <div class="note">${escHtml(typeObj.deadlineNote)}</div>
  <div class="grid">
    <div><strong>Transaction Track:</strong> ${escHtml(typeObj.label)}</div>
    <div><strong>Representation Side:</strong> ${escHtml(sideObj.label)}</div>
    <div><strong>Property Address:</strong> ${escHtml(deal.address)} ${escHtml(deal.city)}</div>
    <div><strong>MLS® #:</strong> ${escHtml(deal.mls || "N/A")}</div>
    <div><strong>Submitting Agent:</strong> ${escHtml(deal.agentName)}</div>
    <div><strong>Price / Rent:</strong> ${escHtml(deal.price || "TBD")}</div>
    <div><strong>Closing / Start Date:</strong> ${escHtml(deal.closingDate || "TBD")}</div>
    <div><strong>Required Checklist:</strong> ${prog.doneCount} / ${prog.totalReq} Complete</div>
  </div>
  <h3>Required & Conditional Documents</h3>
  <table>
    <thead><tr><th>Document Requirement</th><th>Status</th><th>Attached File(s)</th></tr></thead>
    <tbody>
      ${cl.all.map(c => {
        const matched = (deal.files || []).filter(f => f.category === c.id);
        return `<tr>
          <td>${escHtml(c.label)}${c.required ? " <strong>*</strong>" : " (If Applicable)"}</td>
          <td class="${matched.length ? "ok" : (c.required ? "miss" : "opt")}">${matched.length ? "✓ Attached" : (c.required ? "Missing" : "Optional")}</td>
          <td>${matched.length ? matched.map(f => escHtml(f.name)).join("<br>") : "—"}</td>
        </tr>`;
      }).join("")}
    </tbody>
  </table>
  ${deal.notes ? `<p style="margin-top:16px;font-size:13px;"><strong>Notes:</strong> ${escHtml(deal.notes)}</p>` : ""}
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
            <div class="deals-eyebrow">AVISION HOME · BROKERAGE DEAL DESK (REV. 2024 STANDARD)</div>
            <h2>📁 Deals 交单与档案管理中心</h2>
            <p>已内置完整 <strong>A. Listing (Step 1 & 2) · B. Co-op 买卖 · C. Lease 租赁 · D. Pre-Con 楼花</strong> 四大交单文件规范。输入物业地址并拖入邮件附件，系统自动按 OREA 表格编号归类查漏，一键打包交给 Deal Department（905-513-0808 · Mon–Fri 10am–6pm）。</p>
          </div>
          <div class="deals-hero-actions">
            <button class="btn btn-gold" style="padding:11px 20px;font-size:0.9rem;" onclick="openNewDealModal()">➕ 新建 Deal / 收单入库</button>
          </div>
        </div>

        <div class="stats-row" style="margin-bottom:0;">
          <div class="stat-card"><div class="lbl">全部 Deals</div><div class="val">${deals.length}</div><div class="sub">所有已建立的交易档案</div></div>
          <div class="stat-card"><div class="lbl">📥 新收到 / 🔍 核对中</div><div class="val">${countByStatus("new") + countByStatus("reviewing")}</div><div class="sub">等待补齐文件或复核</div></div>
          <div class="stat-card"><div class="lbl">✅ 待交 Deal Dept</div><div class="val" style="color:#0b3b35;">${countByStatus("ready")}</div><div class="sub">必备文件齐备可提交</div></div>
          <div class="stat-card"><div class="lbl">📤 已交 Deal Dept / 结案</div><div class="val" style="color:#6d28d9;">${countByStatus("submitted") + countByStatus("closed")}</div><div class="sub">已移交公司行政/财务</div></div>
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
            <p>当公司经纪发 Email 交单过来时，点下方按钮选择交易类型（Listing Step 1/2、Co-op、Lease 或 Pre-Con），输入物业地址并把 PDF 附件直接拖进来，系统会按官方交单清单自动分类查漏。</p>
            <button class="btn btn-primary" style="margin-top:14px;padding:10px 22px;" onclick="openNewDealModal()">➕ 立即建立第一个 Deal</button>
          </div>
        ` : `
          <div class="deals-workspace">
            <div class="deals-list-col">
              ${filtered.length === 0 ? `<div class="deals-list-empty">当前筛选条件下没有匹配的 Deal。</div>` : filtered.map(d => {
                const st = DEAL_STATUSES.find(s => s.id === d.status) || DEAL_STATUSES[0];
                const dt = DEAL_TYPES.find(t => t.id === d.dealType) || DEAL_TYPES[0];
                const prog = getDealProgress(d);
                const isSel = selected && selected.id === d.id;
                return `
                  <article class="deal-list-card ${isSel ? "active" : ""}" onclick="selectDeal('${d.id}')">
                    <div class="dlc-top">
                      <span class="dlc-status" style="color:${st.color};background:${st.bg};">${st.label}</span>
                      <span class="badge">${escHtml(dt.shortLabel)}</span>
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
    const typeObj = DEAL_TYPES.find(t => t.id === deal.dealType) || DEAL_TYPES[0];
    const sideObj = DEAL_SIDES.find(s => s.id === deal.side) || { label: deal.side };
    const cl = getChecklistForType(deal.dealType);
    const prog = getDealProgress(deal);

    return `
      <div class="deal-detail-card">
        <div class="dd-header">
          <div>
            <div class="dd-badges">
              <span class="dlc-status" style="color:${st.color};background:${st.bg};">${st.label}</span>
              <span class="badge" style="background:#dbeafe;color:#1e40af;">${escHtml(typeObj.label)}</span>
              <span class="badge">${escHtml(sideObj.label)}</span>
              ${deal.mls ? `<span class="badge">MLS® ${escHtml(deal.mls)}</span>` : ""}
            </div>
            <h3>${escHtml(deal.address)}${deal.city ? ` <span class="dd-city">· ${escHtml(deal.city)}</span>` : ""}</h3>
            <div class="dd-sub">
              <span>👤 交单经纪：<strong>${escHtml(deal.agentName)}</strong></span>
              ${deal.price ? `<span>💰 价格：<strong>${escHtml(deal.price)}</strong></span>` : ""}
              ${deal.closingDate ? `<span>📅 交房/起租日：<strong>${escHtml(deal.closingDate)}</strong></span>` : ""}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <div class="dd-status-ctrl">
              <label>交易规范类别</label>
              <select onchange="updateDealTypeOnExisting('${deal.id}', this.value)">
                ${DEAL_TYPES.map(t => `<option value="${t.id}" ${deal.dealType === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
              </select>
            </div>
            <div class="dd-status-ctrl">
              <label>交单进度</label>
              <select onchange="updateDealStatus('${deal.id}', this.value)">
                ${DEAL_STATUSES.map(s => `<option value="${s.id}" ${deal.status === s.id ? "selected" : ""}>${s.label}</option>`).join("")}
              </select>
            </div>
          </div>
        </div>

        <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:10px 14px;font-size:12.5px;color:#92400e;line-height:1.55;">
          ${escHtml(typeObj.deadlineNote)}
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
            <strong>📋 ${escHtml(typeObj.shortLabel)} 必备文件核查（${prog.doneCount} / ${prog.totalReq}）</strong>
            <span style="font-size:12px;color:${prog.missing.length === 0 ? "#047857" : "#b45309"};font-weight:700;">
              ${prog.missing.length === 0 ? "✅ 本阶段必备文件已全部齐备，可提交 Deal Dept！" : `⚠️ 还缺 ${prog.missing.length} 项必备文件`}
            </span>
          </div>
          <input type="file" id="dealSlotUploadInput_${deal.id}" multiple style="display:none;" onchange="addFilesToExistingDeal('${deal.id}', this.files, this.dataset.catId);this.value='';" />
          <div class="dd-cl-pills">
            ${cl.required.map(c => {
              const matched = (deal.files || []).filter(f => f.category === c.id);
              const has = matched.length > 0;
              return `<span class="dd-cl-pill ${has ? "ok" : "miss"}" style="cursor:pointer;" title="${has ? '已入档 ' + matched.length + ' 份（点击可继续追加）' : '点击直接上传此项文件并自动打勾'}" onclick="triggerDealSlotUpload('${deal.id}', '${c.id}')">${has ? "✅" : "⬜"} ${escHtml(c.label)}${matched.length > 1 ? ` (${matched.length})` : ""}</span>`;
            }).join("")}
          </div>
          ${cl.optional.length ? `
            <div style="margin-top:10px;padding-top:8px;border-top:1px dashed #cbd5e1;font-size:11.5px;color:#64748b;">
              <strong>如适用需附带（Conditional，点击亦可直接上传）：</strong>
              ${cl.optional.map(c => {
                const matched = (deal.files || []).filter(f => f.category === c.id);
                const has = matched.length > 0;
                return `<span style="display:inline-block;cursor:pointer;margin:3px 6px 0 0;padding:2px 8px;border-radius:99px;background:${has ? "#dcfce7" : "#f1f5f9"};color:${has ? "#166534" : "#475569"};font-weight:${has ? "700" : "500"};" title="点击直接上传到此分类" onclick="triggerDealSlotUpload('${deal.id}', '${c.id}')">${has ? "✅ " : "⬜ "}${escHtml(c.label)}${matched.length > 1 ? ` (${matched.length})` : ""}</span>`;
              }).join("")}
            </div>
          ` : ""}
        </div>

        <div class="dd-dropzone"
             ondragover="event.preventDefault();this.classList.add('dragover')"
             ondragleave="this.classList.remove('dragover')"
             ondrop="event.preventDefault();this.classList.remove('dragover');addFilesToExistingDeal('${deal.id}', event.dataTransfer.files)"
             onclick="document.getElementById('dealAddFileInput_${deal.id}').click()">
          <input type="file" id="dealAddFileInput_${deal.id}" multiple style="display:none;" onchange="addFilesToExistingDeal('${deal.id}', this.files);this.value='';" />
          <strong>📎 拖入或点击追加 Deal 档案文件（支持多选 PDF / 图片 / Word）</strong>
          <span>自动识别 OREA 表格号（如 100/200/290/300/320/324/400/630/631/635/801、BrokerBay、FINTRAC、Deposit 等）并归类</span>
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
                    ${cl.all.map(c => `<option value="${c.id}" ${f.category === c.id ? "selected" : ""}>${c.required ? "★ " : ""}${escHtml(c.label)}</option>`).join("")}
                    ${!cl.all.some(c => c.id === f.category) && DOC_CATALOG[f.category] ? `<option value="${f.category}" selected>${escHtml(DOC_CATALOG[f.category].label)}</option>` : ""}
                  </select>
                  <div class="dd-file-btns">
                    <button class="btn btn-outline btn-sm" onclick="previewDealFile('${f.id}')">👁️ 预览</button>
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
              <label>Deal Department 收件邮箱（选填，点发邮件时自动填入）</label>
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
    const cl = getChecklistForType(d.dealType);
    const typeObj = DEAL_TYPES.find(t => t.id === d.dealType) || DEAL_TYPES[0];

    return `
      <div class="modal-backdrop" onclick="if(event.target===this) closeNewDealModal()">
        <div class="modal-box" style="max-width:780px;">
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
              <label>交易类型与阶段 Track *</label>
              <select onchange="updateDealDraftField('dealType', this.value)">
                ${DEAL_TYPES.map(t => `<option value="${t.id}" ${d.dealType === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:9px;padding:8px 11px;font-size:12px;color:#92400e;margin-bottom:11px;">
            ${escHtml(typeObj.deadlineNote)}<br>
            <strong>本类型必备文件（${cl.required.length} 项）：</strong>${cl.required.map(c => c.label.split(" (")[0]).join(" · ")}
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
              <label>代理方 Side</label>
              <select onchange="updateDealDraftField('side', this.value)">
                ${DEAL_SIDES.map(s => `<option value="${s.id}" ${d.side === s.id ? "selected" : ""}>${s.label}</option>`).join("")}
              </select>
            </div>
            <div class="fg">
              <label>城市 City</label>
              <input class="inp" type="text" value="${escHtml(d.city)}" placeholder="例：Markham / Toronto" oninput="updateDealDraftField('city', this.value)" />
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
            <label>📎 批量上传经纪发来的 Deal 文件（自动按 OREA 表格号识别归类）</label>
            <div class="dd-dropzone"
                 ondragover="event.preventDefault();this.classList.add('dragover')"
                 ondragleave="this.classList.remove('dragover')"
                 ondrop="event.preventDefault();this.classList.remove('dragover');handleDraftFilesInput(event.dataTransfer.files)"
                 onclick="document.getElementById('newDealFileInput').click()">
              <input type="file" id="newDealFileInput" multiple style="display:none;" onchange="handleDraftFilesInput(this.files);this.value='';" />
              <strong>点击选择或直接把邮件附件全部拖到这里</strong>
              <span>支持多选 PDF、JPG、PNG、DOCX；自动识别 100/200/271/290/300/320/324/400/630/631/635/801 等表格</span>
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
                    ${cl.all.map(c => `<option value="${c.id}" ${pf.category === c.id ? "selected" : ""}>${c.required ? "★ " : ""}${escHtml(c.label)}</option>`).join("")}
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
              <input class="inp" type="text" value="${escHtml(d.notes)}" placeholder="如：买方定金已交，待补 FINTRAC 635" oninput="updateDealDraftField('notes', this.value)" />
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
