import { createContext, useContext } from "react";

// ProductImagesContext carries the verified-image map (slug -> {src, gallery, alt, verified})
// from the _site layout's beforeLoad into every storefront component. When no
// verified photography exists for a slug, consumers fall back to the placeholder.
export const ProductImagesContext = createContext({});

export function ProductImagesProvider({ value, children }) {
  return (
    <ProductImagesContext.Provider value={value || {}}>
      {children}
    </ProductImagesContext.Provider>
  );
}

export function useProductImages() {
  return useContext(ProductImagesContext);
}