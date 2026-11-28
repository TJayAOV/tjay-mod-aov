document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const posts = window.TJAY_POSTS || [];
  const card = (post, compact = false) => `
    <article class="${compact ? "post-card" : "post-row"}">
      <a class="post-cover" href="${compact ? "post/" : "../post/"}?id=${encodeURIComponent(post.id)}">
        <span class="cover-mark">TJ</span><span class="cover-caption">TJAY MOD AOV</span>
      </a>
      <div class="post-card-body">
        <div class="post-meta"><span>${post.category.toUpperCase()}</span><span>${post.date}</span></div>
        <h3><a href="${compact ? "post/" : "../post/"}?id=${encodeURIComponent(post.id)}">${escapeHTML(post.title)}</a></h3>
        <p>${escapeHTML(post.excerpt)}</p>
        <div class="post-bottom"><span>Version: ${escapeHTML(post.version)}</span><a class="text-link" href="${compact ? "post/" : "../post/"}?id=${encodeURIComponent(post.id)}">Đọc bài <span>→</span></a></div>
      </div>
    </article>`;

  const home = document.getElementById("home-posts");
  if (home) home.innerHTML = posts.slice(0, 3).map(p => card(p, true)).join("");

  const list = document.getElementById("all-posts");
  if (list) {
    const search = document.getElementById("mod-search");
    const filter = document.getElementById("category-filter");
    const empty = document.getElementById("no-results");
    const render = () => {
      const q = search.value.trim().toLowerCase();
      const cat = filter.value;
      const matches = posts.filter(p =>
        (cat === "all" || p.category === cat) &&
        (p.title + " " + p.version + " " + p.excerpt).toLowerCase().includes(q)
      );
      list.innerHTML = matches.map(p => card(p, false)).join("");
      empty.hidden = matches.length !== 0;
    };
    search.addEventListener("input", render);
    filter.addEventListener("change", render);
    render();
  }
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}