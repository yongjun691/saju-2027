"use client";

import { useState } from "react";

// Keep the vendor's global atOptions and parser-inserted script inside an
// opaque-origin frame. Never interpolate quiz data into this document.
const adDocument = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="referrer" content="no-referrer">
<style>body{margin:0;overflow:hidden}iframe{display:block;border:0}</style></head>
<body>
<script>
  atOptions = {
    'key' : '21c8a0429c27202992e8ad2460e7c02d',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/21c8a0429c27202992e8ad2460e7c02d"></script>
</body></html>`;

export default function FortuneBanner() {
  const [enabled, setEnabled] = useState(false);
  return (
    <aside aria-label="Advertisement" className="my-6 text-center text-sm"
      style={{ containerType: "inline-size" }}>
      <div className="fortune-ad">
        <p className="khint">Advertisement · Adsterra</p>
        {enabled ? (
          <iframe title="Adsterra advertisement" width={300} height={250}
            style={{ display: "block", margin: "8px auto", border: 0 }}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer" srcDoc={adDocument} />
        ) : (
          <p className="khint">Loading this optional ad shares your IP address and browser information with Adsterra and its partners. They may use cookies.</p>
        )}
        <button type="button" className="kplain" onClick={() => setEnabled(!enabled)}>
          {enabled ? "Close ad" : "Allow and show ad"}
        </button>
      </div>
      <style>{`@container (width < 300px) { .fortune-ad { display: none; } }`}</style>
    </aside>
  );
}
