/* JIKKO UI — 동작 스크립트 (Tab, Filter, Select + Dropdown, Pagination)
   의존성 없음. data-jk-* 속성이 붙은 요소에만 동작한다. */
(function () {
  "use strict";

  /* ---------- Tab : 좌우 화살표로 이동, 선택 시 패널 전환 ---------- */
  document.querySelectorAll("[data-jk-tabs]").forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  });

  /* ---------- Filter : 열림 상태 토글 ---------- */
  document.querySelectorAll("[data-jk-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.setAttribute("aria-expanded", btn.getAttribute("aria-expanded") === "true" ? "false" : "true");
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Escape") btn.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Select + Dropdown (listbox) ---------- */
  document.querySelectorAll("[data-jk-select]").forEach(function (root) {
    var trigger = root.querySelector(".jk-select__trigger");
    var value = root.querySelector(".jk-select__value");
    var list = root.querySelector('[role="listbox"]');
    if (!trigger || !list) return;
    var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
    options.forEach(function (o) { o.tabIndex = -1; });

    function current() { return list.querySelector('[aria-selected="true"]'); }
    function open() {
      list.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      (current() || options[0]).focus();
    }
    function close(focusTrigger) {
      list.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (focusTrigger) trigger.focus();
    }
    function choose(option) {
      options.forEach(function (o) { o.setAttribute("aria-selected", o === option ? "true" : "false"); });
      value.textContent = option.textContent.trim();
      root.classList.add("is-selected");
      close(true);
    }

    trigger.addEventListener("click", function () { list.hidden ? open() : close(false); });
    trigger.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    options.forEach(function (option, i) {
      option.addEventListener("click", function () { choose(option); });
      option.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); options[Math.min(i + 1, options.length - 1)].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); options[Math.max(i - 1, 0)].focus(); }
        else if (e.key === "Home") { e.preventDefault(); options[0].focus(); }
        else if (e.key === "End") { e.preventDefault(); options[options.length - 1].focus(); }
        else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(option); }
        else if (e.key === "Escape") { e.preventDefault(); close(true); }
        else if (e.key === "Tab") { close(false); }
      });
    });
    document.addEventListener("click", function (e) {
      if (!list.hidden && !root.contains(e.target)) close(false);
    });
  });

  /* ---------- Pagination : 현재 페이지 표시 이동 ---------- */
  document.querySelectorAll("[data-jk-pagination]").forEach(function (nav) {
    var pages = Array.prototype.slice.call(nav.querySelectorAll("[data-page]"));
    var prev = nav.querySelector("[data-prev]");
    var next = nav.querySelector("[data-next]");
    function index() { return pages.findIndex(function (p) { return p.getAttribute("aria-current") === "page"; }); }
    function go(i) {
      if (i < 0 || i >= pages.length) return;
      pages.forEach(function (p, n) {
        if (n === i) p.setAttribute("aria-current", "page"); else p.removeAttribute("aria-current");
      });
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === pages.length - 1;
    }
    pages.forEach(function (p, n) { p.addEventListener("click", function () { go(n); }); });
    if (prev) prev.addEventListener("click", function () { go(index() - 1); });
    if (next) next.addEventListener("click", function () { go(index() + 1); });
  });
})();
