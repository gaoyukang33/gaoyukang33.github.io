/* ---------------------------------------------------------------------------
   Lightweight interactions for the local personal website.
   No build step and no external JS dependencies.
   --------------------------------------------------------------------------- */
(function () {
  "use strict";

  const root = document.documentElement;
  const themeOrder = ["system", "light", "dark"];
  const colorScheme = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  function readThemeSetting() {
    try {
      const stored = localStorage.getItem("theme");
      return themeOrder.includes(stored) ? stored : "system";
    } catch (error) {
      return "system";
    }
  }

  function computedTheme(setting) {
    if (setting === "dark") {
      return "dark";
    }
    if (setting === "light") {
      return "light";
    }
    return colorScheme && colorScheme.matches ? "dark" : "light";
  }

  function applyTheme(setting, persist) {
    const next = themeOrder.includes(setting) ? setting : "system";
    const resolved = computedTheme(next);

    root.setAttribute("data-theme-setting", next);
    root.setAttribute("data-theme", resolved);

    if (persist) {
      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        /* Local storage can be unavailable in private or file:// contexts. */
      }
    }

    const toggle = document.getElementById("light-toggle");
    if (toggle) {
      toggle.setAttribute("aria-label", "Change theme (current: " + next + ")");
      toggle.setAttribute("title", "Theme: " + next);
    }
  }

  function initTheme() {
    applyTheme(readThemeSetting(), false);

    const toggle = document.getElementById("light-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const current = readThemeSetting();
        const next = themeOrder[(themeOrder.indexOf(current) + 1) % themeOrder.length];
        applyTheme(next, true);
      });
    }

    if (colorScheme) {
      const handleSchemeChange = function () {
        if (readThemeSetting() === "system") {
          applyTheme("system", false);
        }
      };
      if (typeof colorScheme.addEventListener === "function") {
        colorScheme.addEventListener("change", handleSchemeChange);
      } else if (typeof colorScheme.addListener === "function") {
        colorScheme.addListener(handleSchemeChange);
      }
    }
  }

  /* -------------------------------------------------------------------------
     Search
     ------------------------------------------------------------------------- */
  const searchIndex = [
    {
      label: "Page",
      title: "About Yukang Gao",
      href: "index.html",
      snippet: "Second-year MPhil student at HKUST(GZ) in the Humanoid Computing Lab (HCL), supervised by Renjing Xu, and a research intern at Noitom Robotics.",
      keywords: "about bio research interests hkust guangzhou education mphil noitom intern hcl humanoid computing lab"
    },
    {
      label: "Page",
      title: "Publications",
      href: "publications.html",
      snippet: "InterWeave, HandQuery, PFM-HR, PDF-HR, UMR, and IKMR.",
      keywords: "papers publications research pdf-hr pfm-hr interweave handquery umr ikmr"
    },
    {
      label: "Page",
      title: "News",
      href: "news.html",
      snippet: "Recent papers, datasets, and project updates.",
      keywords: "news updates blog announcements"
    },
    {
      label: "Paper",
      title: "PDF-HR: Pose Distance Fields for Humanoid Robots",
      href: "publications.html#gu2026pdfhr",
      snippet: "NeurIPS 2026 · A differentiable pose prior for humanoid motion.",
      keywords: "pdf-hr pose distance fields humanoid robots neurips motion prior"
    },
    {
      label: "Paper",
      title: "PFM-HR: Pose Flow Matching for Humanoid Robots",
      href: "publications.html#gao2026pfmhr",
      snippet: "AAAI 2027 · A reusable flow-matching prior with the Pose Geometry Score.",
      keywords: "pfm-hr pose flow matching humanoid robots aaai pose geometry score"
    },
    {
      label: "Paper",
      title: "InterWeave: Human–Object Interactions in 3D Scenes",
      href: "publications.html#gao2026interweave",
      snippet: "arXiv 2026 · Hierarchical motion and contact generation with articulated hands.",
      keywords: "interweave human object interaction 3d scenes hos i contact generation dataset"
    },
    {
      label: "Paper",
      title: "HandQuery: Dense Vertex Queries for Multi-View 4D Hand Reconstruction",
      href: "publications.html#gu2026handquery",
      snippet: "arXiv 2026 · Dense 4D hand reconstruction from multi-view videos.",
      keywords: "handquery hand reconstruction 4d hand multi-view dense vertex queries mano"
    },
    {
      label: "Paper",
      title: "UMR: Unified Motion Retargeting for Humanoids",
      href: "publications.html#cao2026umr",
      snippet: "arXiv 2026 · Learned point cloud correspondence for motion retargeting.",
      keywords: "umr unified motion retargeting humanoids point cloud correspondence"
    },
    {
      label: "Paper",
      title: "IKMR: Human Motion as Humanoid Robot Data",
      href: "publications.html#chen2026ikmr",
      snippet: "RSS 2026 Workshop RoboData · Scalable neural motion retargeting.",
      keywords: "ikmr implicit kinodynamic motion retargeting human motion humanoid data"
    },
    {
      label: "News",
      title: "InterWeave paper, dataset, and project page released",
      href: "news.html#news-interweave",
      snippet: "Dec 2026 · Paper, dataset, and project page are available.",
      keywords: "interweave arxiv dataset huggingface project"
    },
    {
      label: "News",
      title: "PFM-HR accepted to AAAI 2027",
      href: "news.html#news-pfmhr",
      snippet: "Nov 2026 · Pose Flow Matching for Humanoid Robots.",
      keywords: "pfm-hr aaai 2027 accepted"
    },
    {
      label: "News",
      title: "PDF-HR accepted to NeurIPS 2026",
      href: "news.html#news-pdfhr",
      snippet: "Sep 2026 · Pose Distance Fields for Humanoid Robots.",
      keywords: "pdf-hr neurips 2026 accepted"
    },
    {
      label: "News",
      title: "IKMR at RSS 2026 Workshop RoboData",
      href: "news.html#news-ikmr",
      snippet: "Jun 2026 · Human Motion as Humanoid Robot Data.",
      keywords: "ikmr rss 2026 workshop robodata"
    },
    {
      label: "Section",
      title: "Selected Publications",
      href: "index.html#selected-publications",
      snippet: "Selected papers on humanoid motion, hands, and interaction.",
      keywords: "selected publications papers humanoid interaction"
    },
    {
      label: "Section",
      title: "Internship Experience",
      href: "index.html#internship",
      snippet: "Research experience at Noitom Robotics and Westlake University (OCSL), spanning HOSI generation and silicon photonic integrated circuits.",
      keywords: "internship experience noitom robotics westlake university ocs lab silicon photonics integrated circuits research assistant ra research intern hosi human-object-scene interaction generation"
    },
    {
      label: "Section",
      title: "Education",
      href: "index.html#education",
      snippet: "HKUST (Guangzhou) and Harbin Institute of Technology.",
      keywords: "education hkust hit harbin master bachelor"
    }
  ];

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function initSearch() {
    const modal = document.getElementById("search-modal");
    const toggle = document.getElementById("search-toggle");
    if (!modal || !toggle) {
      return;
    }

    const input = document.getElementById("search-input");
    const resultsEl = document.getElementById("search-results");
    const emptyEl = document.getElementById("search-empty");
    const closeButton = modal.querySelector(".search-close");
    let lastFocus = null;
    let activeIndex = -1;
    let currentResults = [];

    function getMatches(query) {
      const terms = normalize(query).split(" ").filter(Boolean);
      if (!terms.length) {
        return searchIndex.slice(0, 6);
      }

      return searchIndex
        .map(function (item, order) {
          const title = normalize(item.title);
          const haystack = normalize(
            [item.title, item.snippet, item.keywords, item.label].join(" ")
          );
          if (!terms.every(function (term) { return haystack.includes(term); })) {
            return null;
          }

          let score = 3;
          if (title === normalize(query)) {
            score = 0;
          } else if (title.startsWith(normalize(query))) {
            score = 1;
          } else if (title.includes(normalize(query))) {
            score = 2;
          }
          return { item: item, order: order, score: score };
        })
        .filter(Boolean)
        .sort(function (a, b) {
          return a.score - b.score || a.order - b.order;
        })
        .slice(0, 10)
        .map(function (entry) { return entry.item; });
    }

    function setActive(index) {
      const links = resultsEl.querySelectorAll(".search-result");
      if (!links.length) {
        activeIndex = -1;
        return;
      }
      activeIndex = (index + links.length) % links.length;
      links.forEach(function (link, i) {
        link.classList.toggle("active", i === activeIndex);
      });
      const active = links[activeIndex];
      if (active && typeof active.scrollIntoView === "function") {
        active.scrollIntoView({ block: "nearest" });
      }
    }

    function renderResults(query) {
      currentResults = getMatches(query);
      activeIndex = -1;
      resultsEl.innerHTML = "";

      if (!currentResults.length) {
        emptyEl.hidden = false;
        return;
      }

      emptyEl.hidden = true;
      currentResults.forEach(function (item, index) {
        const link = document.createElement("a");
        link.className = "search-result";
        link.href = item.href;
        link.dataset.index = String(index);

        const mark = document.createElement("span");
        mark.className = "search-result-mark";
        mark.textContent = item.label;

        const copy = document.createElement("span");
        copy.className = "search-result-copy";

        const title = document.createElement("span");
        title.className = "search-result-title";
        title.textContent = item.title;

        const snippet = document.createElement("span");
        snippet.className = "search-result-snippet";
        snippet.textContent = item.snippet;

        copy.appendChild(title);
        copy.appendChild(snippet);
        link.appendChild(mark);
        link.appendChild(copy);
        link.addEventListener("click", closeSearch);
        resultsEl.appendChild(link);
      });

      setActive(0);
    }

    function openSearch() {
      lastFocus = document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("search-open");
      input.value = "";
      renderResults("");
      window.setTimeout(function () { input.focus(); }, 0);
      toggle.setAttribute("aria-expanded", "true");
    }

    function closeSearch() {
      if (!modal.classList.contains("is-open")) {
        return;
      }
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("search-open");
      toggle.setAttribute("aria-expanded", "false");
      if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus();
      }
    }

    toggle.addEventListener("click", openSearch);
    if (closeButton) {
      closeButton.addEventListener("click", closeSearch);
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeSearch();
      }
    });

    input.addEventListener("input", function () {
      renderResults(input.value);
    });

    document.addEventListener("keydown", function (event) {
      const isOpen = modal.classList.contains("is-open");
      const commandKey = event.metaKey || event.ctrlKey;

      if (commandKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) {
          closeSearch();
        } else {
          openSearch();
        }
        return;
      }

      if (!isOpen) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeSearch();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive(activeIndex + 1);
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive(activeIndex - 1);
        return;
      }

      if (event.key === "Enter" && activeIndex >= 0 && currentResults[activeIndex]) {
        event.preventDefault();
        const destination = currentResults[activeIndex].href;
        closeSearch();
        window.location.href = destination;
        return;
      }

      if (event.key === "Tab") {
        const focusable = Array.from(
          modal.querySelectorAll("button, [href], input, [tabindex]:not([tabindex='-1'])")
        ).filter(function (el) {
          return !el.disabled && el.offsetParent !== null;
        });
        if (!focusable.length) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* -------------------------------------------------------------------------
     Publication abstract toggles, mobile navigation, filter, and chrome
     ------------------------------------------------------------------------- */
  function initAbstracts() {
    document.querySelectorAll(".publications a.abstract").forEach(function (button) {
      function toggleAbstract() {
        const container = button.closest("li");
        const target = container && container.querySelector(".abstract.hidden");
        if (!target) {
          return;
        }
        const open = target.classList.toggle("open");
        button.setAttribute("aria-expanded", open ? "true" : "false");
      }

      button.addEventListener("click", function (event) {
        event.preventDefault();
        toggleAbstract();
      });

      button.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleAbstract();
        }
      });
    });
  }

  function initMobileNav() {
    const toggler = document.querySelector(".navbar-toggler");
    const nav = document.getElementById("navbarNav");
    if (!toggler || !nav) {
      return;
    }

    function setOpen(open) {
      nav.classList.toggle("show", open);
      toggler.classList.toggle("collapsed", !open);
      toggler.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggler.addEventListener("click", function () {
      setOpen(!nav.classList.contains("show"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 576) {
          setOpen(false);
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("show")) {
        return;
      }
      if (!nav.contains(event.target) && !toggler.contains(event.target)) {
        setOpen(false);
      }
    });

    const desktop = window.matchMedia ? window.matchMedia("(min-width: 576px)") : null;
    if (desktop) {
      const collapseOnDesktop = function () {
        if (desktop.matches) {
          setOpen(false);
        }
      };
      if (typeof desktop.addEventListener === "function") {
        desktop.addEventListener("change", collapseOnDesktop);
      } else if (typeof desktop.addListener === "function") {
        desktop.addListener(collapseOnDesktop);
      }
    }
  }

  function initPublicationFilter() {
    const input = document.getElementById("pub-filter");
    if (!input) {
      return;
    }

    const items = Array.from(document.querySelectorAll(".publications .publication-item"));
    const sections = Array.from(document.querySelectorAll("[data-year-section]"));
    const empty = document.getElementById("pub-empty");

    function applyFilter() {
      const query = normalize(input.value);
      let visibleCount = 0;

      items.forEach(function (item) {
        const visible = !query || normalize(item.textContent).includes(query);
        item.hidden = !visible;
        if (visible) {
          visibleCount += 1;
        }
      });

      sections.forEach(function (section) {
        const hasVisible = Array.from(section.querySelectorAll(".publication-item")).some(
          function (item) { return !item.hidden; }
        );
        section.hidden = !hasVisible;
      });

      if (empty) {
        empty.classList.toggle("is-visible", visibleCount === 0);
      }
    }

    input.addEventListener("input", applyFilter);
    input.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && input.value) {
        input.value = "";
        applyFilter();
      }
    });
    applyFilter();
  }

  function initModuleNav() {
    const links = Array.from(document.querySelectorAll("#navbarNav a.nav-link[href]"));
    const items = [];

    links.forEach(function (link) {
      const hash = link.hash;
      if (!hash) {
        return;
      }
      const target = document.getElementById(hash.slice(1));
      if (target) {
        items.push({ link: link, target: target });
      }
    });

    if (!items.length) {
      return;
    }

    const navbar = document.getElementById("navbar");
    let ticking = false;

    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const offset = (navbar ? navbar.getBoundingClientRect().height : 56) + 16;
      const marker = scrollTop + offset;
      let current = items[0];

      items.forEach(function (item) {
        if (item.target.getBoundingClientRect().top + scrollTop <= marker) {
          current = item;
        }
      });

      items.forEach(function (item) {
        const active = item === current;
        item.link.parentElement.classList.toggle("active", active);
        if (active) {
          item.link.setAttribute("aria-current", "location");
        } else {
          item.link.removeAttribute("aria-current");
        }
      });
    }

    function scheduleUpdate() {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(function () {
        update();
        ticking = false;
      });
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function initScrollChrome() {
    const progress = document.querySelector("#progress > span");
    const backToTop = document.getElementById("back-to-top");

    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? Math.min(100, Math.max(0, (scrollTop / max) * 100)) : 0;

      if (progress) {
        progress.style.width = percent + "%";
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollTop > 420);
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    if (backToTop) {
      backToTop.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initMisc() {
    document.querySelectorAll("[data-current-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initTheme();
    initSearch();
    initAbstracts();
    initMobileNav();
    initModuleNav();
    initPublicationFilter();
    initScrollChrome();
    initMisc();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
