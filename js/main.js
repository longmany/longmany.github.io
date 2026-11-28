/* ==========================================================
   个人主页交互逻辑（index.html / experience.html 共用）
   ----------------------------------------------------------
   1. 导航：页内锚点平滑滚动 + 点击高亮 + 滚动联动高亮
   2. 滚动进入视口时渐入
   3. 照片（含封面集体照）点击打开灯箱大图
   ========================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-link");

  /* ---------- 导航点击：页内锚点平滑滚动，跨页链接正常跳转 ---------- */
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // 纯 "#" 表示板块尚未创建，只做高亮
      if (!href || href === "#") {
        e.preventDefault();
        setActive(link);
        return;
      }

      // 仅当目标在当前页时才拦截做平滑滚动；experience.html 等跨页链接放行
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          setActive(link);
        }
      }
    });
  });

  function setActive(activeLink) {
    links.forEach((l) => l.classList.remove("active"));
    activeLink.classList.add("active");
  }

  /* ---------- 滚动联动：浏览到哪个板块，导航就高亮哪项 ---------- */
  const sections = document.querySelectorAll("section[id], main[id]");

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const matched = document.querySelector(
          `.nav-link[href="#${entry.target.id}"]`
        );
        if (matched) setActive(matched);
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );

  sections.forEach((section) => spy.observe(section));

  /* ---------- 滚动渐入动画 ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- 照片灯箱（画廊 + 封面集体照） ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-item, .cover-photo[data-full], .work-shot[data-full]").forEach((item) => {
    item.addEventListener("click", () => {
      lightboxImg.src = item.dataset.full;
      lightboxImg.alt = item.querySelector("img").alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  // 点击遮罩空白处或关闭按钮关闭
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  lightboxClose.addEventListener("click", closeLightbox);

  // Esc 关闭
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});
