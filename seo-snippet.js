// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.excelleader.org",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.excelleader.org/","title_tag":"Strategic Planning Wisconsin | Excel Leadership","meta_description":"Facilitators for Strategic Planning Wisconsin, Leader Evaluation and Board Governance to strengthen district leadership and admin-board relationships statewide."},{"page_url":"https://www.excelleader.org/services-1","title_tag":"Leader Evaluation Wisconsin | Excel Leadership","meta_description":"Services in Leader Evaluation Wisconsin, board governance, board administration relationships and mentorship to strengthen school district leadership teams."},{"page_url":"https://www.excelleader.org/strategic-planning","title_tag":"Strategic Planning Wisconsin | Excel Leadership","meta_description":"Strategic Planning Wisconsin for school districts: stakeholder input, mission, vision, KPIs, accountability frameworks and strategic focus areas aligned to community values."},{"page_url":"https://www.excelleader.org/copy-of-strategic-planning","title_tag":"Leader Evaluation Wisconsin | Excel Leadership","meta_description":"Leader Evaluation Wisconsin services: facilitate superintendent reviews, build board consensus, set annual goals and strengthen accountability for district leadership."},{"page_url":"https://www.excelleader.org/board-admin-relationship","title_tag":"Board Administration Relationships | Excel Leadership","meta_description":"Improve Board Administration Relationships and district leadership Wisconsin wide with facilitated sessions, letters of understanding and proactive conflict prevention."},{"page_url":"https://www.excelleader.org/board-governance","title_tag":"Board Governance Wisconsin | Excel Leadership","meta_description":"Board Governance Wisconsin support using NSBA Key Work: clarify roles, reduce micromanagement, align strategic vision and accountability with student outcomes."},{"page_url":"https://www.excelleader.org/leader-mentorship","title_tag":"School District Mentorship | Excel Leadership","meta_description":"School District Mentorship and leadership development Wisconsin: one-on-one coaching to strengthen communication, relationships and leadership capacity."},{"page_url":"https://www.excelleader.org/our-uniqueness","title_tag":"Strategic Vision Wisconsin | Excel Leadership","meta_description":"Baldrige Award–winning team offering strategic vision Wisconsin, educational planning, board governance and mentorship backed by deep superintendent and board experience."}],"keywords":["Strategic Planning Wisconsin","Leader Evaluation Wisconsin","Board Governance Wisconsin","District Leadership Wisconsin","School District Mentorship","Board Administration Relationships","Educational Planning Wisconsin","Leadership Development Wisconsin","Strategic Vision Wisconsin","Accountability Frameworks Wisconsin"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.excelleader.org/#organization",
  "name": "Excel Leadership, LLC",
  "url": "https://www.excelleader.org/",
  "description": "Excel Leadership, LLC are facilitators and coaches helping Wisconsin school districts with strategic planning, leader evaluations, board governance and effectiveness, board/administration relationships, and leader mentorship in service of students and community.",
  "image": [
    "https://static.wixstatic.com/media/7c32ee_68e04db248c440d7a07a3761b7a87ca7~mv2.png/v1/fill/w_73,h_75,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/7c32ee_68e04db248c440d7a07a3761b7a87ca7~mv2.png",
    "https://www.excelleader.org/quality_auto/7c32ee_68e04db248c440d7a07a3761b7a87ca7~mv2.png",
    "https://static.wixstatic.com/media/7c32ee_68e04db248c440d7a07a3761b7a87ca7~mv2.png/v1/fill/w_137,h_139,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Symbol_Gold_edited.png",
    "https://www.excelleader.org/quality_auto/Symbol_Gold_edited.png"
  ],
  "logo": "https://static.wixstatic.com/media/4c4891_ee3787bef7a04682be8be288fa8a0261%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/4c4891_ee3787bef7a04682be8be288fa8a0261%7Emv2.jpg",
  "telephone": "+1-262-420-0799",
  "email": "mailto:Info-Email",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "N26W22599 Oakwood Ln",
    "addressLocality": "Waukesha",
    "addressRegion": "WI",
    "postalCode": "53186",
    "addressCountry": "US"
  },
  "areaServed": {
    "@type": "State",
    "name": "Wisconsin"
  },
  "founder": [
    {
      "@type": "Person",
      "name": "Dr. JoAnn Sternke",
      "jobTitle": "President, Co-Owner",
      "description": "Over 20 years as a school superintendent and former Wisconsin Superintendent of the Year.",
      "image": "https://www.excelleader.org/quality_auto/636573188634320732-JoAnn-Sternke_edited_.jpg"
    },
    {
      "@type": "Person",
      "name": "Brian Kammers",
      "jobTitle": "Vice President, Co-Owner",
      "description": "Former Pewaukee Board of Education member for 27 years, serving as Clerk, Treasurer, Vice President, and President.",
      "image": "https://www.excelleader.org/quality_auto/Brian%20Head%20shot%202026_edited.jpg"
    }
  ],
  "sameAs": [
    "https://www.excelleader.org/"
  ],
  "serviceArea": {
    "@type": "AdministrativeArea",
    "name": "Wisconsin school districts"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Excel Leadership Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Strategic Planning",
          "url": "https://www.excelleader.org/strategic-planning",
          "description": "Partnering with school districts to create and live strategic plans that reflect community beliefs and values, define mission and vision, and include accountability through key performance indicators."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Facilitate Leader Evaluation",
          "url": "https://www.excelleader.org/copy-of-strategic-planning",
          "description": "Facilitating board-led evaluations of the district leader using the district’s evaluation rubric to develop consensus feedback and clear goals for growth."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Board/Administration Relationships",
          "url": "https://www.excelleader.org/board-admin-relationship",
          "description": "Strengthening board and superintendent teamwork through facilitated sessions, letters of understanding, and norms that support collaboration, trust, and clear roles."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Board Governance",
          "url": "https://www.excelleader.org/board-governance",
          "description": "Improving school board governance using the NSBA’s Key Work of School Boards to clarify roles, focus on student outcomes, and avoid micromanagement."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Leader Mentorship",
          "url": "https://www.excelleader.org/leader-mentorship",
          "description": "Coaching and mentoring educational leaders at grade, department, building, and administrative levels to develop leadership skills and professional growth plans."
        }
      }
    ]
  },
  "knowsAbout": [
    "Strategic planning for school districts",
    "School board governance",
    "Board and superintendent relationships",
    "District leader evaluation facilitation",
    "Educational leadership mentoring",
    "Accountability frameworks for school districts",
    "Stakeholder engagement in education"
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
