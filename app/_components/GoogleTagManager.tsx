"use client";

import { useEffect } from "react";

const GTM_ID = "GTM-P7KG2CJK"; 

const GoogleTagManager = () => {
  useEffect(() => {
    if (document.getElementById("gtm-script")) return;

    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });

    // Create GTM script
    const script = document.createElement("script");
    script.id = "gtm-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    
    document.head.appendChild(script);
  }, []);

  return null;
};

export default GoogleTagManager;
