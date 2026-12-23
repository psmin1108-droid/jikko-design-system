/* JIKKO Design System — 컴포넌트 문서용 동작 스크립트 (set 2)
   블록마다 독립된 IIFE. 전역 변수 없음, 대상 요소가 없으면 아무 일도 하지 않는다. */

/* ---------- GNB: 카테고리 드롭다운 ----------
   마크업: [data-jk-gnb] 안의 <button data-jk-gnb-menu aria-expanded="false" aria-controls="패널id">
   패널은 .is-open 클래스로 열린다. */
(function () {
  'use strict';

  function initGnb(root) {
    var triggers = Array.prototype.slice.call(root.querySelectorAll('[data-jk-gnb-menu]'));
    if (!triggers.length) return;

    function panelOf(trigger) {
      var id = trigger.getAttribute('aria-controls');
      return id ? document.getElementById(id) : null;
    }
    function setOpen(trigger, open) {
      var panel = panelOf(trigger);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) panel.classList.toggle('is-open', open);
    }
    function openTrigger() {
      for (var i = 0; i < triggers.length; i++) {
        if (triggers[i].getAttribute('aria-expanded') === 'true') return triggers[i];
      }
      return null;
    }
    function closeAll(except) {
      triggers.forEach(function (t) { if (t !== except) setOpen(t, false); });
    }
    function focusFirst(trigger) {
      var panel = panelOf(trigger);
      var first = panel && panel.querySelector('a[href], button:not([disabled])');
      if (first) first.focus();
    }

    triggers.forEach(function (trigger) {
      setOpen(trigger, trigger.getAttribute('aria-expanded') === 'true');

      trigger.addEventListener('click', function () {
        var willOpen = trigger.getAttribute('aria-expanded') !== 'true';
        closeAll(trigger);
        setOpen(trigger, willOpen);
      });
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          closeAll(trigger);
          setOpen(trigger, true);
          focusFirst(trigger);
        }
      });
    });

    // Escape: 닫고 포커스를 트리거로 돌려준다
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' && e.key !== 'Esc') return;
      var current = openTrigger();
      if (!current) return;
      e.stopPropagation();
      setOpen(current, false);
      current.focus();
    });

    // 바깥 클릭: 닫기
    document.addEventListener('click', function (e) {
      var current = openTrigger();
      if (!current) return;
      var panel = panelOf(current);
      if (current.contains(e.target) || (panel && panel.contains(e.target))) return;
      closeAll(null);
    });

    // 포커스가 트리거·패널 밖으로 나가면 닫기
    root.addEventListener('focusout', function (e) {
      var current = openTrigger();
      var next = e.relatedTarget;
      if (!current || !next) return;
      var panel = panelOf(current);
      if (current.contains(next) || (panel && panel.contains(next))) return;
      setOpen(current, false);
    });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-jk-gnb]'), initGnb);
    // 문서 데모: 가로 스크롤 래퍼의 시작 위치 (data-jk-scroll-x="300")
    Array.prototype.forEach.call(document.querySelectorAll('[data-jk-scroll-x]'), function (el) {
      var x = parseInt(el.getAttribute('data-jk-scroll-x'), 10);
      if (!isNaN(x)) el.scrollLeft = x;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();


/* Bottom Sheet behaviour
   [data-jk-sheet-open="<sheet id>"]  trigger
   [data-jk-sheet] (with id)          the sheet (role="dialog")
   [data-jk-sheet-scrim="<sheet id>"] scrim; click closes
   [data-jk-sheet-close]              close control inside the sheet */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var stack = []; // open sheets, last = topmost: { sheet, scrim, trigger }

  function scrimFor(sheet) {
    if (!sheet.id) return null;
    var list = document.querySelectorAll('[data-jk-sheet-scrim]');
    for (var i = 0; i < list.length; i++) {
      if (list[i].getAttribute('data-jk-sheet-scrim') === sheet.id) return list[i];
    }
    return null;
  }

  function focusables(sheet) {
    return Array.prototype.filter.call(sheet.querySelectorAll(FOCUSABLE), function (el) {
      return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
    });
  }

  function indexOf(sheet) {
    for (var i = 0; i < stack.length; i++) if (stack[i].sheet === sheet) return i;
    return -1;
  }

  function open(sheet, trigger) {
    if (!sheet || indexOf(sheet) !== -1) return;
    var scrim = scrimFor(sheet);
    sheet.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    if (!sheet.hasAttribute('tabindex')) sheet.setAttribute('tabindex', '-1');
    stack.push({ sheet: sheet, scrim: scrim, trigger: trigger || document.activeElement });
    var target = sheet.querySelector('[data-jk-sheet-close]') || focusables(sheet)[0] || sheet;
    try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
  }

  function close(sheet) {
    var i = indexOf(sheet);
    if (i === -1) return;
    var item = stack.splice(i, 1)[0];
    item.sheet.classList.remove('is-open');
    if (item.scrim) item.scrim.classList.remove('is-open');
    if (item.trigger && typeof item.trigger.focus === 'function' && document.contains(item.trigger)) {
      try { item.trigger.focus({ preventScroll: true }); } catch (e) { item.trigger.focus(); }
    }
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    var opener = t.closest('[data-jk-sheet-open]');
    if (opener) {
      var sheet = document.getElementById(opener.getAttribute('data-jk-sheet-open'));
      if (sheet && sheet.hasAttribute('data-jk-sheet')) { e.preventDefault(); open(sheet, opener); }
      return;
    }
    var closer = t.closest('[data-jk-sheet-close]');
    if (closer) {
      var owner = closer.closest('[data-jk-sheet]');
      if (owner) { e.preventDefault(); close(owner); }
      return;
    }
    var scrim = t.closest('[data-jk-sheet-scrim]');
    if (scrim) {
      var target = document.getElementById(scrim.getAttribute('data-jk-sheet-scrim'));
      if (target) close(target);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!stack.length) return;
    var top = stack[stack.length - 1].sheet;

    if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault();
      close(top);
      return;
    }
    if (e.key !== 'Tab') return;

    var items = focusables(top);
    if (!items.length) { e.preventDefault(); top.focus(); return; }
    var first = items[0], last = items[items.length - 1], active = document.activeElement;
    if (!top.contains(active)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && (active === first || active === top)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  });

  // focus that escapes by other means (e.g. pointer) is pulled back into the topmost sheet
  document.addEventListener('focusin', function (e) {
    if (!stack.length) return;
    var top = stack[stack.length - 1].sheet;
    if (top.contains(e.target)) return;
    var items = focusables(top);
    (items[0] || top).focus();
  });
})();


/* jk-table--spread 아코디언 토글.
   마크업: tr.jk-table__spread(.is-open) > th > button.jk-table__spread-btn[aria-expanded][aria-controls]
           + tr.jk-table__spread-body#id
   JS 없이도 .is-open 클래스로 열림/닫힘 상태가 그대로 표시된다. */
(function () {
  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.jk-table__spread-btn') : null;
    if (!button) return;
    var row = button.closest('.jk-table__spread');
    if (!row) return;
    var open = !row.classList.contains('is-open');
    row.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
