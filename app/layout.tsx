import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import Script from "next/script";
import Header from "@/components/ui/header";
import "./css/style.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Altiora | Expansion · Execution · Change",
  description:
    "Altiora helps ambitious companies navigate expansion, execution, and change with strategies built for the realities they operate in.",
  metadataBase: new URL("https://altiora-us.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Altiora | Expansion · Execution · Change",
    description:
      "Sustainable growth starts with understanding. Founder-led strategy consultancy.",
    url: "https://altiora-us.com",
    siteName: "Altiora Group",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <head>
        {/* LinkedIn Insight Tag */}
        <Script id="linkedin-partner" strategy="afterInteractive">{`
          _linkedin_partner_id = "9168914";
          window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
          window._linkedin_data_partner_ids.push(_linkedin_partner_id);
          (function(l) {
            if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript";b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);
          })(window.lintrk);
        `}</Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://px.ads.linkedin.com/collect/?pid=9168914&fmt=gif"
          />
        </noscript>
      </head>
      <body>
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-03W33TDK3C"
          strategy="afterInteractive"
        />
        <Script id="ga4-config" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-03W33TDK3C');
        `}</Script>

        <div id="altiora-cursor" aria-hidden="true" />

        <div className="site-wrapper">
          <Header />
          {children}
        </div>

        <Script id="cursor-track" strategy="afterInteractive">{`
          (function(){
            var c = document.getElementById('altiora-cursor');
            if(!c) return;
            document.addEventListener('mousemove', function(e){
              c.style.left = e.clientX + 'px';
              c.style.top  = e.clientY + 'px';
            });
          })();
        `}</Script>
      </body>
    </html>
  );
}
