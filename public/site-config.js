"use strict";

// Only public checkout and installer URLs belong in this file.
window.RepairoraConfig = {
  checkout: {
    // Enable only after Gumroad accepts Repairora and publication is approved.
    enabled: false,
    provider: "Gumroad",
    // Copy the approved Repairora product URL from the existing Computora Gumroad account.
    url: "",
    priceLabel: "$39.99 USD"
  },
  download: {
    enabled: false,
    url: ""
  },
  analytics: {
    enabled: false,
    measurementId: ""
  }
};
