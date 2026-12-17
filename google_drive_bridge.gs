/**
 * AVISION HOME REALTY INC. — Google Drive 云端海报 & 档案自动保存接口
 * 目标根目录：Avision 生成海报库
 *
 * 部署步骤（仅需操作一次，约 1 分钟）：
 * 1. 打开 Google Apps Script 控制台并点击「新建项目」
 * 2. 将本文件全部代码粘贴覆盖默认内容，按 Cmd+S 保存
 * 3. 点击右上角「部署 (Deploy)」→「新建部署 (New deployment)」
 * 4. 类型选择「Web 应用 (Web app)」
 *    - 执行身份 (Execute as): 我 (Me)
 *    - 谁可以访问 (Who has access): 所有人 (Anyone)
 * 5. 点击「部署」，按提示授权 Google Drive 权限，复制生成的 Web App 网址
 * 6. 回到 Avision 系统点击「☁️ 存到 Google Drive」粘贴该网址保存，以后所有海报自动直存 Google Drive！
 */

const ROOT_FOLDER_ID = "1mL2n_M00zTb8Kips-0VYO6isTpkGNfur";

function getOrCreateSubfolder_(parent, name) {
  const clean = String(name || "").trim();
  if (!clean) return parent;
  const it = parent.getFoldersByName(clean);
  return it.hasNext() ? it.next() : parent.createFolder(clean);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const payload = JSON.parse(raw);

    const fileName = String(payload.fileName || ("Avision_Poster_" + Date.now() + ".png"));
    const mimeType = String(payload.mimeType || "image/png");
    const subfolder = String(payload.subfolder || "");
    const base64Data = String(payload.base64 || "").replace(/^data:[^;]+;base64,/, "");

    if (!base64Data) {
      return jsonOut_({ ok: false, error: "缺少文件内容 (empty base64)" });
    }

    const rootFolder = DriveApp.getFolderById(ROOT_FOLDER_ID);
    const targetFolder = getOrCreateSubfolder_(rootFolder, subfolder);
    const bytes = Utilities.base64Decode(base64Data);
    const blob = Utilities.newBlob(bytes, mimeType, fileName);
    const file = targetFolder.createFile(blob);

    return jsonOut_({
      ok: true,
      fileName: file.getName(),
      fileId: file.getId(),
      url: file.getUrl(),
      folderUrl: targetFolder.getUrl()
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doGet() {
  return jsonOut_({
    ok: true,
    service: "Avision Home Google Drive Bridge",
    rootFolderId: ROOT_FOLDER_ID
  });
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
