(function () {
  "use strict";

  const config = window.RepairoraConfig;
  if (!config) return;

  function configuredUrl(service) {
    if (!service.enabled || !service.url) return null;

    try {
      const url = new URL(service.url);
      return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
    } catch {
      return null;
    }
  }

  function enableLink(selector, url, label) {
    if (!url) return;

    document.querySelectorAll(selector).forEach((button) => {
      const link = document.createElement("a");
      link.className = button.className;
      link.href = url;
      link.textContent = label;
      link.dataset.analyticsEvent = button.dataset.analyticsEvent;
      button.replaceWith(link);
    });
  }

  const downloadUrl = configuredUrl(config.download);
  enableLink("[data-download-button]", downloadUrl, "Download for Windows (x64)");

  if (downloadUrl) {
    document.querySelectorAll("[data-download-status]").forEach((status) => {
      status.textContent = "The Windows x64 installer is available.";
    });
  }

  const measurementId = config.analytics.measurementId;
  const analyticsConfigured = config.analytics.enabled && /^G-[A-Z0-9]+$/.test(measurementId);
  const privacy = window.RepairoraPrivacy;

  function analyticsAllowed() {
    return analyticsConfigured && window.location.protocol === "https:" &&
      privacy && privacy.optionalServicesAllowed();
  }

  // The same consent-gated Google tag pattern used by the reference websites.
  function loadAnalytics() {
    if (!analyticsAllowed() || window.gtag) return;

    window["ga-disable-" + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      anonymize_ip: true,
      page_location: window.location.origin + window.location.pathname
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(script);

    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: window.location.origin + window.location.pathname
    });
  }

  document.addEventListener("repairora:consent-change", function () {
    if (analyticsAllowed()) loadAnalytics();
    else if (analyticsConfigured) window["ga-disable-" + measurementId] = true;
  });

  document.addEventListener("click", function (event) {
    const target = event.target instanceof Element && event.target.closest("[data-analytics-event]");
    if (target && analyticsAllowed() && window.gtag) {
      window.gtag("event", target.dataset.analyticsEvent);
    }
  });

  loadAnalytics();
})();
