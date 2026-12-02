/* =====================================================================
   DREAMS GATE ACADEMY — MAIN SCRIPT
   Builds the shared header and footer, applies settings from config.js,
   and displays the lists in content.js. You normally do NOT need to
   edit this file. Edit js/config.js and js/content.js instead.
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var DATA = window.SITE_CONTENT || {};
  var ROOT = document.body.getAttribute("data-root") || "";
  var PAGE = document.body.getAttribute("data-page") || "";

  /* ---------- helpers ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeUrl(url) {
    url = String(url || "").trim();
    if (!url) return "";
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^[a-z0-9_\-./#?=&%]+$/i.test(url) && !/^\/\//.test(url)) return ROOT + url.replace(/^\//, "");
    return "";
  }
  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return esc(iso);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var ICONS = {
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8ZM9.7 15.1V8.9L15.5 12l-5.8 3.1Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2.2c-2.7 0-3 0-4 .1C4.3 2.4 2.4 4.3 2.3 8c-.1 1-.1 1.3-.1 4s0 3 .1 4c.1 3.7 2 5.6 5.7 5.7 1 .1 1.3.1 4 .1s3 0 4-.1c3.7-.1 5.6-2 5.7-5.7.1-1 .1-1.3.1-4s0-3-.1-4c-.1-3.7-2-5.6-5.7-5.7-1-.1-1.3-.1-4-.1Zm0 1.8c2.6 0 2.9 0 4 .1 2.6.1 3.8 1.4 3.9 3.9.1 1 .1 1.3.1 3.9s0 2.9-.1 3.9c-.1 2.6-1.3 3.8-3.9 3.9-1 .1-1.3.1-4 .1s-2.9 0-3.9-.1c-2.6-.1-3.8-1.3-3.9-3.9-.1-1-.1-1.3-.1-3.9s0-2.9.1-3.9C4.3 5.5 5.5 4.2 8.1 4.1c1-.1 1.3-.1 3.9-.1Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21.9v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.6V4.5a22 22 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.3H7.6v3.1h2.7v8h3.2Z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 4.2 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.3-.5-1.8-1.4-1.6ZM9.6 14.4l8.9-5.6c.4-.3.8-.1.5.2l-7.4 6.7-.3 3-1.7-4.3Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.5h-4v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6v5h-4v-11Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.5-.3ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.7L.1 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.5-8.4Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>',
    play: '<svg viewBox="0 0 68 48" aria-hidden="true"><path fill="#f00" d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.2 34 .2 34 .2s-21.3 0-26.5 1.5a8.5 8.5 0 0 0-6 6C0 13 0 24 0 24s0 11 1.5 16.3a8.5 8.5 0 0 0 6 6C12.7 47.8 34 47.8 34 47.8s21.3 0 26.5-1.5a8.5 8.5 0 0 0 6-6C68 35 68 24 68 24s0-11-1.5-16.3Z"/><path fill="#fff" d="M27 34V14l18 10-18 10Z"/></svg>'
  };

  /* ---------- 1. Header & navigation ---------- */
  var NAV = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "about.html", label: "About Us", short: "About", key: "about" },
    { href: "courses.html", label: "Courses", key: "courses" },
    { href: "gate-preparation.html", label: "GATE Preparation", short: "GATE", key: "gate" },
    { href: "bhel-psu.html", label: "PSU & BHEL Preparation", short: "PSU & BHEL", key: "psu" },
    { href: "higher-education.html", label: "Higher Education Guidance", short: "Higher Education", key: "higher" },
    { href: "study-materials.html", label: "Study Materials", short: "Materials", key: "materials" },
    { href: "youtube.html", label: "YouTube", key: "youtube" },
    { href: "blog.html", label: "Blog", key: "blog" },
    { href: "contact.html", label: "Contact Us", key: "contact", cta: true }
  ];

  function logoMarkup() {
    if (CFG.logoImage) {
      return '<img class="brand__img" src="' + esc(safeUrl(CFG.logoImage)) + '" alt="' + esc(CFG.academyName) + ' logo" width="52" height="52">' +
        '<span class="brand__text"><span class="brand__name">DREAMS GATE <span>ACADEMY</span></span>' +
        '<span class="brand__tag">' + esc(CFG.tagline || "") + '</span></span>';
    }
    return '<span class="brand__mark" aria-hidden="true">DG</span>' +
      '<span class="brand__text"><span class="brand__name">DREAMS GATE <span>ACADEMY</span></span>' +
      '<span class="brand__tag">' + esc(CFG.tagline || "") + '</span></span>';
  }

  function buildHeader() {
    var host = $("#site-header");
    if (!host) return;
    var links = NAV.map(function (n) {
      var cur = n.key === PAGE ? ' aria-current="page"' : "";
      return '<li><a class="nav__link' + (n.cta ? " nav__link--cta" : "") + '" href="' + ROOT + n.href + '"' + cur + ">" + (n.short ? '<span class="nav__full">' + esc(n.label) + '</span><span class="nav__short">' + esc(n.short) + "</span>" : esc(n.label)) + "</a></li>";
    }).join("");
    host.innerHTML =
      '<a class="skip-link" href="#main">Skip to main content</a>' +
      '<header class="site-header">' +
        '<div class="container site-header__inner">' +
          '<a class="brand" href="' + ROOT + 'index.html" aria-label="' + esc(CFG.academyName) + ' – Home">' + logoMarkup() + "</a>" +
          '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">' +
            '<span class="nav-toggle__open">' + ICONS.menu + '</span><span class="nav-toggle__close">' + ICONS.close + '</span>' +
            '<span class="sr-only">Menu</span></button>' +
          '<nav id="primary-nav" class="nav" aria-label="Main navigation"><ul class="nav__list">' + links + "</ul></nav>" +
        "</div>" +
      "</header>";

    var toggle = $(".nav-toggle", host);
    var nav = $("#primary-nav", host);
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.click(); toggle.focus();
      }
    });
    var header = $(".site-header", host);
    window.addEventListener("scroll", function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  /* ---------- 2. Footer ---------- */
  function socialLinks() {
    var list = [
      ["youtube", CFG.youtubeChannelUrl, "YouTube"],
      ["instagram", CFG.instagramUrl, "Instagram"],
      ["facebook", CFG.facebookUrl, "Facebook"],
      ["telegram", CFG.telegramUrl, "Telegram"],
      ["whatsapp", CFG.whatsappChannelUrl, "WhatsApp group"],
      ["linkedin", CFG.linkedinUrl, "LinkedIn"]
    ].filter(function (s) { return safeUrl(s[1]); });
    if (!list.length) return '<p class="footer__muted">Social media links will be added soon.</p>';
    return '<ul class="social">' + list.map(function (s) {
      return '<li><a href="' + esc(safeUrl(s[1])) + '" target="_blank" rel="noopener" aria-label="' + s[2] + '">' + ICONS[s[0]] + "</a></li>";
    }).join("") + "</ul>";
  }

  function buildFooter() {
    var host = $("#site-footer");
    if (!host) return;
    var year = new Date().getFullYear();
    var contactBits = [];
    contactBits.push("<li><strong>Email:</strong> " + (CFG.email ? '<a href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + "</a>" : '<span class="ph">To be added</span>') + "</li>");
    contactBits.push("<li><strong>WhatsApp:</strong> " + (CFG.whatsappNumber ? '<a href="' + waLink() + '" target="_blank" rel="noopener">' + esc(CFG.phoneDisplay || ("+" + CFG.whatsappNumber)) + "</a>" : '<span class="ph">To be added</span>') + "</li>");
    contactBits.push("<li><strong>Address:</strong> " + (CFG.address ? esc(CFG.address) : '<span class="ph">To be added</span>') + "</li>");

    host.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container footer__grid">' +
          '<div class="footer__brand">' +
            '<a class="brand brand--light" href="' + ROOT + 'index.html">' + logoMarkup() + "</a>" +
            "<p>An educational guidance and competitive examination preparation platform for students in Tamil Nadu, with an India-wide outlook.</p>" +
            socialLinks() +
          "</div>" +
          '<div><h2 class="footer__title">Programmes</h2><ul class="footer__links">' +
            '<li><a href="' + ROOT + 'gate-preparation.html">GATE EE, EC &amp; IN Preparation</a></li>' +
            '<li><a href="' + ROOT + 'bhel-psu.html">PSU &amp; BHEL Preparation</a></li>' +
            '<li><a href="' + ROOT + 'courses.html#government">TNPSC &amp; RRB JE Guidance</a></li>' +
            '<li><a href="' + ROOT + 'higher-education.html">Higher Education Guidance</a></li>' +
          "</ul></div>" +
          '<div><h2 class="footer__title">Resources</h2><ul class="footer__links">' +
            '<li><a href="' + ROOT + 'study-materials.html">Study Materials</a></li>' +
            '<li><a href="' + ROOT + 'youtube.html">YouTube Lessons</a></li>' +
            '<li><a href="' + ROOT + 'blog.html">Blog &amp; Updates</a></li>' +
            '<li><a href="' + ROOT + 'about.html">About Us</a></li>' +
            '<li><a href="' + ROOT + 'privacy.html">Privacy Policy</a></li>' +
          "</ul></div>" +
          '<div><h2 class="footer__title">Contact</h2><ul class="footer__contact">' + contactBits.join("") + "</ul>" +
            '<a class="btn btn--teal btn--sm" href="' + ROOT + 'contact.html">Send an enquiry</a></div>' +
        "</div>" +
        '<div class="footer__bottom"><div class="container footer__bottom-inner">' +
          "<p>&copy; " + year + " " + esc(CFG.academyName) + ". All rights reserved.</p>" +
          "<p>" + esc(CFG.tagline || "") + "</p>" +
        "</div></div>" +
      "</footer>";
  }

  /* ---------- 3. Config-driven links & text ---------- */
  function waLink(msg) {
    var num = String(CFG.whatsappNumber || "").replace(/\D/g, "");
    if (!num) return "";
    var text = msg || ("Hello " + (CFG.academyName || "") + ", I would like to know more about your courses.");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(text);
  }

  function toast(msg) {
    var t = $(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("is-visible"); }, 3200);
  }

  function applyConfig() {
    var map = {
      youtube: CFG.youtubeChannelUrl,
      instagram: CFG.instagramUrl,
      facebook: CFG.facebookUrl,
      telegram: CFG.telegramUrl,
      whatsappChannel: CFG.whatsappChannelUrl,
      linkedin: CFG.linkedinUrl,
      registration: CFG.registrationFormUrl,
      email: CFG.email ? "mailto:" + CFG.email : "",
      whatsapp: waLink()
    };
    var pendingMsg = {
      youtube: "The YouTube channel link will be added soon.",
      whatsapp: "The WhatsApp number will be added soon. Please use the enquiry form.",
      email: "The email address will be added soon. Please use the enquiry form.",
      registration: "Online registration will open soon. Please send an enquiry."
    };
    $all("[data-cfg-link]").forEach(function (el) {
      var key = el.getAttribute("data-cfg-link");
      var url = key === "whatsapp" || key === "email" ? map[key] : safeUrl(map[key]);
      if (url) {
        el.setAttribute("href", url);
        if (/^https?:/.test(url)) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
      } else {
        el.setAttribute("href", "#");
        el.classList.add("is-pending");
        el.setAttribute("title", "Link coming soon");
        el.addEventListener("click", function (e) {
          e.preventDefault();
          toast(pendingMsg[key] || "This link will be added soon.");
        });
      }
    });
    $all("[data-cfg-text]").forEach(function (el) {
      var key = el.getAttribute("data-cfg-text");
      var val = CFG[key];
      if (key === "whatsappNumber" && val) val = CFG.phoneDisplay || "+" + val;
      if (val) { el.textContent = val; el.classList.remove("ph"); }
    });

    if (CFG.whatsappNumber && PAGE !== "contact") {
      var a = document.createElement("a");
      a.className = "wa-float";
      a.href = waLink(); a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", "Chat with us on WhatsApp");
      a.innerHTML = ICONS.whatsapp;
      document.body.appendChild(a);
    }
  }

  /* ---------- 4. Announcements ---------- */
  function renderAnnouncements() {
    var host = $("#announcements");
    if (!host) return;
    var items = (DATA.announcements || []).slice();
    var limit = parseInt(host.getAttribute("data-limit"), 10) || items.length;
    if (!items.length) { host.innerHTML = '<p class="empty">No announcements at the moment.</p>'; return; }
    host.innerHTML = items.slice(0, limit).map(function (a) {
      var src = safeUrl(a.source);
      return '<article class="notice' + (a.important ? " notice--important" : "") + (a.placeholder ? " notice--placeholder" : "") + '">' +
        '<div class="notice__meta"><span class="chip">' + esc(a.category) + "</span>" +
          (a.placeholder ? '<span class="chip chip--ghost">Placeholder</span>' : "") +
          (a.date ? '<time datetime="' + esc(a.date) + '">' + formatDate(a.date) + "</time>" : "") + "</div>" +
        '<h3 class="notice__title">' + esc(a.title) + "</h3>" +
        '<p class="notice__text">' + esc(a.text) + "</p>" +
        (src ? '<a class="notice__src" href="' + esc(src) + '" target="_blank" rel="noopener">Official source &rarr;</a>' : "") +
        "</article>";
    }).join("");
  }

  /* ---------- 5. YouTube: videos, playlists, Shorts ---------- */
  // Accepts a full YouTube link or a bare ID; returns { video, list }
  function ytParse(item) {
    var raw = String((item && (item.url || item.id)) || "").trim();
    var out = { video: "", list: "" };
    if (!raw) return out;
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) { out.video = raw; return out; }
    if (/^(PL|UU|OL|FL)[A-Za-z0-9_-]{10,}$/.test(raw)) { out.list = raw; return out; }
    var m = raw.match(/[?&]list=([A-Za-z0-9_-]+)/); if (m) out.list = m[1];
    m = raw.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/); if (m) out.video = m[1];
    return out;
  }
  function ytEmbed(path) { return "https://www.youtube-nocookie.com/embed/" + path; }
  function channelTab(tab) {
    var base = safeUrl(CFG.youtubeChannelUrl);
    return base ? base.replace(/\/+$/, "") + "/" + tab : "";
  }
  function uploadsList() {
    var id = String(CFG.youtubeChannelId || "");
    return /^UC[A-Za-z0-9_-]{22}$/.test(id) ? "UU" + id.slice(2) : "";
  }
  function facade(id, title, cls) {
    return '<button class="video-card__frame' + (cls || "") + '" type="button" data-yt="' + esc(id) + '" aria-label="Play video: ' + esc(title || "YouTube video") + '">' +
      '<img src="https://i.ytimg.com/vi/' + esc(id) + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">' +
      '<span class="video-card__play">' + ICONS.play + "</span></button>";
  }
  function bindFacades(host) {
    $all("[data-yt]", host).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = ytEmbed(btn.getAttribute("data-yt") + "?autoplay=1&rel=0");
        f.title = btn.getAttribute("aria-label").replace("Play video: ", "");
        f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        f.allowFullscreen = true;
        if (btn.classList.contains("is-short")) f.className = "is-short";
        btn.replaceWith(f);
      });
    });
  }
  function listFrame(listId, title) {
    return '<iframe src="' + ytEmbed("videoseries?list=" + esc(listId) + "&rel=0") + '" title="' + esc(title) +
      '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
  }

  function renderLatest() {
    $all("[data-yt-latest]").forEach(function (host) {
      var list = uploadsList();
      if (!list) { host.hidden = true; return; }
      host.innerHTML = '<div class="yt-latest__player">' + listFrame(list, "Latest videos from " + (CFG.youtubeChannelName || "our channel")) + "</div>";
    });
  }

  function renderVideos() {
    $all("[data-videos]").forEach(function (host) {
      var limit = parseInt(host.getAttribute("data-limit"), 10) || 99;
      var vids = (DATA.videos || []).map(function (v) { return { v: v, p: ytParse(v) }; }).filter(function (x) { return x.p.video; });
      if (!vids.length) {
        // Nothing featured yet: show the channel's newest uploads automatically
        var list = uploadsList();
        if (list && host.hasAttribute("data-fallback-latest")) {
          host.classList.add("video-grid--single");
          host.innerHTML = '<div class="yt-latest__player">' + listFrame(list, "Latest videos") + "</div>";
        } else {
          host.hidden = true;
        }
        return;
      }
      host.innerHTML = vids.slice(0, limit).map(function (x) {
        return '<div class="video-card">' + facade(x.p.video, x.v.title) +
          (x.v.category ? '<span class="chip chip--sm">' + esc(x.v.category) + "</span>" : "") +
          '<p class="video-card__title">' + esc(x.v.title) + "</p></div>";
      }).join("");
      bindFacades(host);
    });
  }

  function emptyLink(tab, text) {
    var url = channelTab(tab);
    return '<p class="empty">' + text + (url ? ' <a href="' + esc(url) + '" target="_blank" rel="noopener">Open on YouTube &rarr;</a>' : "") + "</p>";
  }

  function renderPlaylists() {
    var host = $("#playlist-grid");
    if (!host) return;
    var items = (DATA.playlists || []).map(function (p) { return { p: p, id: ytParse(p).list }; }).filter(function (x) { return x.id; });
    if (!items.length) { host.innerHTML = emptyLink("playlists", "Browse all our playlists on the channel."); return; }
    host.innerHTML = items.map(function (x) {
      return '<article class="playlist-card"><div class="yt-latest__player">' + listFrame(x.id, x.p.title) + "</div>" +
        '<div class="playlist-card__body"><h3>' + esc(x.p.title) + "</h3>" +
        (x.p.description ? "<p>" + esc(x.p.description) + "</p>" : "") +
        '<a class="link-arrow" href="https://www.youtube.com/playlist?list=' + esc(x.id) + '" target="_blank" rel="noopener">Open playlist on YouTube</a></div></article>';
    }).join("");
  }

  function renderShorts() {
    var host = $("#shorts-grid");
    if (!host) return;
    var items = (DATA.shorts || []).map(function (s) { return { s: s, id: ytParse(s).video }; }).filter(function (x) { return x.id; });
    if (!items.length) { host.innerHTML = emptyLink("shorts", "Watch our latest Shorts on the channel."); host.classList.add("shorts-grid--empty"); return; }
    host.innerHTML = items.map(function (x) {
      return '<div class="short-card">' + facade(x.id, x.s.title, " is-short") +
        (x.s.title ? '<p class="video-card__title">' + esc(x.s.title) + "</p>" : "") + "</div>";
    }).join("");
    bindFacades(host);
  }

  function channelTabLinks() {
    $all("[data-yt-tab]").forEach(function (a) {
      var url = channelTab(a.getAttribute("data-yt-tab"));
      if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } else { a.hidden = true; }
    });
  }

  /* ---------- 6. Books / study materials ---------- */
  function generatedCover(b) {
    return '<div class="book__cover book__cover--gen" aria-hidden="true"><span class="book__brand">DREAMS GATE ACADEMY</span>' +
      '<span class="book__cover-title">' + esc(b.title) + '</span><span class="book__line"></span></div>';
  }
  function renderBooks() {
    var host = $("#book-grid");
    if (!host) return;
    var books = DATA.books || [];
    if (!books.length) { host.innerHTML = '<p class="empty">Publications will be listed here soon.</p>'; return; }
    host.innerHTML = books.map(function (b) {
      var cover = safeUrl(b.cover);
      var sample = safeUrl(b.sampleUrl);
      var buy = safeUrl(b.purchaseUrl);
      var courseParam = encodeURIComponent("Study material: " + b.title);
      return '<article class="book">' +
        (cover ? '<img class="book__cover" src="' + esc(cover) + '" alt="Cover of ' + esc(b.title) + '" loading="lazy">' : generatedCover(b)) +
        '<div class="book__body">' +
          '<div class="book__meta"><span class="chip chip--sm">' + esc(b.category) + "</span>" +
            '<span class="chip chip--sm chip--status">' + esc(b.status || "Coming soon") + "</span></div>" +
          "<h3>" + esc(b.title) + "</h3><p>" + esc(b.description) + "</p>" +
          '<div class="book__actions">' +
            (sample ? '<a class="btn btn--outline btn--sm" href="' + esc(sample) + '" target="_blank" rel="noopener">View sample pages</a>' :
                      '<span class="btn btn--outline btn--sm is-disabled" aria-disabled="true">Sample coming soon</span>') +
            (buy ? '<a class="btn btn--orange btn--sm" href="' + esc(buy) + '" target="_blank" rel="noopener">Buy now</a>' :
                   '<span class="btn btn--ghost btn--sm is-disabled" aria-disabled="true">Purchase link coming soon</span>') +
            '<a class="btn btn--teal btn--sm" href="' + ROOT + "contact.html?course=" + courseParam + '#enquiry">Enquire</a>' +
          "</div>" +
          '<p class="book__copy">&copy; ' + esc(CFG.academyName) + ". All rights reserved.</p>" +
        "</div></article>";
    }).join("");
  }

  /* ---------- 7. Blog ---------- */
  function renderBlog() {
    var host = $("#blog-grid");
    if (!host) return;
    var posts = (DATA.blogPosts || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
    var limit = parseInt(host.getAttribute("data-limit"), 10) || posts.length;
    function draw(filter) {
      var list = posts.filter(function (p) { return !filter || filter === "All" || p.category === filter; }).slice(0, limit);
      if (!list.length) { host.innerHTML = '<p class="empty">No articles in this category yet. Please check back soon.</p>'; return; }
      host.innerHTML = list.map(function (p) {
        var url = safeUrl(p.url), src = safeUrl(p.sourceUrl);
        return '<article class="post-card">' +
          '<div class="post-card__meta"><span class="chip chip--sm">' + esc(p.category) + "</span>" +
            (p.date ? '<time datetime="' + esc(p.date) + '">' + formatDate(p.date) + "</time>" : "") + "</div>" +
          '<h3><a href="' + esc(url) + '">' + esc(p.title) + "</a></h3>" +
          "<p>" + esc(p.summary) + "</p>" +
          '<div class="post-card__foot"><a class="link-arrow" href="' + esc(url) + '">Read article</a>' +
          (src ? '<a class="post-card__src" href="' + esc(src) + '" target="_blank" rel="noopener">Official source</a>' : "") +
          "</div></article>";
      }).join("");
    }
    draw();
    var filters = $("#blog-filters");
    if (filters) {
      filters.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-filter]");
        if (!b) return;
        $all("button", filters).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        draw(b.getAttribute("data-filter"));
      });
    }
  }

  /* ---------- 8. Tabs (Higher Education page) ---------- */
  function initTabs() {
    $all("[data-tabs]").forEach(function (group) {
      var tabs = $all('[role="tab"]', group);
      function select(tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { select(t); });
        t.addEventListener("keydown", function (e) {
          var k = e.key, n = null;
          if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
          if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
          if (k === "Home") n = tabs[0];
          if (k === "End") n = tabs[tabs.length - 1];
          if (n) { e.preventDefault(); select(n, true); }
        });
      });
      var hash = location.hash.replace("#", "");
      var initial = tabs.filter(function (t) { return t.getAttribute("aria-controls") === hash; })[0] || tabs[0];
      if (initial) select(initial);
    });
  }

  /* ---------- 9. Enquiry form (Google Forms) ---------- */
  function initEnquiryForm() {
    var form = $("#enquiry-form");
    if (!form) return;
    var status = $("#form-status");
    var gf = CFG.googleForm || {};
    var fieldMap = gf.fields || {};
    var connected = /^https:\/\/docs\.google\.com\/forms\/.+\/formResponse$/.test(gf.formActionUrl || "") &&
      ["name", "email", "mobile", "message"].every(function (k) { return /^entry\.\d+$/.test(fieldMap[k] || ""); });

    var params = new URLSearchParams(location.search);
    var pre = params.get("course");
    if (pre) {
      var sel = form.elements.course, matched = false;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === pre) { sel.selectedIndex = i; matched = true; }
      }
      if (!matched) {
        var opt = document.createElement("option");
        opt.value = pre; opt.textContent = pre; opt.selected = true;
        sel.appendChild(opt);
      }
    }

    if (!connected && window.console) {
      console.info("Enquiry form: Google Form not connected yet - enquiries are sent by WhatsApp/email. See README.md.");
    }

    function setError(input, msg) {
      var holder = input.closest(".field");
      var err = holder && $(".field__error", holder);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
    }
    function validate() {
      var ok = true, first = null;
      var f = form.elements;
      var checks = [
        [f.name, f.name.value.trim().length >= 2, "Please enter your name."],
        [f.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()), "Please enter a valid email address."],
        [f.mobile, /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(f.mobile.value.replace(/[\s-]/g, "")), "Please enter a valid 10-digit Indian mobile number."],
        [f.district, !!f.district.value, "Please select your district."],
        [f.qualification, !!f.qualification.value, "Please select your qualification."],
        [f.course, !!f.course.value, "Please select a course or topic."],
        [f.consent, f.consent.checked, "Please confirm that you have read the privacy notice."]
      ];
      checks.forEach(function (c) {
        setError(c[0], c[1] ? "" : c[2]);
        if (!c[1]) { ok = false; if (!first) first = c[0]; }
      });
      if (first) first.focus();
      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.elements.website && form.elements.website.value) return; // spam trap
      if (!validate()) return;
      if (!connected) {
        // No Google Form yet: send the enquiry by WhatsApp (or email) with all details filled in
        var f = form.elements;
        var lines = [
          "New enquiry – " + (CFG.academyName || ""),
          "Name: " + f.name.value.trim(),
          "Email: " + f.email.value.trim(),
          "Mobile: " + f.mobile.value.trim(),
          "District: " + f.district.value,
          "Qualification: " + f.qualification.value,
          "Interested course: " + f.course.value
        ];
        if (f.message.value.trim()) lines.push("Message: " + f.message.value.trim());
        var text = lines.join("\n");
        var target = CFG.whatsappNumber ? waLink(text) :
          CFG.email ? "mailto:" + CFG.email + "?subject=" + encodeURIComponent("Enquiry – " + f.course.value) + "&body=" + encodeURIComponent(text) : "";
        status.className = "form-status form-status--ok";
        if (target) {
          status.innerHTML = 'Almost done! ' + (CFG.whatsappNumber ? "WhatsApp" : "Your email app") +
            ' will open with your enquiry filled in — just press <strong>Send</strong>. If it does not open, <a href="' + esc(target) + '" target="_blank" rel="noopener">tap here</a>.';
          window.open(target, "_blank", "noopener");
        } else {
          status.className = "form-status form-status--warn";
          status.textContent = "Online enquiries will open soon. Please try again later.";
        }
        return;
      }
      var data = new FormData();
      Object.keys(fieldMap).forEach(function (k) {
        if (fieldMap[k] && form.elements[k]) data.append(fieldMap[k], form.elements[k].value.trim());
      });
      var btn = $('button[type="submit"]', form);
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(gf.formActionUrl, { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          form.reset();
          status.className = "form-status form-status--ok";
          status.textContent = "Thank you! Your enquiry has been sent. We will contact you soon.";
        })
        .catch(function () {
          status.className = "form-status form-status--warn";
          status.textContent = "Sorry, the enquiry could not be sent. Please check your internet connection and try again.";
        })
        .then(function () { btn.disabled = false; btn.textContent = "Send enquiry"; status.focus(); });
    });
  }

  /* ---------- 10. Small extras ---------- */
  function extras() {
    $all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    // Mark external links in main content
    $all('main a[href^="http"]').forEach(function (a) {
      if (!a.target) { a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  buildHeader();
  buildFooter();
  applyConfig();
  renderAnnouncements();
  renderLatest();
  renderVideos();
  renderPlaylists();
  renderShorts();
  channelTabLinks();
  renderBooks();
  renderBlog();
  initTabs();
  initEnquiryForm();
  extras();
})();
