import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import DonateModal from "@/components/DonateModal";
import GoogleAnalytics from "@/components/GoogleAnalytics";

// Inter is the single typeface across the site (variable font, so every weight is available).
// Pages still reference --font-primary (headings) and --font-manrope (body); globals.css points
// both at Inter, so changing the typeface later only needs this file.
const inter = Inter({
  variable: "--font-primary",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eagles’ Wings UK",
  description: "Eagles’ Wings UK",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <DonateModal />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "GTM-KNLW88R5"} />
        <Script id="fundraiseup" strategy="afterInteractive">
          {`(function(w,d,s,n,a){if(!w[n]){var l='call,catch,on,once,set,then,track,openCheckout'.split(','),i,o=function(n){return'function'==typeof n?o.l.push([arguments])&&o:function(){return o.l.push([n,arguments])&&o}},t=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=!0;j.src='https://cdn.fundraiseup.com/widget/'+a+'';t.parentNode.insertBefore(j,t);o.s=Date.now();o.v=5;o.h=w.location.href;o.l=[];for(i=0;i<8;i++)o[l[i]]=o(l[i]);w[n]=o}})(window,document,'script','FundraiseUp','ALKSEYCM');`}
        </Script>
      </body>
    </html>
  );
}
