/* ============================================================
   Kiggundu Hamuza — Portfolio interactions
   Requires: GSAP 3 + ScrollTrigger (loaded from cdnjs), data.js
   ============================================================ */
(function () {
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  // Static mode: reduced-motion users, ?static=1 (crawlers / screenshots), or GSAP failed to load from the CDN.
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(location.search).has("static") || !hasGsap;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (prefersReduced) document.documentElement.classList.add("reduce");
  if (new URLSearchParams(location.search).has("review")) document.documentElement.classList.add("review"); // full-page capture helper
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const savedTheme = (() => { try { return localStorage.getItem("theme"); } catch (e) { return null; } })();
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.setAttribute("data-theme", "dark");
  $$("[data-toggle-theme]").forEach(btn => btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  }));

  /* ---------- render: hero bits ---------- */
  $("#stats").innerHTML = D.stats.map(s => `
    <div class="stat glass reveal"><div class="num" data-count="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div><div class="lbl">${s.label}</div></div>`).join("");
  $$("[data-email]").forEach(a => { a.href = "mailto:" + D.profile.email; if (a.dataset.email === "text") a.textContent = D.profile.email; });
  $$("[data-phone]").forEach(a => { a.href = "tel:" + D.profile.phone.replace(/\s/g, ""); if (a.dataset.phone === "text") a.textContent = D.profile.phone; });
  $$("[data-github]").forEach(a => a.href = D.profile.github);
  $$("[data-whatsapp]").forEach(a => a.href = D.profile.whatsapp);
  $$("[data-linkedin]").forEach(a => a.href = D.profile.linkedin);
  $$("[data-cv]").forEach(a => a.href = D.profile.cv);

  /* ---------- render: projects ---------- */
  const catLabel = { data: "Data & AI", web: "Web App", mobile: "Mobile App", java: "Java" };
  const grid = $("#projects-grid");
  const icoLink = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>`;
  const icoGit = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.26.8-.58v-2.2c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.33-1.76-1.33-1.76-1.1-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.3.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5z"/></svg>`;
  const linkHtml = l => `<a href="${l.url}" target="_blank" rel="noopener">${/github/i.test(l.label) ? icoGit : icoLink}${l.label}</a>`;
  grid.innerHTML = D.projects.map((p, i) => `
    <article class="project glass tilt reveal" data-cat="${p.category}" data-index="${i}">
      <div class="thumb"><img src="${p.image}" alt="${p.title}" loading="lazy"><span class="cat">${catLabel[p.category] || p.category}</span>${p.featured ? '<span class="featured">★ Featured</span>' : ""}</div>
      <div class="body">
        <h3>${p.title}</h3>
        <div class="role">${p.role} · ${p.period}</div>
        <p>${p.summary}</p>
        <div class="tags">${p.tags.slice(0, 5).map(t => `<span>${t}</span>`).join("")}</div>
        <div class="links">${p.links.map(linkHtml).join("")}${p.private ? '<span class="private">🔒 Private repo</span>' : ""}<button type="button" data-open="${i}">Details ↗</button></div>
      </div>
    </article>`).join("");

  // filters
  $$(".filter").forEach(f => f.addEventListener("click", () => {
    $$(".filter").forEach(x => x.classList.remove("active")); f.classList.add("active");
    const cat = f.dataset.filter;
    const cards = $$(".project");
    if (prefersReduced) { cards.forEach(c => c.classList.toggle("hide", cat !== "all" && c.dataset.cat !== cat)); return; }
    gsap.to(cards, { opacity: 0, y: 16, duration: .2, stagger: .01, onComplete() {
      cards.forEach(c => c.classList.toggle("hide", cat !== "all" && c.dataset.cat !== cat));
      gsap.fromTo(cards.filter(c => !c.classList.contains("hide")), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5, stagger: .06, ease: "power3.out", clearProps: "transform" });
      ScrollTrigger.refresh();
    }});
  }));

  // modal
  const modal = $("#modal");
  const openModal = i => {
    const p = D.projects[i];
    $("#modal-img").src = p.image; $("#modal-img").alt = p.title;
    $("#modal-title").textContent = p.title;
    $("#modal-meta").innerHTML = `<span>${p.role}</span><span>·</span><span>${p.period}</span><span>·</span><span>${catLabel[p.category] || p.category}</span>`;
    $("#modal-desc").textContent = p.description;
    $("#modal-tags").innerHTML = p.tags.map(t => `<span class="chip">${t}</span>`).join("");
    $("#modal-links").innerHTML = p.links.length ? p.links.map(l => `<a class="btn btn-primary btn-sm" href="${l.url}" target="_blank" rel="noopener">${l.label} ${icoLink}</a>`).join("") : `<span class="form-note">${p.private ? "Private repository — demo available on request." : "Internal / client project — links available on request."}</span>`;
    modal.classList.add("open"); document.body.style.overflow = "hidden";
  };
  const closeModal = () => { modal.classList.remove("open"); document.body.style.overflow = ""; };
  grid.addEventListener("click", e => {
    const btn = e.target.closest("[data-open]");
    if (btn) return openModal(+btn.dataset.open);
    if (e.target.closest("a")) return;
    const card = e.target.closest(".project"); if (card) openModal(+card.dataset.index);
  });
  $$("[data-close]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); closeMenu(); $("#cert-modal").classList.remove("open"); document.body.style.overflow = ""; } });

  /* ---------- render: certifications ---------- */
  const initials = n => n.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  $("#cert-grid").innerHTML = D.certifications.map((c, i) => `
    <div class="cert-card glass reveal ${c.featured ? "featured" : ""} ${c.image ? "has-image" : ""}" ${c.image ? `data-cert="${i}"` : ""}>
      ${c.image ? `<div class="cert-thumb"><img src="${c.image}" alt="${c.name} certificate" loading="lazy"><span>View certificate</span></div>` : ""}
      <div class="cert-main">
        <div class="badge">${/google/i.test(c.issuer) ? "G" : initials(c.issuer)}</div>
        <div style="flex:1">
          <h3>${c.name}</h3>
          <div class="issuer">${c.issuer}</div>
          ${c.detail ? `<div class="detail">${c.detail}</div>` : ""}
          <div class="row">
            <span class="status ${c.status === "Completed" ? "" : "progress"}">${c.status}</span>
            ${c.image || c.url ? `<button type="button" class="verify" data-cert-open="${i}">Verify ${icoLink}</button>` : ""}
            <span class="date">${c.date}</span>
          </div>
        </div>
      </div>
    </div>`).join("");

  // certificate lightbox: shows the scanned certificate + official verification link
  const certModal = $("#cert-modal");
  const openCert = i => {
    const c = D.certifications[i];
    $("#cert-modal-title").textContent = c.name;
    $("#cert-modal-meta").textContent = `${c.issuer} · ${c.date}`;
    const img = $("#cert-modal-img");
    img.hidden = !c.image; if (c.image) { img.src = c.image; img.alt = c.name + " certificate"; }
    $("#cert-modal-links").innerHTML = (c.url ? `<a class="btn btn-primary btn-sm" href="${c.url}" target="_blank" rel="noopener">Verify on Coursera ${icoLink}</a>` : "") + (c.image ? `<a class="btn btn-outline btn-sm" href="${c.image}" target="_blank" rel="noopener">Open full size ${icoLink}</a>` : "");
    certModal.classList.add("open"); document.body.style.overflow = "hidden";
  };
  const closeCert = () => { certModal.classList.remove("open"); document.body.style.overflow = ""; };
  $("#cert-grid").addEventListener("click", e => {
    const b = e.target.closest("[data-cert-open]"); if (b) return openCert(+b.dataset.certOpen);
    const card = e.target.closest("[data-cert]"); if (card) openCert(+card.dataset.cert);
  });
  $$("[data-cert-close]").forEach(el => el.addEventListener("click", closeCert));

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const menu = $("#mobile-menu");
  const closeMenu = () => { menu.classList.remove("open"); document.body.style.overflow = ""; };
  $("#burger").addEventListener("click", () => { menu.classList.toggle("open"); document.body.style.overflow = menu.classList.contains("open") ? "hidden" : ""; });
  $$("#mobile-menu a").forEach(a => a.addEventListener("click", closeMenu));
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    const h = document.documentElement;
    $("#progress").style.width = (window.scrollY / (h.scrollHeight - h.clientHeight) * 100) + "%";
    $("#to-top").classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  // active link
  if (hasGsap) $$("section[id]").forEach(sec => ScrollTrigger.create({
    trigger: sec, start: "top 45%", end: "bottom 45%",
    onToggle: st => { if (st.isActive) $$(".nav-links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + sec.id)); }
  }));

  /* ---------- custom cursor ---------- */
  if (!isTouch && !prefersReduced) {
    const dot = $(".cursor"), ring = $(".cursor-ring");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", e => { if (e.target.closest("a,button,.tilt,.filter,input,textarea")) document.body.classList.add("cursor-hover"); });
    document.addEventListener("mouseout", e => { if (e.target.closest("a,button,.tilt,.filter,input,textarea")) document.body.classList.remove("cursor-hover"); });
  }

  /* ---------- hero particles ---------- */
  (function particles() {
    const c = $("#hero-canvas"); if (!c || prefersReduced) return;
    const ctx = c.getContext("2d"); let W, H, pts = [], mouse = { x: -9999, y: -9999 };
    const color = () => getComputedStyle(root).getPropertyValue("--primary").trim();
    const resize = () => { W = c.width = c.offsetWidth * devicePixelRatio; H = c.height = c.offsetHeight * devicePixelRatio; const n = Math.min(110, Math.floor(W * H / 22000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 })); };
    resize(); window.addEventListener("resize", resize);
    c.parentElement.addEventListener("mousemove", e => { const b = c.getBoundingClientRect(); mouse.x = (e.clientX - b.left) * devicePixelRatio; mouse.y = (e.clientY - b.top) * devicePixelRatio; });
    c.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
    (function draw() {
      ctx.clearRect(0, 0, W, H); const col = color();
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 160 * devicePixelRatio) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2); ctx.fillStyle = `hsl(${col} / .7)`; ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y), max = 130 * devicePixelRatio;
        if (d < max) { ctx.strokeStyle = `hsl(${col} / ${(1 - d / max) * .35})`; ctx.lineWidth = devicePixelRatio; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      requestAnimationFrame(draw);
    })();
  })();

  /* ---------- typewriter ---------- */
  (function typewriter() {
    const el = $("#type"); const roles = D.profile.roles; let ri = 0, ci = 0, del = false;
    if (prefersReduced) { el.textContent = roles[0]; return; }
    (function tick() {
      const word = roles[ri];
      el.textContent = word.slice(0, ci);
      if (!del && ci < word.length) { ci++; setTimeout(tick, 70); }
      else if (!del) { del = true; setTimeout(tick, 1600); }
      else if (ci > 0) { ci--; setTimeout(tick, 35); }
      else { del = false; ri = (ri + 1) % roles.length; setTimeout(tick, 300); }
    })();
  })();

  /* ---------- tilt + magnetic ---------- */
  if (!isTouch && !prefersReduced) {
    $$(".tilt").forEach(card => {
      card.addEventListener("mousemove", e => {
        const b = card.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
        gsap.to(card, { rotateY: x * 10, rotateX: -y * 10, y: -6, transformPerspective: 900, duration: .4, ease: "power2.out" });
      });
      card.addEventListener("mouseleave", () => gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: .6, ease: "elastic.out(1,.5)" }));
    });
    $$(".magnetic").forEach(btn => {
      btn.addEventListener("mousemove", e => { const b = btn.getBoundingClientRect(); gsap.to(btn, { x: (e.clientX - b.left - b.width / 2) * .3, y: (e.clientY - b.top - b.height / 2) * .3, duration: .3 }); });
      btn.addEventListener("mouseleave", () => gsap.to(btn, { x: 0, y: 0, duration: .5, ease: "elastic.out(1,.4)" }));
    });
  }

  /* ---------- preloader + hero intro ---------- */
  const heroIntro = () => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero-badge", { y: 20, opacity: 0, duration: .6 })
      .from(".hero h1 .line span", { yPercent: 110, duration: .9, stagger: .12 }, "-=.3")
      .from(".hero-role", { y: 20, opacity: 0, duration: .6 }, "-=.5")
      .from(".hero-desc", { y: 20, opacity: 0, duration: .6 }, "-=.4")
      .from(".hero-cta .btn", { y: 20, opacity: 0, duration: .5, stagger: .1 }, "-=.4")
      .from(".hero-socials a", { y: 16, opacity: 0, duration: .4, stagger: .06 }, "-=.3")
      .from(".portrait-wrap", { scale: .85, opacity: 0, duration: 1, ease: "expo.out" }, 0.2)
      .from(".float-card", { scale: .6, opacity: 0, duration: .6, stagger: .15, ease: "back.out(2)" }, "-=.5")
      .from(".orbit", { scale: .6, opacity: 0, duration: 1 }, 0.3)
      .from(".nav", { y: -30, opacity: 0, duration: .6 }, 0.1)
      .from(".scroll-hint", { opacity: 0, duration: .6 }, "-=.2");
  };
  const pre = $("#preloader");
  setTimeout(() => pre.classList.add("done"), 5000); // safety net: never trap the visitor behind the loader
  if (prefersReduced) { pre.classList.add("done"); }
  else {
    const letters = $$(".loader-name span");
    gsap.timeline({ onComplete() { pre.classList.add("done"); heroIntro(); } })
      .to(letters, { y: 0, opacity: 1, duration: .6, stagger: .05, ease: "power3.out" })
      .to(".loader-bar i", { width: "100%", duration: .9, ease: "power2.inOut" }, "-=.4")
      .to(letters, { y: -20, opacity: 0, duration: .4, stagger: .03, ease: "power2.in" }, "+=.1");
  }

  /* ---------- scroll animations ---------- */
  if (!prefersReduced) {
    ScrollTrigger.batch(".reveal", { start: "top 88%", onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: "power3.out", overwrite: true }) });
    ScrollTrigger.batch(".reveal-x", { start: "top 88%", onEnter: b => gsap.to(b, { opacity: 1, x: 0, duration: .8, stagger: .1, ease: "power3.out", overwrite: true }) });
    // section headings: split into words
    $$(".section-head h2").forEach(h => {
      const words = h.innerHTML.split(" ").map(w => `<span style="display:inline-block;overflow:hidden;vertical-align:top"><span style="display:inline-block">${w}</span></span>`).join(" ");
      h.innerHTML = words;
      gsap.from(h.querySelectorAll("span > span"), { yPercent: 110, duration: .8, stagger: .06, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 85%" } });
    });
    // counters
    $$("[data-count]").forEach(el => {
      const target = +el.dataset.count, suf = el.dataset.suffix || ""; const o = { v: 0 };
      gsap.to(o, { v: target, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => el.textContent = Math.round(o.v) + suf });
    });
    // skill bars
    $$(".sk .bar i").forEach(b => gsap.to(b, { width: b.dataset.w + "%", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 92%" } }));
    // timeline line
    gsap.to(".timeline .line-fill", { height: "100%", ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: true } });
    // parallax blobs + portrait
    gsap.to(".blob-1", { y: 250, scrollTrigger: { scrub: 1 } });
    gsap.to(".blob-2", { y: -200, scrollTrigger: { scrub: 1 } });
    gsap.to(".portrait-wrap", { y: 80, scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    // float cards bobbing
    $$(".float-card").forEach((f, i) => gsap.to(f, { y: i % 2 ? 10 : -10, duration: 2.4 + i * .3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 }));
  } else {
    $$(".reveal,.reveal-x").forEach(el => { el.style.opacity = 1; el.style.transform = "none"; });
    $$(".sk .bar i").forEach(b => b.style.width = b.dataset.w + "%");
    $$("[data-count]").forEach(el => el.textContent = el.dataset.count + (el.dataset.suffix || ""));
  }

  /* ---------- contact form (mailto fallback) ---------- */
  $("#contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target; const name = f.name.value.trim(), email = f.email.value.trim(), company = f.company.value.trim(), msg = f.message.value.trim();
    const body = `Hello Hamuza,%0D%0A%0D%0A${encodeURIComponent(msg)}%0D%0A%0D%0A— ${encodeURIComponent(name)}${company ? " (" + encodeURIComponent(company) + ")" : ""}%0D%0A${encodeURIComponent(email)}`;
    window.location.href = `mailto:${D.profile.email}?subject=${encodeURIComponent("Portfolio enquiry from " + name)}&body=${body}`;
    $("#form-status").textContent = "Message received. I will get back to you shortly.";
    f.reset();
  });

  $("#year").textContent = new Date().getFullYear();
  if (hasGsap) window.addEventListener("load", () => ScrollTrigger.refresh());
})();
