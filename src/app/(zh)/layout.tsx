import type { ReactNode } from "react";
import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { MotionProvider } from "@/components/ui/motion-primitives";
import { buildSiteMetadata } from "@/lib/seo";

import "../globals.css";

const COLOR_SCHEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("color-scheme");var root=document.documentElement;var m=document.querySelector('meta[name="color-scheme"]');if(!m){m=document.createElement("meta");m.name="color-scheme";document.head.appendChild(m);}if(s==="light"||s==="dark"){root.dataset.colorScheme=s;root.style.colorScheme=s;m.content=s;}else{delete root.dataset.colorScheme;root.style.colorScheme="";m.content="light dark";}}catch(e){}})();`;

export const metadata: Metadata = buildSiteMetadata("zh");

export default function ZhRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hans" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }}
        />
      </head>
      <body className="bg-page font-sans text-ink antialiased">
        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader locale="zh" />
            <div className="flex-1">{children}</div>
            <SiteFooter locale="zh" />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
