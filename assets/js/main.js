/* ============================================================
   Opstrata 官网交互
   1) 场景 Tab 切换  2) 滚动显现  3) 导航吸顶  4) 移动端菜单
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1. 场景 Tab 切换 ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll("#scenarioTabs .tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("#scenarioTabs .tab-panel"));

  function activate(index) {
    tabs.forEach(function (tab, i) {
      tab.classList.toggle("active", i === index);
      tab.setAttribute("aria-selected", i === index ? "true" : "false");
    });
    panels.forEach(function (panel, i) {
      panel.classList.toggle("active", i === index);
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { activate(index); });
    tab.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      var next = e.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
      activate(next);
      tabs[next].focus();
    });
  });

  /* ---------- 2. 滚动显现 ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 3. 导航吸顶 ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 4. 移动端菜单 ---------- */
  var toggle = document.getElementById("menuToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  /* ---------- 5. FAQ 手风琴（同时只展开一个） ---------- */
  var details = Array.prototype.slice.call(document.querySelectorAll(".faq-list details"));
  details.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      details.forEach(function (other) { if (other !== d) other.open = false; });
    });
  });

  /* ---------- 6. 暗色 / 亮色主题切换 ---------- */
  var themeBtn = document.getElementById("themeToggle");
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("ops-theme", t); } catch (e) {}
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(dark ? "light" : "dark");
    });
  }

  /* ---------- 7. 演示账号复制 ---------- */
  var demoCopy = document.getElementById("demoCopy");
  if (demoCopy) {
    demoCopy.addEventListener("click", function () {
      var text = "账号 demo / 密码 Opstrata";
      var done = function () {
        demoCopy.textContent = "✓ 已复制";
        setTimeout(function () { demoCopy.textContent = "复制账号密码"; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else { done(); }
    });
  }
})();
