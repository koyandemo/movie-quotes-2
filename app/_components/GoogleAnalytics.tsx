import React, { useEffect } from "react";

const GA_ID = "G-Q8LG6FB02";

type Props = {
  children: React.ReactNode;
};

const GoogleAnalytics = ({ children }: Props) => {
  useEffect(() => {
    if (document.getElementById("ga-script")) return;

    const script = document.createElement("script");
    script.id = "ga-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);

    //@ts-ignore
    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      //@ts-ignore
      window.dataLayer.push(args);
    }

    (window as any).gtag = gtag;

    gtag("js", new Date());
    gtag("config", GA_ID);
  }, []);

  return <div>{children}</div>;
};

export default GoogleAnalytics;
