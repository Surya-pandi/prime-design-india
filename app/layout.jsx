import Script from "next/script";

export const metadata = {
  title: "Prime Design India Engineering Enterprises"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/bootstrap.css" />
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body>
        {children}
        <Script src="/assets/js/jquery-2.1.0.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/bootstrap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/script.js" strategy="afterInteractive" />
        <Script id="legacy-carousel-init" strategy="afterInteractive">
          {`
            if (window.jQuery && window.jQuery.fn && window.jQuery.fn.carousel) {
              window.jQuery('.carousel[data-ride="carousel"]').carousel({ interval: 3500 });
            }
          `}
        </Script>
      </body>
    </html>
  );
}
