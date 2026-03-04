import type { Metadata } from "next";
import Script from "next/script";
import AnimationInitializer from "@/components/AnimationInitializer";

export const metadata: Metadata = {
  title: "Takamul AI - SAAS, AI & Tech Startup HTML Template",
  description:
    "Takamul AI is a powerful SaaS, AI, and tech startup template designed for innovative businesses.",
  icons: {
    icon: "/assets/img/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-bs-theme="light" data-theme="home-3">
      <head>
        <link rel="stylesheet" href="/assets/css/bootstrap.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap-icons.css" />
        <link rel="stylesheet" href="/assets/css/simplebar.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.css" />
        <link rel="stylesheet" href="/assets/css/ff-1.css" />
        <link rel="stylesheet" href="/assets/css/ff-2.css" />
        <link rel="stylesheet" href="/assets/css/prism.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>
        {children}
        <AnimationInitializer />
        <Script src="/assets/js/bootstrap.bundle.js" strategy="afterInteractive" />
        <Script src="/assets/js/iconify.js" strategy="afterInteractive" />
        <Script src="/assets/js/simplebar.js" strategy="afterInteractive" />
        <Script src="/assets/js/swiper.js" strategy="afterInteractive" />
        <Script src="/assets/js/prism.js" strategy="afterInteractive" />
        <Script src="/assets/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollTrigger.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/Flip.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/DrawSVGPlugin.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/SplitText.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollSmoother.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/app.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
