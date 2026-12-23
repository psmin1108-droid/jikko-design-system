/* JIKKO Landing template — 최소 동작
   1) StickyTabs: 보고 있는 섹션의 탭에 aria-current="true"
   2) PurchaseCard: "접기 / 펼치기" 토글
   FAQ 는 <details> 라서 스크립트가 필요 없다. */
(function () {
  "use strict";

  /* 1) StickyTabs scroll-spy */
  Array.prototype.forEach.call(document.querySelectorAll(".jt-tabs"), function (tabs) {
    var links = Array.prototype.slice.call(tabs.querySelectorAll('.jt-tabs__link[href^="#"]'));
    var targets = links
      .map(function (link) { return document.getElementById(link.getAttribute("href").slice(1)); })
      .filter(Boolean);
    if (!targets.length) return;

    function activate(id) {
      links.forEach(function (link) {
        var on = link.getAttribute("href") === "#" + id;
        if (on) {
          link.setAttribute("aria-current", "true");
          var list = link.parentNode;
          if (list.scrollWidth > list.clientWidth) {
            list.scrollLeft = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
          }
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    var ticking = false;
    function update() {
      ticking = false;
      var line = tabs.getBoundingClientRect().bottom + 24;
      var current = targets[0];
      targets.forEach(function (target) {
        if (target.getBoundingClientRect().top <= line) current = target;
      });
      activate(current.id);
    }
    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  });

  /* 2) PurchaseCard 접기 */
  Array.prototype.forEach.call(document.querySelectorAll(".jt-purchase__toggle"), function (button) {
    var card = button.closest(".jt-purchase");
    if (!card) return;
    button.addEventListener("click", function () {
      var collapsed = card.classList.toggle("is-collapsed");
      button.setAttribute("aria-expanded", collapsed ? "false" : "true");
      button.textContent = collapsed ? "펼치기" : "접기";
    });
  });
})();
