/* JIKKO Design System — 공통 셸(사이드바·상단바)을 모든 페이지에 주입한다.
   각 페이지의 <html> 에 data-root(사이트 루트까지의 상대경로)와 data-page(아래 NAV 의 path)를 적는다. */
(function () {
  var NAV = [
    { title: "Overview", path: "index.html", items: [] },
    {
      title: "Brand", path: "brand/index.html", items: [
        { title: "Keyword", path: "brand/keyword.html" },
        { title: "Logo", path: "brand/logo.html" },
        { title: "Color", path: "brand/color.html" },
        { title: "Character", path: "brand/character.html" },
        { title: "Pattern", path: "brand/pattern.html" },
        { title: "Graphic", path: "brand/graphic.html" }
      ]
    },
    {
      title: "Foundations", path: "foundations/index.html", items: [
        { title: "Color", path: "foundations/color.html" },
        { title: "Typography", path: "foundations/typography.html" },
        { title: "Spacing", path: "foundations/spacing.html" },
        { title: "Radius · Elevation", path: "foundations/radius.html" },
        { title: "Layout", path: "foundations/layout.html" },
        { title: "Iconography", path: "foundations/iconography.html" },
        { title: "Pattern Graphic", path: "foundations/pattern-graphic.html" }
      ]
    },
    {
      title: "Components", path: "components/index.html", items: [
        { title: "Bottom Sheet", path: "components/bottom-sheet.html" },
        { title: "Bubble", path: "components/bubble.html" },
        { title: "Button", path: "components/button.html" },
        { title: "Card", path: "components/card.html" },
        { title: "Dropdown", path: "components/dropdown.html" },
        { title: "Filter", path: "components/filter.html" },
        { title: "GNB", path: "components/gnb.html" },
        { title: "Mobile Header", path: "components/mobile-header.html" },
        { title: "Page Scroll", path: "components/page-scroll.html" },
        { title: "Pagination", path: "components/pagination.html" },
        { title: "Search", path: "components/search.html" },
        { title: "Search depth2", path: "components/search-depth2.html" },
        { title: "Select", path: "components/select.html" },
        { title: "Tab", path: "components/tab.html" },
        { title: "Table", path: "components/table.html" },
        { title: "Tag", path: "components/tag.html" },
        { title: "Textfield", path: "components/textfield.html" }
      ]
    },
    {
      title: "Templates", path: "templates/index.html", items: [
        { title: "Landing Page · PC", path: "templates/landing-pc.html" },
        { title: "Landing Page · Mobile", path: "templates/landing-mobile.html" },
        { title: "Banner", path: "templates/banner.html" }
      ]
    }
  ];
  window.JDS_NAV = NAV;

  var html = document.documentElement;
  var root = html.getAttribute("data-root") || "";
  var page = html.getAttribute("data-page") || "";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(cls, item) {
    var cur = item.path === page ? ' aria-current="page"' : "";
    return '<a class="' + cls + '" href="' + root + item.path + '"' + cur + ">" + esc(item.title) + "</a>";
  }

  var chevron = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var navHtml = NAV.map(function (g, gi) {
    var open = g.path === page || g.items.some(function (i) { return i.path === page; });
    var toggle = g.items.length
      ? '<button type="button" class="nav-toggle" aria-expanded="' + open + '" aria-controls="nav-items-' + gi + '" aria-label="' + esc(g.title) + ' 하위 메뉴">' + chevron + "</button>"
      : "";
    return '<div class="nav-group' + (open ? " is-open" : "") + '"><div class="nav-group-head">' + link("nav-group-title", g) + toggle + "</div>" +
      (g.items.length ? '<div class="nav-items" id="nav-items-' + gi + '">' + g.items.map(function (i) { return link("nav-link", i); }).join("") + "</div>" : "") + "</div>";
  }).join("");

  var logo = root + "assets/img/logo/logo-en.svg";

  var sidebar = document.createElement("aside");
  sidebar.className = "sidebar";
  sidebar.id = "site-nav";
  sidebar.innerHTML =
    '<a class="sidebar-brand" href="' + root + 'index.html"><img src="' + logo + '" alt="JIKKO"></a>' +
    '<nav aria-label="사이트 메뉴">' + navHtml + "</nav>";

  var topbar = document.createElement("div");
  topbar.className = "topbar";
  topbar.innerHTML =
    '<button type="button" aria-label="메뉴 열기" aria-controls="site-nav" aria-expanded="false">' +
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    '<a href="' + root + 'index.html"><img src="' + logo + '" alt="JIKKO"></a>';

  var scrim = document.createElement("div");
  scrim.className = "scrim";

  var shell = document.createElement("div");
  shell.className = "shell";
  var content = document.createElement("div");
  content.className = "shell-content";
  while (document.body.firstChild) content.appendChild(document.body.firstChild);

  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.textContent = "© JIKKO Design System";
  content.appendChild(footer);

  shell.appendChild(sidebar);
  shell.appendChild(content);
  document.body.appendChild(topbar);
  document.body.appendChild(scrim);
  document.body.appendChild(shell);

  var btn = topbar.querySelector("button");
  function setOpen(open) {
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }
  btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("nav-open")); });
  scrim.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

  /* 썸네일 자리 채우기: assets/img/thumbs/<data-thumb>.(png|jpg|webp) 가 있으면 넣고, 없으면 자리 표시 */
  Array.prototype.forEach.call(document.querySelectorAll(".thumb-slot[data-thumb]"), function (slot) {
    var name = slot.getAttribute("data-thumb");
    if (!slot.getAttribute("data-size")) slot.setAttribute("data-size", "800×500");
    slot.classList.add("is-empty");
    var exts = ["png", "jpg", "webp"], i = 0;
    (function tryNext() {
      if (i >= exts.length) return;
      var img = new Image();
      img.alt = "";
      img.onload = function () { slot.classList.remove("is-empty"); slot.appendChild(img); };
      img.onerror = function () { i++; tryNext(); };
      img.src = root + "assets/img/thumbs/" + name + "." + exts[i];
    })();
  });

  /* 줄바꿈 일괄 적용: 본문 안의 모든 글 덩어리에 같은 규칙을 건다.
     1) .tw  — 한 줄 길이 상한(약 38자) + 줄 길이를 고르게 나눔
     2) .sent — 문장마다 묶어, 줄에 다 들어가지 않는 문장은 새 줄에서 시작
     실제 UI 데모(jk-, jt-), 코드, 입력 요소는 디자인 원본을 따르므로 건드리지 않는다. */
  function applyWrap(scope) {
    var SKIP = "pre, code, svg, button, input, select, textarea, option, .sent, .device, .sidebar, .topbar, .doc-toc, .page-nav, .breadcrumb, [class*='jk-'], [class*='jt-']";
    var BLOCKISH = "p, div, ul, ol, li, table, img, figure, br, section, pre, h1, h2, h3, h4, dl, blockquote";
    var END = /(?<=[가-힣)\]”"'][.!?])\s+/;
    var all = scope.querySelectorAll("*");
    Array.prototype.forEach.call(all, function (el) {
      if (el.closest(SKIP) || el.classList.contains("tw")) return;
      var hasText = Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim().length > 1; });
      if (!hasText || el.querySelector(BLOCKISH)) return;
      var cs = getComputedStyle(el);
      if (cs.display === "inline" || cs.display === "none" || cs.display === "contents") return;
      var text = el.textContent.trim();
      if (text.length < 16) return;
      el.classList.add("tw");
      if (cs.textAlign === "center") el.classList.add("tw-center");
      if (!END.test(text)) return;
      var groups = [[]];
      Array.prototype.slice.call(el.childNodes).forEach(function (node) {
        if (node.nodeType !== 3) { groups[groups.length - 1].push(node); return; }
        node.nodeValue.split(END).forEach(function (part, i) {
          if (i > 0) groups.push([]);
          if (part) groups[groups.length - 1].push(document.createTextNode(part));
        });
      });
      groups = groups.filter(function (g) { return g.length; });
      if (groups.length < 2) return;
      el.textContent = "";
      groups.forEach(function (g, i) {
        var span = document.createElement("span");
        span.className = "sent";
        g.forEach(function (n) { span.appendChild(n); });
        if (i > 0) el.appendChild(document.createTextNode(" "));
        el.appendChild(span);
      });
    });
  }
  applyWrap(content);

  /* 사이드바 그룹 접기/펼치기 */
  sidebar.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".nav-toggle") : null;
    if (!b) return;
    var open = b.closest(".nav-group").classList.toggle("is-open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* 이전/다음 */
  (function () {
    var doc = content.querySelector("main.doc");
    if (!doc) return;
    var flat = [];
    NAV.forEach(function (g) { flat.push(g); g.items.forEach(function (i) { flat.push(i); }); });
    var at = -1;
    flat.forEach(function (i, n) { if (i.path === page) at = n; });
    var body = doc.querySelector(".doc-body");
    if (at < 0 || !body) return;
    var prev = flat[at - 1], next = flat[at + 1], h = "";
    if (prev) h += '<a class="prev" href="' + root + prev.path + '"><small>이전</small><strong>' + esc(prev.title) + "</strong></a>";
    if (next) h += '<a class="next" href="' + root + next.path + '"><small>다음</small><strong>' + esc(next.title) + "</strong></a>";
    var pn = document.createElement("nav");
    pn.className = "page-nav";
    pn.setAttribute("aria-label", "이전 · 다음 페이지");
    pn.innerHTML = h;
    body.appendChild(pn);
  })();

  var current = sidebar.querySelector('[aria-current="page"]');
  if (current && current.scrollIntoView) current.scrollIntoView({ block: "nearest" });
})();
