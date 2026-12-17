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
      keywords: ["listing agreement", "landlord designated", "authority to offer for lease", "landlord representation", "form 200", "200", "form 210", "210", "form 271", "271", "form 272", "272", "520", "525", "530", "593", "594", "595", "挂牌协议"]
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

  function getChecklistForType(dealType, side) {
    const norm = normalizeDealType(dealType);
    const baseSpec = CHECKLIST_BY_TYPE[norm] || CHECKLIST_BY_TYPE.coop_sale;
    let reqIds = [...baseSpec.required];
    let optIds = [...baseSpec.optional];

    const ensureReq = (id, afterId) => {
      if (!reqIds.includes(id)) {
        const idx = afterId ? reqIds.indexOf(afterId) : -1;
        if (idx >= 0) reqIds.splice(idx + 1, 0, id);
        else reqIds.push(id);
      }
      optIds = optIds.filter(x => x !== id);
    };
    const removeReq = (id) => {
      reqIds = reqIds.filter(x => x !== id);
    };

    // Side-aware dynamic checklists across all tracks
    if (norm === "lease") {
      if (side === "seller") {
        // Listing Lease (Landlord): needs Listing Agreement for Lease, NOT TRA
        reqIds = reqIds.map(id => (id === "tra" ? "listing_agmt" : id));
      } else if (side === "dual") {
        // Multiple Representation Lease: needs BOTH Landlord Listing Agmt + TRA + Multiple Rep Consent
        ensureReq("listing_agmt", "lease_agmt");
        ensureReq("tra", "listing_agmt");
        ensureReq("multi_rep");
      } else if (side === "srp") {
        // Lease with Self-Represented Party
        reqIds = reqIds.map(id => (id === "tra" ? "listing_agmt" : id));
        ensureReq("srp_docs");
      }
    } else if (norm === "coop_sale") {
      if (side === "seller") {
        // Switched to Listing / Seller side on resale
        reqIds = reqIds.map(id => (id === "bra" ? "listing_agmt" : id));
        removeReq("fintrac_funds");
      } else if (side === "dual") {
        ensureReq("listing_agmt", "reco_guide");
        ensureReq("bra", "listing_agmt");
        ensureReq("multi_rep");
      } else if (side === "srp") {
        ensureReq("srp_docs");
      }
    } else if (norm === "listing_step2") {
      if (side === "buyer") {
        ensureReq("reco_guide");
        ensureReq("bra", "reco_guide");
        ensureReq("fintrac_id");
        ensureReq("client_id");
        ensureReq("fintrac_funds");
      } else if (side === "dual") {
        ensureReq("bra", "aps_resale");
        ensureReq("fintrac_id");
        ensureReq("fintrac_funds");
        ensureReq("multi_rep");
      } else if (side === "srp") {
        ensureReq("srp_docs");
      }
    } else if (norm === "listing_step1") {
      if (side === "dual") ensureReq("multi_rep");
      if (side === "srp") ensureReq("srp_docs");
    } else if (norm === "precon") {
      if (side === "seller") {
        // Pre-con Assignment Seller side
        reqIds = reqIds.map(id => (id === "bra" ? "listing_agmt" : id));
        removeReq("precon_mortgage_chq");
        ensureReq("builder_consent");
      } else if (side === "dual") {
        ensureReq("multi_rep");
      } else if (side === "srp") {
        ensureReq("srp_docs");
      }
    }

    // Deduplicate while preserving order
    reqIds = [...new Set(reqIds)];
    optIds = [...new Set(optIds.filter(id => !reqIds.includes(id)))];

    const formatDoc = (id, required) => {
      const item = { ...DOC_CATALOG[id], required };
      if (norm === "lease" && id === "listing_agmt") {
        item.label = "Listing Agreement - Landlord Designated Rep / Authority to Offer for Lease (210/272/530/594)";
      }
      return item;
    };

    const reqList = reqIds.map(id => formatDoc(id, true));
    const optList = optIds.map(id => formatDoc(id, false));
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

  function autoClassifyDealFile(filename, dealType, side) {
    const lower = (filename || "").toLowerCase();
    const list = getChecklistForType(dealType, side).all;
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

  // =====================================================================
  // Smart Multi-Form PDF Auto-Detection & Page Splitter (pdf.js + pdf-lib)
  // =====================================================================
  let _pdfEnginesPromise = null;

  function loadExternalScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Failed to load " + src));
      document.head.appendChild(s);
    });
  }

  async function ensurePdfEngines() {
    if (window.pdfjsLib && window.PDFLib) return true;
    if (!_pdfEnginesPromise) {
      _pdfEnginesPromise = (async () => {
        try {
          await Promise.all([
            loadExternalScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"),
            loadExternalScript("https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js")
          ]);
          if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          }
          return Boolean(window.pdfjsLib && window.PDFLib);
        } catch (e) {
          _pdfEnginesPromise = null;
          return false;
        }
      })();
    }
    return _pdfEnginesPromise;
  }

  // Exact OREA form number -> DOC_CATALOG category mapping
  const OREA_FORM_TO_CAT = {
    "100": "aps_resale", "101": "aps_resale", "111": "aps_resale",
    "145": "aps_resale", "150": "aps_resale", "500": "aps_resale", "502": "aps_resale",
    "120": "waiver_nof_amend", "123": "waiver_nof_amend", "124": "waiver_nof_amend",
    "160": "disclosure_160_161", "161": "disclosure_160_161",
    "200": "listing_agmt", "210": "listing_agmt", "271": "listing_agmt", "272": "listing_agmt",
    "520": "listing_agmt", "525": "listing_agmt", "530": "listing_agmt",
    "593": "listing_agmt", "594": "listing_agmt", "595": "listing_agmt",
    "290": "mls_data_form", "291": "mls_data_form", "292": "mls_data_form",
    "296": "mls_data_form", "590": "mls_data_form", "592": "mls_data_form",
    "300": "bra", "371": "bra", "540": "bra", "596": "bra",
    "320": "coop_320",
    "324": "coop_324",
    "325": "multi_rep", "326": "multi_rep", "327": "multi_rep", "328": "multi_rep",
    "346": "tra", "372": "tra", "546": "tra", "597": "tra",
    "400": "lease_agmt", "501": "lease_agmt", "515": "lease_agmt",
    "630": "fintrac_id", "631": "fintrac_id",
    "635": "fintrac_funds",
    "641": "builder_coop",
    "801": "form_801",
    "810": "reco_guide"
  };

  const CAT_SHORT_TAG = {
    reco_guide: "RECO_Guide",
    showing_inst: "Showing_Instructions",
    listing_agmt: "Listing_Agreement",
    mls_data_form: "MLS_Data_Form",
    fintrac_id: "FINTRAC_ID",
    client_id: "Client_ID",
    fintrac_funds: "FINTRAC_635_Funds",
    sale_report: "Sale_Report",
    mls_copy: "MLS_Listing",
    form_801: "Form801_OfferSummary",
    aps_resale: "APS",
    coop_320: "Form320_Coop",
    coop_324: "Form324_CoopLease",
    bra: "BRA",
    tra: "TRA",
    lease_agmt: "Agreement_to_Lease",
    ontario_lease: "Ontario_Standard_Lease",
    deposit_receipt: "Deposit_Receipt",
    precon_aps: "Builder_APS",
    precon_mortgage_chq: "Mortgage_PreApproval",
    builder_coop: "Builder_Coop",
    builder_consent: "Builder_Consent",
    waiver_nof_amend: "Waiver_NOF_Amendment",
    multi_rep: "Multiple_Rep",
    srp_docs: "SRP_Disclosure",
    disclosure_160_161: "Disclosure_160_161",
    poa: "Power_of_Attorney",
    rental_app: "Rental_Application",
    other: "Other_Doc"
  };

  function detectFormFromPageText(rawText, dealType) {
    const text = (rawText || "").replace(/\s+/g, " ").trim();
    if (text.length < 15) return { category: null, tag: null, isPageOne: false, hasText: false, isOreaForm: false, isRecoGuidePage: false };
    const lower = text.toLowerCase();
    const isPageOne = /\bpage\s*1\s*(of|\/)\s*\d+/i.test(text);
    const isRecoGuidePage =
      /reco\s+information\s+guide/i.test(lower) ||
      /real\s+estate\s+council\s+of\s+ontario/i.test(lower) ||
      /\breco\.on\.ca\b/i.test(lower) ||
      /working\s+with\s+a\s+real\s+estate\s+agent/i.test(lower) ||
      /guide\s+acknowledgement|i\s+acknowledge\s+receipt\s+of\s+the\s+reco\s+information\s+guide/i.test(lower);

    // Keep Schedule A/B/C continuation pages attached to the preceding agreement
    const isScheduleOnly = /^\s*schedule\s+[a-z0-9]\b/i.test(text) && !/\bform\s+(320|324|325|326|327|328|630|631|635|801)\b/i.test(text);
    if (isScheduleOnly) {
      return { category: null, tag: null, isPageOne: false, hasText: true, isOreaForm: false, isRecoGuidePage: false };
    }

    // 1. Authoritative OREA Form number match (e.g. "Form 100", "Form 320", "OREA 630")
    const formRegex = /\b(?:form|orea)\s*#?\s*(100|101|111|120|123|124|145|150|160|161|200|210|271|272|290|291|292|296|300|320|324|325|326|327|328|346|371|372|400|500|501|502|515|520|525|530|540|546|590|592|593|594|595|596|597|630|631|635|641|801|810)\b/i;
    const m = text.match(formRegex);
    if (m) {
      let cat = OREA_FORM_TO_CAT[m[1]];
      if (cat === "aps_resale" && normalizeDealType(dealType) === "precon") cat = "precon_aps";
      if (cat) return { category: cat, tag: `Form${m[1]}`, isPageOne, hasText: true, isOreaForm: m[1] !== "810", isRecoGuidePage: m[1] === "810" || isRecoGuidePage };
    }

    // 1b. Keep RECO Information Guide booklet pages intact (never split when inner pages explain BRA / Multiple Rep / Listing Agreement!)
    if (isRecoGuidePage && !/reco\s+information\s+guide\s+for\s+self[- ]?represented|information\s+and\s+disclosure\s+to\s+self[- ]?represented/i.test(lower)) {
      return { category: "reco_guide", tag: "RECO_Guide", isPageOne: false, hasText: true, isOreaForm: false, isRecoGuidePage: true };
    }

    // 2. Authoritative Ontario / RECO / Office full document title fingerprints
    const TITLE_RULES = [
      { re: /reco\s+information\s+guide\s+for\s+self[- ]?represented|information\s+and\s+disclosure\s+to\s+self[- ]?represented/i, cat: "srp_docs", tag: "SRP_Guide" },
      { re: /reco\s+information\s+guide|working\s+with\s+a\s+real\s+estate\s+agent/i, cat: "reco_guide", tag: "RECO_Guide" },
      { re: /residential\s+tenancy\s+agreement\s*\(standard\s+form\s+of\s+lease\)|standard\s+form\s+of\s+lease/i, cat: "ontario_lease", tag: "Ontario_Lease" },
      { re: /confirmation\s+of\s+co[- ]?operation\s+and\s+representation.*tenant|confirmation\s+of\s+co[- ]?operation.*landlord/i, cat: "coop_324", tag: "Form324" },
      { re: /confirmation\s+of\s+co[- ]?operation\s+and\s+representation/i, cat: "coop_320", tag: "Form320" },
      { re: /offer\s+summary\s+document/i, cat: "form_801", tag: "Form801" },
      { re: /receipt\s+of\s+funds\s+record/i, cat: "fintrac_funds", tag: "FINTRAC_635" },
      { re: /individual\s+identification\s+information\s+record|corporation\s*\/\s*entity\s+identification/i, cat: "fintrac_id", tag: "FINTRAC_ID" },
      { re: /agreement\s+of\s+purchase\s+and\s+sale/i, cat: normalizeDealType(dealType) === "precon" ? "precon_aps" : "aps_resale", tag: "APS" },
      { re: /listing\s+agreement.*landlord\s+designated\s+representation|landlord\s+designated\s+representation\s+agreement|listing\s+agreement.*authority\s+to\s+offer\s+for\s+lease/i, cat: "listing_agmt", tag: "Listing_Lease_Agreement" },
      { re: /listing\s+agreement.*authority\s+to\s+offer/i, cat: "listing_agmt", tag: "Listing_Agreement" },
      { re: /agreement\s+to\s+lease/i, cat: "lease_agmt", tag: "Agreement_to_Lease" },
      { re: /buyer\s+representation\s+agreement/i, cat: "bra", tag: "BRA" },
      { re: /tenant\s+representation\s+agreement/i, cat: "tra", tag: "TRA" },
      { re: /multiple\s+representation.*consent|acknowledgement\s+and\s+consent.*multiple\s+representation/i, cat: "multi_rep", tag: "Multiple_Rep" },
      { re: /registrant.?s\s+statement\s+of\s+disclosure|disclosure\s+of\s+interest/i, cat: "disclosure_160_161", tag: "Disclosure_160_161" },
      { re: /notice\s+of\s+fulfillment|waiver\s+of\s+condition|amendment\s+to\s+agreement/i, cat: "waiver_nof_amend", tag: "Waiver_NOF_Amend" },
      { re: /brokerbay|showing\s+instructions/i, cat: "showing_inst", tag: "Showing_Inst" },
      { re: /trade\s+record\s+sheet|sales?\s+report\b/i, cat: "sale_report", tag: "Sale_Report" },
      { re: /deposit\s+receipt|official\s+receipt.*trust|bank\s+draft/i, cat: "deposit_receipt", tag: "Deposit_Receipt" },
      { re: /mortgage\s+pre[- ]?approval/i, cat: "precon_mortgage_chq", tag: "Mortgage_PreApproval" },
      { re: /builder\s+consent|consent\s+to\s+assignment/i, cat: "builder_consent", tag: "Builder_Consent" },
      { re: /power\s+of\s+attorney/i, cat: "poa", tag: "POA" },
      { re: /rental\s+application/i, cat: "rental_app", tag: "Rental_App" },
      { re: /mls\s*#\s*:?\s*[a-z]\d{7}|toronto\s+regional\s+real\s+estate\s+board.*mls/i, cat: "mls_copy", tag: "MLS_Copy" }
    ];
    for (const rule of TITLE_RULES) {
      if (rule.re.test(lower)) {
        return { category: rule.cat, tag: rule.tag, isPageOne, hasText: true, isOreaForm: false, isRecoGuidePage };
      }
    }
    return { category: null, tag: null, isPageOne, hasText: true, isOreaForm: false, isRecoGuidePage };
  }

  async function processUploadedDealFile(file, dealType, allowAutoSplit, side) {
    const isPdf = (file.type === "application/pdf") || /\.pdf$/i.test(file.name || "");
    const fallbackCat = autoClassifyDealFile(file.name, dealType, side);
    // RECO Information Guide is always ONE whole document — never split it!
    const isStandaloneRecoFilename = /reco.*guide|info.*guide|information.*guide|working.*with.*real.*estate/i.test(file.name || "");
    if (!isPdf || !allowAutoSplit || isStandaloneRecoFilename) {
      return { items: [{ blob: file, name: file.name, size: file.size, type: file.type || "application/octet-stream", category: isStandaloneRecoFilename ? "reco_guide" : fallbackCat }], splitCount: 0, scannedNotice: false };
    }

    const ready = await ensurePdfEngines();
    if (!ready) {
      return { items: [{ blob: file, name: file.name, size: file.size, type: "application/pdf", category: fallbackCat }], splitCount: 0, scannedNotice: false };
    }

    try {
      const rawBuf = await file.arrayBuffer();
      const pdfDoc = await window.pdfjsLib.getDocument({ data: rawBuf.slice(0) }).promise;
      const numPages = pdfDoc.numPages;

      const pageInfo = [];
      let textPages = 0;
      for (let p = 1; p <= numPages; p++) {
        const page = await pdfDoc.getPage(p);
        const tc = await page.getTextContent();
        const txt = (tc.items || []).map(it => it.str || "").join(" ");
        const det = detectFormFromPageText(txt, dealType);
        if (det.hasText) textPages++;
        pageInfo.push({ pageIndex: p - 1, ...det });
      }

      // Pure scanned PDF without selectable text layer
      if (textPages === 0) {
        return {
          items: [{ blob: file, name: file.name, size: file.size, type: "application/pdf", category: fallbackCat, pageCount: numPages }],
          splitCount: 0,
          scannedNotice: numPages > 1
        };
      }

      // Whole-file RECO Guide protection: if starts with RECO Guide and has no separate OREA contract form, keep 100% intact!
      const hasNonRecoOreaForm = pageInfo.some(pi => pi.isOreaForm && pi.category !== "reco_guide");
      const firstDetected = pageInfo.find(pi => pi.category);
      if (firstDetected && firstDetected.category === "reco_guide" && !hasNonRecoOreaForm) {
        return {
          items: [{ blob: file, name: file.name, size: file.size, type: "application/pdf", category: "reco_guide", pageCount: numPages }],
          splitCount: 0,
          scannedNotice: false
        };
      }

      // Group pages into contiguous form segments (keeping RECO Guide as ONE whole intact document!)
      const segments = [];
      for (const pi of pageInfo) {
        if (!segments.length) {
          segments.push({ category: pi.category, tag: pi.tag, pages: [pi.pageIndex] });
          continue;
        }
        const curr = segments[segments.length - 1];
        if (curr.category === "reco_guide") {
          if (pi.isOreaForm && pi.category && pi.category !== "reco_guide") {
            segments.push({ category: pi.category, tag: pi.tag, pages: [pi.pageIndex] });
          } else if (pi.category && pi.category !== "reco_guide" && !pi.isRecoGuidePage && pi.isPageOne) {
            segments.push({ category: pi.category, tag: pi.tag, pages: [pi.pageIndex] });
          } else {
            curr.pages.push(pi.pageIndex);
          }
          continue;
        }
        if (!pi.category) {
          curr.pages.push(pi.pageIndex);
        } else if (!curr.category) {
          curr.category = pi.category;
          curr.tag = pi.tag;
          curr.pages.push(pi.pageIndex);
        } else if (pi.category !== curr.category || (pi.isPageOne && curr.pages.length >= 1)) {
          segments.push({ category: pi.category, tag: pi.tag, pages: [pi.pageIndex] });
        } else {
          curr.pages.push(pi.pageIndex);
        }
      }

      // Single-form PDF: keep as 1 file, but upgrade category using actual PDF content!
      if (segments.length <= 1) {
        const detectedCat = (segments[0] && segments[0].category) || fallbackCat;
        return {
          items: [{ blob: file, name: file.name, size: file.size, type: "application/pdf", category: detectedCat, pageCount: numPages }],
          splitCount: 0,
          scannedNotice: false
        };
      }

      // Multi-form PDF detected! Split into real standalone PDFs using pdf-lib
      const srcPdf = await window.PDFLib.PDFDocument.load(rawBuf, { ignoreEncryption: true });
      const baseName = (file.name || "DealPacket").replace(/\.pdf$/i, "").replace(/[^\w\u4e00-\u9fa5-]+/g, "_").slice(0, 28);
      const outItems = [];
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        const newPdf = await window.PDFLib.PDFDocument.create();
        const copied = await newPdf.copyPages(srcPdf, seg.pages);
        copied.forEach(pg => newPdf.addPage(pg));
        const bytes = await newPdf.save();
        const blob = new Blob([bytes], { type: "application/pdf" });
        const cat = seg.category || "other";
        const tag = seg.tag || CAT_SHORT_TAG[cat] || "Doc";
        const pStart = seg.pages[0] + 1;
        const pEnd = seg.pages[seg.pages.length - 1] + 1;
        const pageRangeStr = pStart === pEnd ? `p${pStart}` : `p${pStart}-${pEnd}`;
        outItems.push({
          blob,
          name: `${tag}_${pageRangeStr}_${baseName}.pdf`,
          size: blob.size,
          type: "application/pdf",
          category: cat,
          pageCount: seg.pages.length
        });
      }
      return { items: outItems, splitCount: outItems.length, scannedNotice: false };
    } catch (err) {
      return { items: [{ blob: file, name: file.name, size: file.size, type: "application/pdf", category: fallbackCat }], splitCount: 0, scannedNotice: false };
    }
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
    const cl = getChecklistForType(deal.dealType, deal.side);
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
    if (field === "dealType" || field === "side") {
      if (field === "dealType") {
        if (val === "listing_step1" || val === "listing_step2") state.dealDraft.side = "seller";
        else if (val === "coop_sale" || val === "precon") state.dealDraft.side = "buyer";
      }
      _draftPendingFiles.forEach(pf => {
        pf.category = autoClassifyDealFile(pf.name, state.dealDraft.dealType, state.dealDraft.side);
      });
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

  window.toggleDealAutoSplitPdf = function (checked) {
    state.dealAutoSplitPdf = Boolean(checked);
    renderApp();
  };

  window.handleDraftFilesInput = async function (fileList) {
    if (!fileList || !fileList.length) return;
    const dtype = state.dealDraft ? state.dealDraft.dealType : "coop_sale";
    const dside = state.dealDraft ? state.dealDraft.side : "buyer";
    const allowSplit = state.dealAutoSplitPdf !== false;
    const hasPdf = Array.from(fileList).some(f => /\.pdf$/i.test(f.name || ""));
    if (hasPdf && allowSplit) toast("🔍 正在扫描 PDF 内部表格编号并自动拆分归类，请稍候…");

    let addedTotal = 0;
    let splitFilesTotal = 0;
    let scannedFound = false;
    for (const file of Array.from(fileList)) {
      const res = await processUploadedDealFile(file, dtype, allowSplit, dside);
      if (res.splitCount > 1) splitFilesTotal += res.splitCount;
      if (res.scannedNotice) scannedFound = true;
      res.items.forEach(item => {
        _draftPendingFiles.push({
          tempId: "tmp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
          file: item.blob,
          name: item.name,
          size: item.size,
          type: item.type,
          category: item.category
        });
        addedTotal++;
      });
    }
    if (splitFilesTotal > 0) {
      toast(`✂️ 已自动识别并拆分为 ${addedTotal} 份独立表格，建立 Deal 后将自动显示绿色通过 ✅！`);
    } else if (scannedFound) {
      toast(`📄 已加入 ${addedTotal} 份文件（检测到纯扫描图片 PDF，建档后可点「✂️ 拆分」按页码分开）`);
    } else {
      toast(`✅ 已自动识别并归类 ${addedTotal} 份文件`);
    }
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
    const uploadPairs = [];
    for (const pf of _draftPendingFiles) {
      const fid = dealId + "_f_" + Math.random().toString(36).slice(2, 8);
      await saveBlobToIDB(fid, pf.file);
      const rec = {
        id: fid,
        name: pf.name,
        size: pf.size,
        type: pf.type,
        category: pf.category,
        uploadedAt: new Date().toISOString()
      };
      savedFiles.push(rec);
      uploadPairs.push({ rec, blob: pf.file });
    }

    const dtype = normalizeDealType(d.dealType);
    const cl = getChecklistForType(dtype, d.side);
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
    if (uploadPairs.length && window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
      syncDealPairsToGoogleDrive(newDeal, uploadPairs);
    }
  };

  window.addFilesToExistingDeal = async function (dealId, fileList, forcedCatId) {
    if (!fileList || !fileList.length) return;
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    deal.files = deal.files || [];
    const allowSplit = !forcedCatId && (state.dealAutoSplitPdf !== false);
    const hasPdf = Array.from(fileList).some(f => /\.pdf$/i.test(f.name || ""));
    if (hasPdf && allowSplit) toast("🔍 正在读取 PDF 每一页表格并自动拆分入档，请稍候…");

    let addedTotal = 0;
    let splitDocsTotal = 0;
    let scannedNotice = false;
    const uploadPairs = [];
    for (const file of Array.from(fileList)) {
      const res = await processUploadedDealFile(file, deal.dealType, allowSplit, deal.side);
      if (res.splitCount > 1) splitDocsTotal += res.splitCount;
      if (res.scannedNotice) scannedNotice = true;
      for (const item of res.items) {
        const fid = dealId + "_f_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        await saveBlobToIDB(fid, item.blob);
        const rec = {
          id: fid,
          name: item.name,
          size: item.size,
          type: item.type || "application/octet-stream",
          category: forcedCatId || item.category,
          uploadedAt: new Date().toISOString()
        };
        deal.files.push(rec);
        uploadPairs.push({ rec, blob: item.blob });
        addedTotal++;
      }
    }
    const prog = getDealProgress(deal);
    if (prog.missing.length === 0 && (deal.status === "new" || deal.status === "reviewing")) {
      deal.status = "ready";
    } else if (deal.status === "new") {
      deal.status = "reviewing";
    }
    saveDealsToStore();
    if (forcedCatId) {
      toast(`✅ 已归档 ${addedTotal} 份文件并通过：${(DOC_CATALOG[forcedCatId] || {}).label || forcedCatId}`);
    } else if (splitDocsTotal > 0) {
      toast(`✂️ 已自动从合订 PDF 识别并拆分为 ${addedTotal} 份独立表格，清单已自动变绿通过 ✅！`);
    } else if (scannedNotice) {
      toast(`📄 已入档 ${addedTotal} 份文件（此 PDF 为扫描图片版，可点文件右侧「✂️ 拆分」按页码分开）`);
    } else {
      toast(`📂 已自动识别并入档 ${addedTotal} 份文件（对应清单已变绿通过 ✅）`);
    }
    renderApp();
    if (uploadPairs.length && window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
      syncDealPairsToGoogleDrive(deal, uploadPairs);
    }
  };

  // Manual page-range PDF splitter (works for both text & scanned image PDFs)
  window.openSplitPdfModal = async function (dealId, fileId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    const f = (deal.files || []).find(x => x.id === fileId);
    if (!f) return;
    const blob = await getBlobFromIDB(fileId);
    if (!blob) return toast("未找到本地 PDF 缓存");
    const ready = await ensurePdfEngines();
    if (!ready) return toast("PDF 拆分引擎加载失败，请检查网络连接后重试");
    try {
      const buf = await blob.arrayBuffer();
      const pdf = await window.PDFLib.PDFDocument.load(buf, { ignoreEncryption: true });
      const totalPages = pdf.getPageCount();
      if (totalPages < 2) return toast("该 PDF 只有 1 页，无需拆分");
      const cl = getChecklistForType(deal.dealType, deal.side);
      const mid = Math.ceil(totalPages / 2);
      state.dealSplitModal = {
        dealId,
        fileId,
        fileName: f.name,
        totalPages,
        removeOriginal: true,
        parts: [
          { range: `1-${mid}`, category: cl.required[0] ? cl.required[0].id : "aps_resale" },
          { range: `${mid + 1}-${totalPages}`, category: cl.required[1] ? cl.required[1].id : "coop_320" }
        ]
      };
      renderApp();
    } catch (e) {
      toast("无法读取该 PDF 页数（可能已加密保护）");
    }
  };

  window.closeSplitPdfModal = function () {
    state.dealSplitModal = null;
    renderApp();
  };

  window.addSplitPartRow = function () {
    if (!state.dealSplitModal) return;
    state.dealSplitModal.parts.push({ range: "", category: "other" });
    renderApp();
  };

  window.removeSplitPartRow = function (idx) {
    if (!state.dealSplitModal || state.dealSplitModal.parts.length <= 1) return;
    state.dealSplitModal.parts.splice(idx, 1);
    renderApp();
  };

  window.updateSplitPartField = function (idx, field, val) {
    if (!state.dealSplitModal || !state.dealSplitModal.parts[idx]) return;
    state.dealSplitModal.parts[idx][field] = val;
  };

  function parsePageRangeStr(str, maxPage) {
    const pages = [];
    const tokens = String(str || "").split(/[,，\s]+/).filter(Boolean);
    for (const tk of tokens) {
      const m = tk.match(/^(\d+)\s*-\s*(\d+)$/);
      if (m) {
        const a = Math.max(1, parseInt(m[1], 10));
        const b = Math.min(maxPage, parseInt(m[2], 10));
        for (let p = a; p <= b; p++) if (!pages.includes(p - 1)) pages.push(p - 1);
      } else if (/^\d+$/.test(tk)) {
        const p = parseInt(tk, 10);
        if (p >= 1 && p <= maxPage && !pages.includes(p - 1)) pages.push(p - 1);
      }
    }
    return pages;
  }

  window.executeManualPdfSplit = async function () {
    const m = state.dealSplitModal;
    if (!m) return;
    const deal = (state.deals || []).find(x => x.id === m.dealId);
    if (!deal) return;
    const blob = await getBlobFromIDB(m.fileId);
    if (!blob) return toast("未找到原 PDF 缓存");
    const validParts = m.parts.map(pt => ({
      pages: parsePageRangeStr(pt.range, m.totalPages),
      range: pt.range.trim(),
      category: pt.category
    })).filter(pt => pt.pages.length > 0);
    if (!validParts.length) return toast("请至少填写一个有效的页码范围（例如 1-5）");

    const srcPdf = await window.PDFLib.PDFDocument.load(await blob.arrayBuffer(), { ignoreEncryption: true });
    const baseName = (m.fileName || "Deal").replace(/\.pdf$/i, "").replace(/[^\w\u4e00-\u9fa5-]+/g, "_").slice(0, 24);
    const uploadPairs = [];
    for (const pt of validParts) {
      const newPdf = await window.PDFLib.PDFDocument.create();
      const copied = await newPdf.copyPages(srcPdf, pt.pages);
      copied.forEach(pg => newPdf.addPage(pg));
      const bytes = await newPdf.save();
      const outBlob = new Blob([bytes], { type: "application/pdf" });
      const fid = deal.id + "_f_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      await saveBlobToIDB(fid, outBlob);
      const tag = CAT_SHORT_TAG[pt.category] || pt.category;
      const rec = {
        id: fid,
        name: `${tag}_p${pt.range.replace(/\s+/g, "")}_${baseName}.pdf`,
        size: outBlob.size,
        type: "application/pdf",
        category: pt.category,
        uploadedAt: new Date().toISOString()
      };
      deal.files.push(rec);
      uploadPairs.push({ rec, blob: outBlob });
    }
    if (m.removeOriginal) {
      deal.files = deal.files.filter(x => x.id !== m.fileId);
      await deleteBlobFromIDB(m.fileId);
    }
    const prog = getDealProgress(deal);
    if (prog.missing.length === 0 && (deal.status === "new" || deal.status === "reviewing")) deal.status = "ready";
    saveDealsToStore();
    state.dealSplitModal = null;
    toast(`✂️ 已成功拆分为 ${validParts.length} 份独立 PDF 并变绿通过 ✅！`);
    renderApp();
    if (uploadPairs.length && window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
      syncDealPairsToGoogleDrive(deal, uploadPairs);
    }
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

  window.updateDealSideOnExisting = function (dealId, newSide) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    deal.side = newSide;
    saveDealsToStore();
    const sObj = DEAL_SIDES.find(s => s.id === newSide);
    toast(`已切换代理方为：${sObj ? sObj.label : newSide} — 必备文件清单已自动更新`);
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

  function getDealDriveSubfolder(deal) {
    const safeAddr = ((deal && deal.address) || "Deal").replace(/[\\/:*?"<>|]+/g, " ").trim().slice(0, 48);
    return `Deals交易档案 - ${safeAddr}`;
  }

  async function syncDealPairsToGoogleDrive(deal, pairs) {
    if (!window.uploadBlobToGoogleDrive || !pairs || !pairs.length) return 0;
    const subfolder = getDealDriveSubfolder(deal);
    let okCount = 0;
    for (const pair of pairs) {
      if (!pair.blob) continue;
      const res = await window.uploadBlobToGoogleDrive(pair.blob, pair.rec.name, subfolder, null, true);
      if (res && res.ok) {
        pair.rec.driveUrl = res.url || "";
        pair.rec.driveSaved = true;
        okCount++;
      }
    }
    if (okCount > 0) {
      saveDealsToStore();
      toast(`☁️ 已自动同步 ${okCount} 份 Deal 文件到 Google Drive「${subfolder}」`);
      renderApp();
    }
    return okCount;
  }

  window.syncAllDealFilesToGoogleDrive = async function (dealId, btnEl) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal || !(deal.files || []).length) return toast("该 Deal 还没有上传任何文件");
    if (!window.isGoogleDriveConfigured || !window.isGoogleDriveConfigured()) {
      if (window.openGoogleDriveConfigModal) window.openGoogleDriveConfigModal();
      return toast("请先绑定 Google Drive 网址");
    }
    const origText = btnEl ? btnEl.textContent : "";
    if (btnEl) { btnEl.disabled = true; btnEl.textContent = "☁️ 同步中..."; }
    try {
      const pairs = [];
      for (const f of deal.files) {
        const blob = await getBlobFromIDB(f.id);
        if (blob) pairs.push({ rec: f, blob });
      }
      const okCount = await syncDealPairsToGoogleDrive(deal, pairs);
      if (!okCount) toast("同步失败，请检查网络连接或 Google Drive 绑定设置");
    } finally {
      if (btnEl) { btnEl.disabled = false; btnEl.textContent = origText; }
    }
  };

  window.downloadDealFile = async function (dealId, fileId) {
    const deal = (state.deals || []).find(x => x.id === dealId);
    if (!deal) return;
    const f = (deal.files || []).find(x => x.id === fileId);
    if (!f) return;
    const blob = await getBlobFromIDB(fileId);
    if (!blob) return toast("文件未在当前浏览器缓存中找到");
    if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
      const subfolder = getDealDriveSubfolder(deal);
      toast(`☁️ 正在存入 Google Drive「${subfolder}」...`);
      const res = await window.uploadBlobToGoogleDrive(blob, f.name, subfolder, null);
      if (res && res.ok) {
        f.driveUrl = res.url || "";
        f.driveSaved = true;
        saveDealsToStore();
        renderApp();
        return;
      }
    }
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
    if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
      return window.syncAllDealFilesToGoogleDrive(dealId, null);
    }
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
    const cl = getChecklistForType(deal.dealType, deal.side);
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
    const cl = getChecklistForType(deal.dealType, deal.side);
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
              <label>代理方 Side</label>
              <select onchange="updateDealSideOnExisting('${deal.id}', this.value)">
                ${DEAL_SIDES.map(s => `<option value="${s.id}" ${deal.side === s.id ? "selected" : ""}>${s.label}</option>`).join("")}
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
          <button class="btn btn-outline" onclick="syncAllDealFilesToGoogleDrive('${deal.id}', this)">☁️ 全部存到 Drive (${(deal.files || []).length})</button>
          <button class="btn btn-outline" onclick="printDealCoverSheet('${deal.id}')">🖨️ 交单封面表 PDF</button>
          <button class="btn btn-danger btn-sm" style="margin-left:auto;" onclick="deleteDeal('${deal.id}')">🗑️ 删除</button>
        </div>

        <div class="dd-checklist-box">
          <div class="dd-cl-head">
            <strong>📋 ${escHtml(typeObj.shortLabel)} 必备文件核查（${prog.doneCount} / ${prog.totalReq}）</strong>
            <span style="font-size:12px;color:${prog.missing.length === 0 ? "#15803d" : "#dc2626"};font-weight:800;">
              ${prog.missing.length === 0 ? "✅ 全部必备文件已通过（绿色），可提交 Deal Dept！" : `❌ 还缺 ${prog.missing.length} 项必备 Form（红色标出）`}
            </span>
          </div>
          <div style="display:flex;gap:12px;font-size:11.5px;margin-bottom:8px;color:#475569;">
            <span><strong style="color:#15803d;">🟢 绿色 ✅ = 已收到通过</strong></span>
            <span><strong style="color:#dc2626;">🔴 红色 ❌ = 未交/缺失</strong>（点击任意项可直接补传）</span>
          </div>
          <input type="file" id="dealSlotUploadInput_${deal.id}" multiple style="display:none;" onchange="addFilesToExistingDeal('${deal.id}', this.files, this.dataset.catId);this.value='';" />
          <div class="dd-cl-pills">
            ${cl.required.map(c => {
              const matched = (deal.files || []).filter(f => f.category === c.id);
              const has = matched.length > 0;
              return `<span class="dd-cl-pill ${has ? "ok" : "miss"}" style="cursor:pointer;" title="${has ? '已通过 · 已入档 ' + matched.length + ' 份（点击可继续追加）' : '未交 · 点击直接上传此项文件并变绿通过'}" onclick="triggerDealSlotUpload('${deal.id}', '${c.id}')">${has ? "✅" : "❌"} ${escHtml(c.label)}${matched.length > 1 ? ` (${matched.length})` : ""}</span>`;
            }).join("")}
          </div>
          ${cl.optional.length ? `
            <div style="margin-top:10px;padding-top:8px;border-top:1px dashed #cbd5e1;font-size:11.5px;color:#64748b;">
              <strong>如适用需附带（Conditional，点击亦可直接上传）：</strong>
              ${cl.optional.map(c => {
                const matched = (deal.files || []).filter(f => f.category === c.id);
                const has = matched.length > 0;
                return `<span style="display:inline-block;cursor:pointer;margin:3px 6px 0 0;padding:3px 9px;border-radius:99px;border:1px solid ${has ? "#22c55e" : "#cbd5e1"};background:${has ? "#dcfce7" : "#f8fafc"};color:${has ? "#15803d" : "#475569"};font-weight:${has ? "700" : "500"};" title="点击直接上传到此分类" onclick="triggerDealSlotUpload('${deal.id}', '${c.id}')">${has ? "✅ " : "⬜ "}${escHtml(c.label)}${matched.length > 1 ? ` (${matched.length})` : ""}</span>`;
              }).join("")}
            </div>
          ` : ""}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;font-size:12px;color:#334155;">
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-weight:700;color:#0b3b35;">
            <input type="checkbox" ${state.dealAutoSplitPdf !== false ? "checked" : ""} onchange="toggleDealAutoSplitPdf(this.checked)" />
            ✂️ 多表格合订 PDF 自动逐页识别并拆分入档（支持 OREA / RECO / 租约等）
          </label>
        </div>
        <div class="dd-dropzone"
             ondragover="event.preventDefault();this.classList.add('dragover')"
             ondragleave="this.classList.remove('dragover')"
             ondrop="event.preventDefault();this.classList.remove('dragover');addFilesToExistingDeal('${deal.id}', event.dataTransfer.files)"
             onclick="document.getElementById('dealAddFileInput_${deal.id}').click()">
          <input type="file" id="dealAddFileInput_${deal.id}" multiple style="display:none;" onchange="addFilesToExistingDeal('${deal.id}', this.files);this.value='';" />
          <strong>📎 拖入或点击上传 Deal 档案（支持 1 个合订 PDF 里含多个 Form 自动拆分！）</strong>
          <span>系统自动读取 PDF 内页表格号（100/200/290/300/320/324/400/630/631/635/801、RECO Guide 等）自动分开入档并变绿 ✅</span>
        </div>

        <div class="dd-files-section">
          <h4>📂 已归档文件列表（${(deal.files || []).length} 份）</h4>
          ${!(deal.files || []).length ? `<div class="deals-list-empty">暂无文件，请把经纪发来的附件拖入上方区域。</div>` : `
            <div class="dd-file-list">
              ${deal.files.map(f => {
                const isPdfFile = (f.type === "application/pdf") || /\.pdf$/i.test(f.name || "");
                return `
                <div class="dd-file-row">
                  <div class="dd-file-info">
                    <div class="dd-file-name" title="${escHtml(f.name)}">✅ ${escHtml(f.name)}${f.driveSaved ? ' <span style="color:#0f766e;font-size:11px;font-weight:700;">☁️ Drive</span>' : ''}</div>
                    <div class="dd-file-meta">${formatFileSize(f.size)} · ${new Date(f.uploadedAt).toLocaleString()}</div>
                  </div>
                  <select class="dd-file-cat" onchange="updateDealFileCategory('${deal.id}', '${f.id}', this.value)">
                    ${cl.all.map(c => `<option value="${c.id}" ${f.category === c.id ? "selected" : ""}>${c.required ? "★ " : ""}${escHtml(c.label)}</option>`).join("")}
                    ${!cl.all.some(c => c.id === f.category) && DOC_CATALOG[f.category] ? `<option value="${f.category}" selected>${escHtml(DOC_CATALOG[f.category].label)}</option>` : ""}
                  </select>
                  <div class="dd-file-btns">
                    ${isPdfFile ? `<button class="btn btn-outline btn-sm" title="按页码手动拆分此 PDF" onclick="openSplitPdfModal('${deal.id}', '${f.id}')">✂️ 拆分</button>` : ""}
                    <button class="btn btn-outline btn-sm" onclick="previewDealFile('${f.id}')">👁️ 预览</button>
                    <button class="btn btn-outline btn-sm" title="保存到 Google Drive" onclick="downloadDealFile('${deal.id}', '${f.id}')">☁️</button>
                    <button class="btn btn-danger btn-sm" onclick="removeFileFromDeal('${deal.id}', '${f.id}')">✕</button>
                  </div>
                </div>
              `;}).join("")}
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

  function renderSplitPdfModal() {
    const m = state.dealSplitModal;
    if (!m) return "";
    const deal = (state.deals || []).find(x => x.id === m.dealId);
    const cl = getChecklistForType(deal ? deal.dealType : "coop_sale", deal ? deal.side : "buyer");
    return `
      <div class="modal-backdrop" onclick="if(event.target===this) closeSplitPdfModal()">
        <div class="modal-box" style="max-width:680px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <h2 style="font-size:1.1rem;color:#112041;">✂️ 按页码拆分 PDF（共 ${m.totalPages} 页）</h2>
            <button class="btn btn-outline btn-sm" onclick="closeSplitPdfModal()">✕ 关闭</button>
          </div>
          <div style="font-size:12.5px;color:#475569;margin-bottom:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:9px 12px;">
            原文件：<strong>${escHtml(m.fileName)}</strong>（共 <strong>${m.totalPages}</strong> 页）· 输入页码范围（例如 <code>1-5</code>、<code>6-7</code>、<code>8</code>）并选择对应 Form，拆分后会自动入档并显示绿色 ✅。
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:280px;overflow-y:auto;margin-bottom:12px;">
            ${m.parts.map((pt, idx) => `
              <div style="display:grid;grid-template-columns:120px 1fr auto;gap:8px;align-items:center;">
                <input class="inp" type="text" value="${escHtml(pt.range)}" placeholder="如 1-5" oninput="updateSplitPartField(${idx}, 'range', this.value)" />
                <select class="inp" onchange="updateSplitPartField(${idx}, 'category', this.value)">
                  ${cl.all.map(c => `<option value="${c.id}" ${pt.category === c.id ? "selected" : ""}>${c.required ? "★ " : ""}${escHtml(c.label)}</option>`).join("")}
                </select>
                <button class="btn btn-danger btn-sm" onclick="removeSplitPartRow(${idx})">✕</button>
              </div>
            `).join("")}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <button class="btn btn-outline btn-sm" onclick="addSplitPartRow()">➕ 添加一份拆分 Form</button>
            <label style="font-size:12px;color:#334155;display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" ${m.removeOriginal ? "checked" : ""} onchange="state.dealSplitModal.removeOriginal=this.checked" />
              拆分完成后移除原合订 PDF
            </label>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
            <button class="btn btn-outline" onclick="closeSplitPdfModal()">取消</button>
            <button class="btn btn-primary" onclick="executeManualPdfSplit()">✂️ 立即拆分并归档打勾</button>
          </div>
        </div>
      </div>
    `;
  }

  window.renderNewDealModal = function () {
    const splitModalHtml = renderSplitPdfModal();
    if (!state.showNewDealModal || !state.dealDraft) return splitModalHtml;
    const d = state.dealDraft;
    const listings = state.listings || [];
    const agents = state.agents || [];
    const cl = getChecklistForType(d.dealType, d.side);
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
