"use client";

import Script from "next/script";

/** Loads the Tawk.to live support chat widget once per page session. */
export default function TawkChat() {
  return (
    <Script
      id="tawk-chat"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
          (function(){
            if (document.querySelector('script[src="https://embed.tawk.to/6b21c57a89a89843c7da9ab2/1k9tumq2a"]')) return;
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/6b21c57a89a89843c7da9ab2/1k9tumq2a';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
          })();
        `,
      }}
    />
  );
}
