(function () {
  "use strict";

  // Keep local builds, other GitHub Pages projects and embedded previews out of analytics.
  if (
    window.location.origin !== "https://joongi007.github.io" ||
    !window.location.pathname.startsWith("/mathml2docx/") ||
    window.self !== window.top ||
    navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === "1" ||
    document.getElementById("mathml2docx-gtm")
  ) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());

  var script = document.createElement("script");
  script.id = "mathml2docx-gtm";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-5BJ6LNX8";
  document.head.appendChild(script);
})();
