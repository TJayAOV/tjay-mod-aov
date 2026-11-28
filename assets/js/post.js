document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("article-content");
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const post = (window.TJAY_POSTS || []).find(item => item.id === id);
  if (!post) {
    root.innerHTML = `<div class="eyebrow">NOT FOUND</div><h1>Không tìm thấy bài viết</h1><p class="muted">Bài viết có thể đã bị xóa hoặc đường dẫn không chính xác.</p><a class="button button-outline" href="../mods/index.html">Quay lại thư viện</a>`;
    return;
  }

  document.title = `${post.title} — TJay Mod AOV`;
  const sections = (post.content || []).map(section =>
    `<section class="article-section"><h2>${escapeHTML(section.heading)}</h2><p>${escapeHTML(section.body)}</p></section>`
  ).join("");

  root.innerHTML = `
    <div class="eyebrow">RELEASE ARTICLE · ${escapeHTML(post.category.toUpperCase())}</div>
    <h1>${escapeHTML(post.title)}</h1>
    <div class="article-meta">TJay Mod AOV <span>•</span> ${escapeHTML(post.date)} <span>•</span> Version ${escapeHTML(post.version)}</div>
    <div class="article-cover"><span class="cover-mark">TJ</span><span class="cover-caption">TJAY MOD AOV</span></div>
    <p class="article-intro">${escapeHTML(post.excerpt)}</p>
    <div class="release-table">
      <div><span>Tên bản mod</span><strong>${escapeHTML(post.title)}</strong></div>
      <div><span>Phiên bản</span><strong>${escapeHTML(post.version)}</strong></div>
      <div><span>Trạng thái</span><strong>${escapeHTML(post.status)}</strong></div>
      <div><span>Nhà phát hành</span><strong>TJay</strong></div>
    </div>
    ${sections}
    <section class="unlock-box">
      <div class="eyebrow">DOWNLOAD AREA</div>
      <h2>Mở khóa liên kết tải</h2>
      <p>Thực hiện các bước ủng hộ được hiển thị bên dưới. Luồng xác minh Like và Subscribe thật sẽ được tích hợp sau khi cấu hình YouTube API và OAuth.</p>
      <a class="button button-outline full-button" href="${post.youtubeUrl ? escapeAttr(post.youtubeUrl) : "#"}" ${post.youtubeUrl ? 'target="_blank" rel="noopener"' : ""}>▶ Mở video YouTube</a>
      <button class="button button-light full-button" id="demo-unlock" type="button">Xem thử giao diện nút tải</button>
      <p class="small-note" id="demo-message">Bản giao diện hiện tại chưa xác minh tương tác YouTube và chưa cấp quyền tải.</p>
      <a class="button button-light full-button" id="download-link" href="#" hidden aria-disabled="true">↓ Download</a>
    </section>`;
  const demo = document.getElementById("demo-unlock");
  demo.addEventListener("click", () => {
    document.getElementById("demo-message").textContent =
      "Đây chỉ là bản xem trước giao diện. Không có xác minh Like/Subscribe và không có file tải được cấp.";
  });
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}
function escapeAttr(value) { return escapeHTML(value); }