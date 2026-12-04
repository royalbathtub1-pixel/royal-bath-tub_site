import { Outlet, createFileRoute } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import FloatingCta from "@/components/site/FloatingCta";
import { ProductImagesProvider } from "@/lib/product-images-context";

export const Route = createFileRoute("/_site")({
  beforeLoad: () => ({ productImages: {} }),
  component: SiteLayout,
});

function SiteLayout() {
  const { productImages } = Route.useRouteContext();
  return (
    <ProductImagesProvider value={productImages}>
      <div className="min-h-screen overflow-x-clip bg-background">
        <SiteHeader />
        <main>
          <Outlet />
        </main>
        <FloatingCta />
        <SiteFooter />
      </div>
    </ProductImagesProvider>
  );
}