import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/lib/cart";
import ScrollProgress from "@/components/site/ScrollProgress";
import NavProgress from "@/components/site/NavProgress";
import appCss from "@/index.css?url";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Royal Bath Tub" },
      {
        name: "description",
        content:
          "Factory-direct bathtubs and Jacuzzis manufactured in Lahore, Pakistan. 32 active moulds with 20 working days total delivery time.",
      },
      { name: "theme-color", content: "#F9F9F7" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/logo/royal_bath_tub_favicon.png" },
      { rel: "apple-touch-icon", href: "/logo/royal_bath_tub_favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "sitemap", type: "application/xml", title: "Royal Bath Tub sitemap", href: "/sitemap.xml" },
    ],
    scripts: [
      {
        src: `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`,
        async: true,
      },
      {
        children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`,
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <CartProvider>
      <ScrollProgress />
      <NavProgress />
      <Outlet />
      <Toaster />
    </CartProvider>
  );
}

function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          media="print"
          onLoad={(e) => {
            e.currentTarget.media = "all";
          }}
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          />
        </noscript>
      </head>
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
