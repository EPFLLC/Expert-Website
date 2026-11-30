(function () {
  "use strict";

  const ICONS = {
    arrowRight:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevronDown:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    check:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    shield:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    menu:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    layers:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    package:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>',
    cog:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    download:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizePath(pathname) {
    let clean = (pathname || "/").replace(/\/index\.html$/i, "").replace(/\.html$/i, "");
    if (clean.length > 1 && clean.endsWith("/")) {
      clean = clean.slice(0, -1);
    }
    return clean || "/";
  }

  function getCategoryIcon(category) {
    if (category === "products") return ICONS.package;
    if (category === "machinery") return ICONS.cog;
    return ICONS.layers;
  }

  async function loadJson(path) {
    const res = await fetch(path);
    if (!res.ok) {
      throw new Error(`Failed to load ${path}: ${res.status}`);
    }
    return res.json();
  }

  function setMetaTag(attr, key, content) {
    if (!content) return;
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function applySeo(seo, routeKey, offering, site) {
    const suffix = seo.defaultMeta?.titleSuffix || "";
    const defaultDesc = seo.defaultMeta?.defaultDescription || "";
    const siteUrl = (seo.siteUrl || window.location.origin).replace(/\/+$/, "");
    let title = "";
    let description = defaultDesc;

    if (offering) {
      title = `${offering.title}${suffix}`;
      description = offering.summary || offering.description || defaultDesc;
    } else if (seo.routes && seo.routes[routeKey]) {
      const routeMeta = seo.routes[routeKey];
      title = routeKey === "/" ? routeMeta.title : `${routeMeta.title}${suffix}`;
      description = routeMeta.description || defaultDesc;
    }

    if (title) {
      document.title = title;
    }

    const canonicalUrl = `${siteUrl}${routeKey === "/" ? "/" : routeKey}`;
    const ogImagePath = offering?.image || seo.defaultMeta?.defaultImage || "";
    const ogImage = ogImagePath.startsWith("http")
      ? ogImagePath
      : ogImagePath
      ? `${siteUrl}${ogImagePath}`
      : "";

    setMetaTag("name", "description", description);
    setMetaTag("property", "og:title", title || document.title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:type", seo.defaultMeta?.ogType || "website");
    setMetaTag("property", "og:url", canonicalUrl);
    if (site?.brand?.name) {
      setMetaTag("property", "og:site_name", site.brand.name);
    }
    if (ogImage) {
      setMetaTag("property", "og:image", ogImage);
    }
    setMetaTag(
      "name",
      "twitter:card",
      seo.defaultMeta?.twitterCard || "summary_large_image"
    );
    setMetaTag("name", "twitter:title", title || document.title);
    setMetaTag("name", "twitter:description", description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    if (site) {
      const ldJson = {
        "@context": "https://schema.org",
        "@type": offering ? "Service" : "Organization",
        name: offering ? offering.title : site.brand.name,
        description,
        url: canonicalUrl
      };
      if (!offering) {
        ldJson.email = site.contact?.emails?.primary;
        ldJson.telephone = site.contact?.phones?.secondary;
        ldJson.address = {
          "@type": "PostalAddress",
          streetAddress: site.contact?.address?.line1,
          addressLocality: site.contact?.address?.city,
          addressCountry: site.contact?.address?.country
        };
      } else {
        ldJson.provider = {
          "@type": "Organization",
          name: site.brand.name,
          url: siteUrl
        };
      }
      let ldScript = document.querySelector('script[type="application/ld+json"]');
      if (!ldScript) {
        ldScript = document.createElement("script");
        ldScript.setAttribute("type", "application/ld+json");
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = JSON.stringify(ldJson);
    }
  }

  function groupOfferingsByCategory(offerings) {
    const groups = { converting: [], products: [], machinery: [] };
    offerings.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }

  function renderHeader(site, offerings, currentRoute) {
    const container = document.querySelector('[data-component="header"]');
    if (!container) return;

    const grouped = groupOfferingsByCategory(offerings);
    const categoryLabels = site.navigation.categoryLabels || {};

    const navHtml = site.navigation.header
      .map((item) => {
        const isActive =
          currentRoute === item.href ||
          (item.hasDropdown &&
            offerings.some((off) => off.route === currentRoute));
        if (item.hasDropdown) {
          const groupsHtml = Object.keys(grouped)
            .filter((cat) => grouped[cat].length > 0)
            .map((cat) => {
              const linksHtml = grouped[cat]
                .map(
                  (off) =>
                    `<li><a href="${escapeHtml(off.route)}" class="${currentRoute === off.route ? "is-active" : ""
                    }">${escapeHtml(off.shortTitle || off.title)}</a></li>`
                )
                .join("");
              return `
                <div>
                  <h4 class="dropdown-group-title">${escapeHtml(
                categoryLabels[cat] || cat
              )}</h4>
                  <ul class="dropdown-links">${linksHtml}</ul>
                </div>`;
            })
            .join("");

          return `
            <li class="nav-item has-dropdown">
              <a href="${escapeHtml(item.href)}" class="nav-link ${isActive ? "is-active" : ""
            }" aria-expanded="false">
                ${escapeHtml(item.label)} ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown" role="menu">
                ${groupsHtml}
              </div>
            </li>`;
        }

        return `
          <li class="nav-item">
            <a href="${escapeHtml(item.href)}" class="nav-link ${isActive ? "is-active" : ""
          }">${escapeHtml(item.label)}</a>
          </li>`;
      })
      .join("");

    container.innerHTML = `
      <div class="cmyk-strip"></div>
      <header class="site-header">
        <div class="container header-inner">
          <a href="/" class="brand-link" aria-label="${escapeHtml(
      site.brand.name
    )}">
            <img src="${escapeHtml(
      site.brand.logo.fullSrc || site.brand.logo.src
    )}" alt="${escapeHtml(
      site.brand.logo.alt
    )}" class="brand-logo brand-logo--full" />
            <img src="${escapeHtml(site.brand.logo.src)}" alt="${escapeHtml(
      site.brand.logo.alt
    )}" class="brand-logo brand-logo--compact" />
          </a>
          <button type="button" class="nav-toggle" aria-label="${escapeHtml(
      site.uiLabels.menuToggleLabel
    )}" aria-expanded="false">
            ${ICONS.menu}
          </button>
          <nav class="nav-menu" aria-label="Main navigation">
            <ul class="nav-list">${navHtml}</ul>
          </nav>
        </div>
      </header>
    `;

    const toggle = container.querySelector(".nav-toggle");
    const menu = container.querySelector(".nav-menu");
    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }

    container.querySelectorAll(".nav-item.has-dropdown > .nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (window.innerWidth <= 820) {
          e.preventDefault();
          const parent = link.closest(".nav-item");
          const open = parent.classList.toggle("is-open");
          link.setAttribute("aria-expanded", String(open));
        }
      });
    });
  }

  function renderFooter(site, offerings) {
    const container = document.querySelector('[data-component="footer"]');
    if (!container) return;

    const quickLinks = site.navigation.footerQuickLinks
      .map(
        (link) =>
          `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`
      )
      .join("");

    const offeringLinks = offerings
      .map(
        (off) =>
          `<li><a href="${escapeHtml(off.route)}">${escapeHtml(
            off.shortTitle || off.title
          )}</a></li>`
      )
      .join("");

    container.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col footer-contact">
              <div class="footer-brand">
                <img src="${escapeHtml(
      site.brand.logo.verticalSrc || site.brand.logo.src
    )}" alt="${escapeHtml(
      site.brand.logo.alt
    )}" class="footer-logo-vertical" />
              </div>
              
              <p><a href="mailto:${escapeHtml(
      site.contact.emails.primary
    )}">${escapeHtml(site.contact.emails.primary)}</a></p>
              <p><a href="tel:${escapeHtml(
      site.contact.phones.secondary.replace(/\s+/g, "")
    )}">${escapeHtml(site.contact.phones.secondary)}</a></p>
            </div>
            <div class="footer-col">
              <h4>${escapeHtml(site.footer.quickLinksTitle)}</h4>
              <ul class="footer-links">${quickLinks}</ul>
            </div>
            <div class="footer-col">
              <h4>${escapeHtml(site.footer.servicesTitle)}</h4>
              <ul class="footer-links footer-links--two-col">${offeringLinks}</ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>${escapeHtml(site.footer.copyright)}</span>
            <span>${escapeHtml(site.certifications[0]?.name || "")}</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderGlobalCta(site, offering) {
    const container = document.querySelector('[data-component="global-cta"]');
    if (!container) return;

    const cta = site.globalCta;
    const href = offering
      ? `${cta.buttonHref}?service=${encodeURIComponent(offering.slug)}`
      : cta.buttonHref;
    const headline = offering ? offering.heroHeadline : cta.headline;
    const subtext = offering ? cta.headline : "";

    container.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="cta-banner">
            <div class="cta-banner-content">
              <span class="cta-banner-eyebrow">${escapeHtml(cta.eyebrow)}</span>
              <h2>${escapeHtml(headline)}</h2>
              ${subtext
        ? `<p class="cta-banner-sub">${escapeHtml(subtext)}</p>`
        : ""
      }
            </div>
            <a href="${escapeHtml(href)}" class="btn btn-primary">
              ${escapeHtml(cta.buttonLabel)} ${ICONS.arrowRight}
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function renderOfferingCard(offering, categoryLabels, buttonLabel) {
    return `
      <article class="card">
        <div class="card-icon">${getCategoryIcon(offering.category)}</div>
        <span class="card-category">${escapeHtml(
      categoryLabels[offering.category] || offering.category
    )}</span>
        <h3>${escapeHtml(offering.title)}</h3>
        <p>${escapeHtml(offering.summary)}</p>
        <a href="${escapeHtml(offering.route)}" class="card-link">
          ${escapeHtml(buttonLabel)} ${ICONS.arrowRight}
        </a>
      </article>
    `;
  }

  function getSlideProducts(slide, offerings) {
    const bySlug = (slide.productSlugs || [])
      .map((slug) => offerings.find((o) => o.slug === slug))
      .filter(Boolean);
    if (bySlug.length) return bySlug.slice(0, 4);
    const products = offerings.filter((o) => o.category === "products");
    return (products.length ? products : offerings).slice(0, 4);
  }

  function renderProductImage(item, className, alt) {
    return `<span class="${className}">
      <span class="hero-media-fallback" aria-hidden="true">${getCategoryIcon(item.category)}</span>
      ${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(alt)}">` : ""}
    </span>`;
  }

  function renderShowcase(products) {
    if (!products.length) return "";
    const panels = products
      .map((item, i) => {
        const name = item.shortTitle || item.title;
        return `
        <a class="hero-product" href="${escapeHtml(item.route)}" data-product-panel="${i}"${i ? " hidden" : ""}>
          ${renderProductImage(item, "hero-product-media", item.title)}
          <span class="hero-product-caption">
            <span>${escapeHtml(name)}</span>${ICONS.arrowRight}
          </span>
        </a>`;
      })
      .join("");
    const thumbs = products.length > 1
      ? `<div class="hero-thumbs" role="group" aria-label="Choose a product">${products
        .map(
          (item, i) => `
          <button type="button" class="hero-thumb" data-product-target="${i}" aria-pressed="${i === 0}">
            ${renderProductImage(item, "hero-thumb-media", "")}
            <span class="hero-thumb-label">${escapeHtml(item.shortTitle || item.title)}</span>
          </button>`
        )
        .join("")}</div>`
      : "";
    return `<div class="hero-showcase">${panels}${thumbs}</div>`;
  }

  function renderHomePage(data) {
    const { site, home, offerings } = data;
    const root = document.getElementById("page-content");
    if (!root) return;

    const categoryLabels = site.navigation.categoryLabels || {};
    const featured = home.featuredServicesSection.featuredSlugs
      .map((slug) => offerings.find((o) => o.slug === slug))
      .filter(Boolean);

    const featuredHtml = featured
      .map((off) =>
        renderOfferingCard(
          off,
          categoryLabels,
          home.featuredServicesSection.cardButtonLabel
        )
      )
      .join("");

    const allOfferingsHtml = offerings
      .map((off) =>
        renderOfferingCard(off, categoryLabels, site.uiLabels.learnMoreLabel)
      )
      .join("");

    const highlightsHtml = (home.aboutHighlight.highlights || [])
      .map((item) => `<li>${ICONS.check} <span>${escapeHtml(item)}</span></li>`)
      .join("");

    const statsHtml = (home.aboutHighlight.stats || [])
      .map(
        (stat) => `
        <div class="stat-card">
          <div class="stat-value">${escapeHtml(stat.value)}</div>
          <div class="stat-label">${escapeHtml(stat.label)}</div>
        </div>`
      )
      .join("");

    const kpi = home.kpiSection;
    const kpiCountriesHtml = (kpi?.operations?.countries || [])
      .map((country) => `<li>${escapeHtml(country)}</li>`)
      .join("");
    const kpiCountersHtml = (kpi?.counters || [])
      .map(
        (item) => `
        <div class="kpi-counter-card">
          <div class="kpi-counter-value" data-count="${escapeHtml(
            item.value
          )}" data-suffix="${escapeHtml(item.suffix || "")}">${escapeHtml(
          item.value
        )}${escapeHtml(item.suffix || "")}</div>
          <div class="kpi-counter-label">${escapeHtml(item.label)}</div>
        </div>`
      )
      .join("");

    const slides = home.hero.carousel?.slides || [
      {
        id: "default",
        badgeText: home.hero.badgeText,
        eyebrow: site.brand.shortName,
        headline: home.hero.headline,
        subheadline: home.hero.subheadline,
        primaryCta: home.hero.primaryCta,
        secondaryCta: home.hero.secondaryCta,
        visualTitle: site.brand.name,
        visualSubtitle: site.contact.address.full
      }
    ];

    const slidesHtml = slides
      .map(
        (slide, idx) => `
        <div class="hero-slide ${idx === 0 ? "is-active" : ""
          }" data-slide-index="${idx}" aria-hidden="${idx !== 0}">
          <div class="hero-slide-copy">
          <${idx ? "h2" : "h1"} class="hero-title">${escapeHtml(slide.headline)}</${idx ? "h2" : "h1"}>
          <p class="hero-subheadline">${escapeHtml(slide.subheadline)}</p>
          <div class="hero-actions">
            <a href="${escapeHtml(
            slide.primaryCta.href
          )}" class="btn btn-primary">${escapeHtml(
            slide.primaryCta.label
          )} ${ICONS.arrowRight}</a>
            <a href="${escapeHtml(
            slide.secondaryCta.href
          )}" class="btn btn-outline-light">${escapeHtml(
            slide.secondaryCta.label
          )}</a>
          </div>
          ${Array.isArray(slide.highlights) && slide.highlights.length > 0
            ? `<ul class="hero-highlights">
                  ${slide.highlights
              .map(
                (h) => `<li>${ICONS.check} <span>${escapeHtml(h)}</span></li>`
              )
              .join("")}
                </ul>`
            : ""
          }
          </div>
          ${slide.image
            ? `<div class="hero-media-frame">
                <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(
                slide.imageAlt || slide.headline
              )}" class="hero-media-img" />
              </div>`
            : ""
          }
        </div>`
      )
      .join("");

    const dotsHtml = slides
      .map(
        (slide, idx) => `
        <button type="button" class="hero-dot ${idx === 0 ? "is-active" : ""
          }" data-slide-target="${idx}" aria-label="${escapeHtml(
            slide.eyebrow || slide.headline
          )}">
          <span>0${idx + 1} · ${escapeHtml(
            slide.eyebrow || slide.visualTitle
          )}</span>
          <span class="hero-dot-progress" aria-hidden="true"></span>
        </button>`
      )
      .join("");

    root.innerHTML = `
      <section class="hero hero--carousel" aria-roledescription="carousel" aria-label="Featured products" data-autoplay="${home.hero.carousel?.autoplayMs || 5500
      }">
        <div class="container">
          <div class="hero-slides">${slidesHtml}</div>
          ${slides.length > 1
        ? `
            <div class="hero-carousel-controls">
              <div class="hero-dots">${dotsHtml}</div>
              <div class="hero-arrows">
                <button type="button" class="hero-arrow hero-pause" data-carousel-pause aria-label="Pause slideshow">
                  <svg class="icon-pause" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
                  <svg class="icon-play" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>
                </button>
                <button type="button" class="hero-arrow" data-carousel-prev aria-label="${escapeHtml(
          home.hero.carousel?.prevLabel || "Previous"
        )}">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <button type="button" class="hero-arrow" data-carousel-next aria-label="${escapeHtml(
          home.hero.carousel?.nextLabel || "Next"
        )}">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              </div>
            </div>`
        : ""
      }
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">${escapeHtml(
        home.featuredServicesSection.eyebrow
      )}</span>
            <h2 class="section-title">${escapeHtml(
        home.featuredServicesSection.headline
      )}</h2>
            <p class="section-desc">${escapeHtml(
        home.featuredServicesSection.description
      )}</p>
          </div>
          <div class="grid-3">${featuredHtml}</div>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container about-split">
          <div>
            <span class="section-eyebrow">${escapeHtml(
        home.aboutHighlight.eyebrow
      )}</span>
            <h2 class="section-title">${escapeHtml(
        home.aboutHighlight.headline
      )}</h2>
            <p class="section-desc">${escapeHtml(
        home.aboutHighlight.description
      )}</p>
            <ul class="check-list">${highlightsHtml}</ul>
            <div class="iso-callout">${ICONS.shield} ${escapeHtml(
        home.aboutHighlight.certificationCallout
      )}</div>
            <div>
              <a href="${escapeHtml(
        home.aboutHighlight.cta.href
      )}" class="btn btn-secondary">${escapeHtml(
        home.aboutHighlight.cta.label
      )} ${ICONS.arrowRight}</a>
            </div>
          </div>
          <div class="stats-panel">${statsHtml}</div>
        </div>
      </section>

      ${
        kpi
          ? `
      <section class="section kpi-section">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">${escapeHtml(kpi.eyebrow)}</span>
            <h2 class="section-title">${escapeHtml(kpi.headline)}</h2>
          </div>
          <div class="kpi-layout">
            <div class="kpi-countries-card">
              <div class="kpi-countries-meta">
                <div class="kpi-countries-value">${escapeHtml(
                  kpi.operations.value
                )}</div>
                <h3 class="kpi-countries-title">${escapeHtml(
                  kpi.operations.label
                )}</h3>
              </div>
              <ul class="kpi-country-tags">${kpiCountriesHtml}</ul>
            </div>
            <div class="kpi-counters-grid">${kpiCountersHtml}</div>
          </div>
        </div>
      </section>`
          : ""
      }

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">${escapeHtml(
        home.allOfferingsSection.eyebrow
      )}</span>
            <h2 class="section-title">${escapeHtml(
        home.allOfferingsSection.headline
      )}</h2>
            <p class="section-desc">${escapeHtml(
        home.allOfferingsSection.description
      )}</p>
          </div>
          <div class="grid-3">${allOfferingsHtml}</div>
        </div>
      </section>
    `;
  }

  function renderAboutPage(data) {
    const { pages } = data;
    const about = pages.aboutUs;
    const root = document.getElementById("page-content");
    if (!root) return;

    const paragraphsHtml = about.overview.paragraphs
      .map((p) => `<p class="section-desc" style="margin-bottom:1rem;">${escapeHtml(p)}</p>`)
      .join("");

    const pillarsHtml = about.pillarsSection.items
      .map(
        (item) => `
        <article class="card">
          <div class="card-icon">${ICONS.check}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");

    root.innerHTML = `
      <section class="hero hero--compact">
        <div class="container">
          <h1>${escapeHtml(about.hero.headline)}</h1>
          <p class="hero-subheadline">${escapeHtml(about.hero.subheadline)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(about.overview.headline)}</h2>
            ${paragraphsHtml}
          </div>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">${escapeHtml(
      about.pillarsSection.eyebrow
    )}</span>
            <h2 class="section-title">${escapeHtml(
      about.pillarsSection.headline
    )}</h2>
          </div>
          <div class="grid-4">${pillarsHtml}</div>
        </div>
      </section>
    `;
  }

  function renderServicesPage(data) {
    const { site, pages, offerings } = data;
    const svc = pages.servicesOverview;
    const root = document.getElementById("page-content");
    if (!root) return;

    const categoryLabels = site.navigation.categoryLabels || {};
    const catalogHtml = offerings
      .map((off) =>
        renderOfferingCard(off, categoryLabels, site.uiLabels.learnMoreLabel)
      )
      .join("");

    const sustainabilityHtml = svc.sustainabilityPillars.items
      .map(
        (item) => `
        <article class="card">
          <div class="card-icon">${ICONS.shield}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");

    const processHtml = svc.processPillars.items
      .map(
        (item) => `
        <article class="card">
          <div class="card-icon">${ICONS.cog}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");

    root.innerHTML = `
      <section class="hero hero--compact">
        <div class="container">
          <h1>${escapeHtml(svc.hero.headline)}</h1>
          <p class="hero-subheadline">${escapeHtml(svc.hero.subheadline)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">${escapeHtml(
      svc.catalogSection.eyebrow
    )}</span>
            <h2 class="section-title">${escapeHtml(
      svc.catalogSection.headline
    )}</h2>
            <p class="section-desc">${escapeHtml(
      svc.catalogSection.description
    )}</p>
          </div>
          <div class="grid-3">${catalogHtml}</div>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">${escapeHtml(
      svc.sustainabilityPillars.eyebrow
    )}</span>
            <h2 class="section-title">${escapeHtml(
      svc.sustainabilityPillars.headline
    )}</h2>
          </div>
          <div class="grid-4">${sustainabilityHtml}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">${escapeHtml(
      svc.processPillars.eyebrow
    )}</span>
            <h2 class="section-title">${escapeHtml(
      svc.processPillars.headline
    )}</h2>
          </div>
          <div class="grid-4">${processHtml}</div>
        </div>
      </section>
    `;
  }

  function renderContactPage(data) {
    const { site, pages } = data;
    const contactPage = pages.contactPage;
    const root = document.getElementById("page-content");
    if (!root) return;

    root.innerHTML = `
      <section class="hero hero--compact">
        <div class="container">
          <h1>${escapeHtml(contactPage.hero.headline)}</h1>
          <p class="hero-subheadline">${escapeHtml(
      contactPage.hero.subheadline
    )}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(
      contactPage.infoSection.headline
    )}</h2>
            <p class="section-desc">${escapeHtml(
      contactPage.infoSection.description
    )}</p>
          </div>
          <div class="contact-info-list grid-2">
            <div class="contact-info-card">
              <div class="contact-info-label">${escapeHtml(
      contactPage.infoSection.addressLabel
    )}</div>
              <div class="contact-info-value">${escapeHtml(
      site.contact.address.full
    )}</div>
            </div>
            <div class="contact-info-card">
              <div class="contact-info-label">${escapeHtml(
      contactPage.infoSection.emailLabel
    )}</div>
              <div class="contact-info-value"><a href="mailto:${escapeHtml(
      site.contact.emails.primary
    )}">${escapeHtml(site.contact.emails.primary)}</a></div>
            </div>
            <div class="contact-info-card">
              <div class="contact-info-label">${escapeHtml(
      contactPage.infoSection.phoneLabel
    )}</div>
              <div class="contact-info-value"><a href="tel:${escapeHtml(
      site.contact.phones.secondary.replace(/\s+/g, "")
    )}">${escapeHtml(site.contact.phones.secondary)}</a></div>
            </div>
            <div class="contact-info-card">
              <div class="contact-info-label">${escapeHtml(
      contactPage.infoSection.certificationLabel
    )}</div>
              <div class="contact-info-value">${escapeHtml(
      site.certifications[0]?.name || ""
    )}</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSpecSection(title, items) {
    if (!Array.isArray(items) || items.length === 0) return "";
    const tags = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    return `
      <div class="spec-card">
        <h3>${escapeHtml(title)}</h3>
        <ul class="spec-tags">${tags}</ul>
      </div>`;
  }

  function renderDetailPage(data, offering) {
    const { site, offerings } = data;
    const root = document.getElementById("page-content");
    if (!root) return;

    if (!offering) {
      root.innerHTML = `
        <section class="section">
          <div class="container">
            <h1 class="section-title">${escapeHtml(
        site.uiLabels.notFoundTitle
      )}</h1>
            <p class="section-desc" style="margin-bottom:1.5rem;">${escapeHtml(
        site.uiLabels.notFoundDescription
      )}</p>
            <a href="/services" class="btn btn-primary">${escapeHtml(
        site.uiLabels.backToServicesLabel
      )}</a>
          </div>
        </section>`;
      return;
    }

    const categoryLabel =
      site.navigation.categoryLabels?.[offering.category] || offering.category;

    const specsHtml = [
      renderSpecSection(site.uiLabels.equipmentTitle, offering.equipment),
      renderSpecSection(site.uiLabels.substratesTitle, offering.substrates),
      renderSpecSection(site.uiLabels.outputsTitle, offering.outputs),
      renderSpecSection(site.uiLabels.applicationsTitle, offering.sectors)
    ]
      .filter(Boolean)
      .join("");

    const sidebarNavHtml = offerings
      .map(
        (item) => `
        <li>
          <a href="${escapeHtml(item.route)}" class="${item.slug === offering.slug ? "is-active" : ""
          }">
            <span>${escapeHtml(item.shortTitle || item.title)}</span>
            ${ICONS.arrowRight}
          </a>
        </li>`
      )
      .join("");

    const downloadsHtml = site.downloads
      .map(
        (dl) => `
        <li>
          <a href="${escapeHtml(dl.fileUrl)}" class="download-link" target="_blank" rel="noopener">
            <span>${ICONS.download} ${escapeHtml(dl.label)}</span>
            <span class="file-badge">${escapeHtml(dl.fileType)}</span>
          </a>
        </li>`
      )
      .join("");

    root.innerHTML = `
      <section class="hero hero--compact">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">${escapeHtml(site.uiLabels.breadcrumbHome)}</a>
            <span>/</span>
            <a href="/services">${escapeHtml(
      site.uiLabels.breadcrumbServices
    )}</a>
            <span>/</span>
            <span>${escapeHtml(offering.title)}</span>
          </nav>
          <h1>${escapeHtml(offering.heroHeadline)}</h1>
          <p class="hero-subheadline">${escapeHtml(offering.summary)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container detail-layout">
          <div class="detail-main">
            <div class="detail-visual" id="detail-visual-box">
              <img src="${escapeHtml(offering.image)}" alt="${escapeHtml(
      offering.title
    )}" id="detail-offering-img" />
            </div>

            <p class="detail-description">${escapeHtml(
      offering.description
    )}</p>

            ${specsHtml ? `<div class="spec-grid">${specsHtml}</div>` : ""}

            <div>
              <a href="/contact?service=${encodeURIComponent(
      offering.slug
    )}" class="btn btn-primary">
                ${escapeHtml(site.uiLabels.requestQuoteLabel)} ${ICONS.arrowRight}
              </a>
            </div>
          </div>

          <aside class="sidebar">
            <div class="sidebar-widget">
              <h3 class="sidebar-title">${escapeHtml(
      site.uiLabels.sidebarMenuTitle
    )}</h3>
              <ul class="sidebar-nav">${sidebarNavHtml}</ul>
            </div>

            <div class="sidebar-widget">
              <h3 class="sidebar-title">${escapeHtml(
      site.uiLabels.downloadsTitle
    )}</h3>
              <ul class="download-list">${downloadsHtml}</ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    const img = document.getElementById("detail-offering-img");
    const box = document.getElementById("detail-visual-box");
    if (img && box) {
      img.addEventListener("error", () => {
        box.innerHTML = `
          <div class="detail-visual-fallback">
            ${getCategoryIcon(offering.category)}
            <strong>${escapeHtml(offering.title)}</strong>
            <span>${escapeHtml(site.brand.name)}</span>
          </div>`;
      });
    }
  }

  function findLegacyRedirect(currentPath, offerings, seo) {
    const raw = window.location.pathname || "/";
    for (const off of offerings) {
      if (
        Array.isArray(off.legacyRedirects) &&
        off.legacyRedirects.some((r) => normalizePath(r) === currentPath || r === raw)
      ) {
        return off.route;
      }
    }
    if (Array.isArray(seo.legacyRouteRedirects)) {
      const match = seo.legacyRouteRedirects.find(
        (r) => normalizePath(r.from) === currentPath || r.from === raw
      );
      if (match) return match.to;
    }
    return null;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Failed to load script ${src}`));
      document.head.appendChild(script);
    });
  }

  function initHeroCarousel() {
    const hero = document.querySelector(".hero--carousel");
    if (!hero) return;

    const slides = Array.from(hero.querySelectorAll(".hero-slide"));
    const dots = Array.from(hero.querySelectorAll(".hero-dot"));
    const prevBtn = hero.querySelector("[data-carousel-prev]");
    const nextBtn = hero.querySelector("[data-carousel-next]");

    // Product thumbnails and image fallbacks work even with a single slide
    hero.querySelectorAll(".hero-product-media img, .hero-thumb-media img").forEach((img) => {
      if (img.complete && !img.naturalWidth) img.remove();
      else img.addEventListener("error", () => img.remove());
    });
    hero.querySelectorAll(".hero-showcase").forEach((showcase) => {
      const panels = showcase.querySelectorAll("[data-product-panel]");
      const thumbs = showcase.querySelectorAll("[data-product-target]");
      thumbs.forEach((thumb, i) => {
        thumb.addEventListener("click", () => {
          panels.forEach((panel, j) => (panel.hidden = i !== j));
          thumbs.forEach((t, j) => t.setAttribute("aria-pressed", String(i === j)));
        });
      });
    });

    if (slides.length <= 1) return;
    const pauseBtn = hero.querySelector("[data-carousel-pause]");
    let userPaused = false;
    let hovering = false;
    let focused = false;

    let current = 0;
    let timer = null;
    let progressTween = null;
    const autoplayMs = Number(hero.dataset.autoplay) || 5500;
    const gsap = window.gsap;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function animateProgress(index) {
      dots.forEach((dot) => {
        const bar = dot.querySelector(".hero-dot-progress");
        if (bar && gsap) {
          gsap.killTweensOf(bar);
          gsap.set(bar, { scaleX: 0 });
        }
      });
      const activeBar = dots[index]?.querySelector(".hero-dot-progress");
      if (activeBar && gsap && !reducedMotion) {
        progressTween = gsap.to(activeBar, {
          scaleX: 1,
          duration: autoplayMs / 1000,
          ease: "none"
        });
      }
    }

    function goTo(nextIndex) {
      const targetIndex = (nextIndex + slides.length) % slides.length;
      if (targetIndex === current) return;

      const prevSlide = slides[current];
      const nextSlide = slides[targetIndex];

      prevSlide.classList.remove("is-active");
      prevSlide.setAttribute("aria-hidden", "true");
      nextSlide.classList.add("is-active");
      nextSlide.setAttribute("aria-hidden", "false");

      dots[current]?.classList.remove("is-active");
      dots[targetIndex]?.classList.add("is-active");
      dots[current]?.removeAttribute("aria-current");
      dots[targetIndex]?.setAttribute("aria-current", "true");
      current = targetIndex;

      if (gsap && !reducedMotion) {
        const textTargets = nextSlide.querySelectorAll(
          ".hero-title, .hero-subheadline, .hero-actions, .hero-highlights li, .hero-media-frame"
        );
        gsap.fromTo(
          textTargets,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }
        );
      }

      startAutoplay();
    }

    function stopAutoplay() {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (progressTween) {
        progressTween.kill();
        progressTween = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (reducedMotion || userPaused || hovering || focused) {
        dots.forEach((dot) => {
          const bar = dot.querySelector(".hero-dot-progress");
          if (bar && gsap) gsap.set(bar, { scaleX: 0 });
        });
      } else {
        animateProgress(current);
        timer = setTimeout(() => goTo(current + 1), autoplayMs);
      }
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => goTo(idx));
    });
    if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));

    dots[0]?.setAttribute("aria-current", "true");

    if (pauseBtn) {
      if (reducedMotion) pauseBtn.hidden = true;
      pauseBtn.addEventListener("click", () => {
        userPaused = !userPaused;
        pauseBtn.classList.toggle("is-paused", userPaused);
        pauseBtn.setAttribute("aria-label", userPaused ? "Play slideshow" : "Pause slideshow");
        // Pressing Play should resume even while the button is hovered or focused
        if (!userPaused) hovering = focused = false;
        startAutoplay();
      });
    }

    hero.addEventListener("mouseenter", () => { hovering = true; stopAutoplay(); });
    hero.addEventListener("mouseleave", () => { hovering = false; startAutoplay(); });
    hero.addEventListener("focusin", (e) => {
      if (!e.target.matches(":focus-visible")) return;
      focused = true;
      stopAutoplay();
    });
    hero.addEventListener("focusout", (e) => {
      if (!focused || hero.contains(e.relatedTarget)) return;
      focused = false;
      startAutoplay();
    });

    hero.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goTo(current - 1);
      if (e.key === "ArrowRight") goTo(current + 1);
    });

    let touchStart = null;
    hero.addEventListener("touchstart", (e) => {
      touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    hero.addEventListener("touchend", (e) => {
      if (!touchStart) return;
      const dx = e.changedTouches[0].clientX - touchStart.x;
      const dy = e.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goTo(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    startAutoplay();
  }

  async function initAnimations() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    try {
      await loadScript(
        "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"
      );
      await loadScript(
        "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"
      );
    } catch {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap) return;

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    const heroTargets = document.querySelectorAll(
      ".hero .breadcrumbs, .hero-slide.is-active .hero-title, .hero-slide.is-active .hero-subheadline, .hero-slide.is-active .hero-actions, .hero-slide.is-active .hero-highlights li, .hero--compact h1, .hero--compact .hero-subheadline"
    );
    if (heroTargets.length > 0) {
      gsap.from(heroTargets, {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    const heroMedia = document.querySelector(".hero-slide.is-active .hero-media-frame");
    if (heroMedia) {
      gsap.from(heroMedia, {
        scale: 0.94,
        y: 20,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    if (!ScrollTrigger) return;

    document.querySelectorAll(".section-header").forEach((header) => {
      gsap.from(header.children, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: header,
          start: "top 86%",
          once: true
        }
      });
    });

    document
      .querySelectorAll(".grid-4, .grid-3, .grid-2, .spec-grid, .stats-panel, .kpi-counters-grid")
      .forEach((grid) => {
        if (grid.children.length === 0) return;
        gsap.from(grid.children, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: grid,
            start: "top 86%",
            once: true
          }
        });
      });

    document.querySelectorAll(".kpi-counter-value[data-count]").forEach((el) => {
      const target = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || "";
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        },
        onUpdate: () => {
          el.textContent = `${Math.round(counter.val)}${suffix}`;
        }
      });
    });

    const ctaBanner = document.querySelector(".cta-banner");
    if (ctaBanner) {
      gsap.from(ctaBanner, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ctaBanner,
          start: "top 88%",
          once: true
        }
      });
    }

    document
      .querySelectorAll(".detail-main, .sidebar-widget, .contact-info-card, .form-card")
      .forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });
  }

  async function init() {
    try {
      const [site, home, pages, offerings, seo] = await Promise.all([
        loadJson("/data/site.json"),
        loadJson("/data/home.json"),
        loadJson("/data/pages.json"),
        loadJson("/data/offerings.json"),
        loadJson("/data/seo.json")
      ]);

      const currentRoute = normalizePath(window.location.pathname);
      const redirectTarget = findLegacyRedirect(currentRoute, offerings, seo);
      if (redirectTarget && redirectTarget !== currentRoute) {
        window.location.replace(redirectTarget);
        return;
      }

      const ROUTE_PAGE_MAP = {
        "/": "home",
        "/about-us": "about",
        "/services": "services",
        "/contact": "contact"
      };
      const activeOffering = offerings.find((o) => o.route === currentRoute);
      const pageType = activeOffering
        ? "detail"
        : ROUTE_PAGE_MAP[currentRoute] || "detail";

      applySeo(seo, currentRoute, activeOffering, site);
      renderHeader(site, offerings, currentRoute);

      const data = { site, home, pages, offerings, seo };

      if (pageType === "home") {
        renderHomePage(data);
      } else if (pageType === "about") {
        renderAboutPage(data);
      } else if (pageType === "services") {
        renderServicesPage(data);
      } else if (pageType === "contact") {
        renderContactPage(data);
      } else if (pageType === "detail") {
        renderDetailPage(data, activeOffering);
      }

      if (pageType !== "contact") {
        renderGlobalCta(site, activeOffering || null);
      }

      renderFooter(site, offerings);
      await initAnimations();
      initHeroCarousel();
    } catch (err) {
      console.error("Failed to hydrate page from JSON:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
