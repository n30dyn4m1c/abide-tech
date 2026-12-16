/* ============================================================
   ABIDE TECH — interactions & canvas visuals
   ============================================================ */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- nav ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  const closeMenu = () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      burger.focus();
    }
  });

  /* ---------- cursor glow ---------- */
  const glow = document.querySelector(".cursor-glow");
  if (window.matchMedia("(pointer: fine)").matches && !prefersReduced) {
    document.body.classList.add("has-pointer");
    window.addEventListener("pointermove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    }, { passive: true });
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" }); // reveal as soon as any part enters view
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- project brief composer (no backend) ---------- */
  const brief = document.getElementById("brief");
  const emailLink = document.getElementById("contactEmail");
  if (brief && emailLink) {
    // Address comes from the #contactEmail link in index.html (the only place it is set).
    const EMAIL = (emailLink.getAttribute("href") || "").replace(/^mailto:/, "");
    const status = document.getElementById("briefStatus");
    const copyBtn = document.getElementById("briefCopy");
    const field = (id) => {
      const el = document.getElementById(id);
      return el && typeof el.value === "string" ? el.value.trim() : "";
    };
    let statusTimer;

    const setStatus = (msg) => {
      if (!status) return;
      status.textContent = msg;
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => (status.textContent = ""), 2500);
    };

    const compose = () => {
      const topic = field("briefTopic");
      const name = field("briefName");
      const org = field("briefOrg");
      const note = field("briefNote");
      const subject = "Project enquiry: " + topic + (org ? " (" + org + ")" : "");
      const body = [
        "Topic: " + topic,
        "Name: " + (name || "-"),
        "Organisation: " + (org || "-"),
        "",
        "Project note:",
        note || "-",
      ].join("\n");
      return { subject, body };
    };

    brief.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!EMAIL) return;
      const { subject, body } = compose();
      window.location.href = "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });

    const fallbackCopy = (text) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
      ta.remove();
      return ok;
    };

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!EMAIL) return;
        const { subject, body } = compose();
        const text = "To: " + EMAIL + "\nSubject: " + subject + "\n\n" + body;
        let ok = false;
        if (navigator.clipboard && window.isSecureContext) {
          try { await navigator.clipboard.writeText(text); ok = true; } catch (_) { ok = false; }
        }
        if (!ok) ok = fallbackCopy(text);
        setStatus(ok ? "Copied" : "Copy failed. Select the text and copy it yourself.");
      });
    }
  }

  /* ---------- footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));

  /* ============================================================
     HERO BACKGROUND — drifting data field
     ============================================================ */
  const field = document.getElementById("field");
  if (field) {
    const ctx = field.getContext("2d");
    let W, H, dots = [];
    const DOT_COUNT = 110;

    const sizeField = () => {
      const rect = field.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      field.width = W * dpr; field.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initDots = () => {
      dots = Array.from({ length: DOT_COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const drawField = (t) => {
      ctx.clearRect(0, 0, W, H);

      // faint grid
      ctx.strokeStyle = "rgba(100, 170, 255, 0.045)";
      ctx.lineWidth = 1;
      const grid = 64;
      ctx.beginPath();
      for (let x = 0.5; x < W; x += grid) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = 0.5; y < H; y += grid) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();

      // dots + links
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10;
        if (d.y < -10) d.y = H + 10; if (d.y > H + 10) d.y = -10;
        const a = 0.25 + 0.35 * Math.abs(Math.sin(t * 0.0012 + d.tw));
        ctx.fillStyle = `rgba(120, 205, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(90, 180, 255, 0.05)";
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
          if (dx * dx + dy * dy < 110 * 110) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      }
    };

    sizeField();
    initDots();

    if (prefersReduced) {
      drawField(0);
    } else {
      const loopField = (t) => { drawField(t); requestAnimationFrame(loopField); };
      requestAnimationFrame(loopField);
    }
    window.addEventListener("resize", () => { sizeField(); initDots(); if (prefersReduced) drawField(0); });
  }

  /* ============================================================
     HERO CENTERPIECE — rotating 4D hypercube (tesseract)
     Echoes the Abide Tech logo: a glowing wireframe cube-in-cube.
     ============================================================ */
  const tcanvas = document.getElementById("tesseract");
  if (tcanvas) {
    const tctx = tcanvas.getContext("2d");
    const SIZE = 560;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    tcanvas.width = SIZE * dpr;
    tcanvas.height = SIZE * dpr;
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 16 vertices of a 4-cube: every combination of ±1 in 4 dims
    const verts = [];
    for (let i = 0; i < 16; i++) {
      verts.push([
        i & 1 ? 1 : -1,
        i & 2 ? 1 : -1,
        i & 4 ? 1 : -1,
        i & 8 ? 1 : -1,
      ]);
    }
    // edges connect vertices differing in exactly one bit
    const edges = [];
    for (let i = 0; i < 16; i++) {
      for (let b = 0; b < 4; b++) {
        const j = i ^ (1 << b);
        if (j > i) edges.push([i, j, b]);
      }
    }

    const rot = (p, a, i, j) => {
      const c = Math.cos(a), s = Math.sin(a);
      const q = p.slice();
      q[i] = p[i] * c - p[j] * s;
      q[j] = p[i] * s + p[j] * c;
      return q;
    };

    const drawTesseract = (t) => {
      const T = t * 0.00022;
      tctx.clearRect(0, 0, SIZE, SIZE);
      const cx = SIZE / 2, cy = SIZE / 2;

      const projected = verts.map((v) => {
        let p = v.slice();
        p = rot(p, T * 1.0, 0, 3);   // xw
        p = rot(p, T * 0.75, 1, 2);  // yz
        p = rot(p, T * 0.45, 0, 2);  // xz
        // 4D -> 3D perspective
        const w = 2.6 / (2.6 - p[3]);
        let x = p[0] * w, y = p[1] * w, z = p[2] * w;
        // gentle 3D tilt
        const tilt = 0.42;
        const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
        const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
        // 3D -> 2D perspective
        const d = 4.2 / (4.2 - z2);
        return { x: cx + x * d * 88, y: cy + y2 * d * 88, depth: z2, w4: p[3] };
      });

      for (const [i, j, axis] of edges) {
        const a = projected[i], b = projected[j];
        const depth = (a.depth + b.depth) / 2;
        const near = (depth + 1.6) / 3.2; // 0..1
        const inner = (a.w4 + b.w4) / 2 < 0;
        const alpha = 0.18 + near * 0.6;
        const hue = inner ? "77, 201, 255" : "155, 225, 255";
        tctx.strokeStyle = `rgba(${hue}, ${alpha})`;
        tctx.lineWidth = axis === 3 ? 1 : (0.9 + near * 1.6);
        tctx.shadowColor = "rgba(77, 201, 255, 0.85)";
        tctx.shadowBlur = 4 + near * 14;
        tctx.beginPath();
        tctx.moveTo(a.x, a.y);
        tctx.lineTo(b.x, b.y);
        tctx.stroke();
      }

      tctx.shadowBlur = 0;
      for (const p of projected) {
        const near = (p.depth + 1.6) / 3.2;
        tctx.fillStyle = `rgba(220, 245, 255, ${0.3 + near * 0.6})`;
        tctx.beginPath();
        tctx.arc(p.x, p.y, 1.4 + near * 1.8, 0, Math.PI * 2);
        tctx.fill();
      }
    };

    if (prefersReduced) {
      drawTesseract(9000);
    } else {
      const loopT = (t) => { drawTesseract(t); requestAnimationFrame(loopT); };
      requestAnimationFrame(loopT);
    }
  }
})();
