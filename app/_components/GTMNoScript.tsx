const GTMNoScript = () => {
    const GTM_ID = "GTM-P7KG2CJK";
  
    return (
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    );
  };
  
  export default GTMNoScript;
  