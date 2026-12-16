export function formatNaira(amountInNaira: number): string {
  return "₦" + Math.round(amountInNaira).toLocaleString("en-NG");
}

/** A product's live price given the active flash sale, if any. */
export function effectivePrice(product: {
  price: number;
  salePrice: number | null;
  flashSaleId: string | null;
}, activeFlashSaleId: string | null): { price: number; isOnSale: boolean; original: number } {
  const isOnSale =
    Boolean(activeFlashSaleId) &&
    product.flashSaleId === activeFlashSaleId &&
    product.salePrice != null;

  return {
    price: isOnSale ? (product.salePrice as number) : product.price,
    isOnSale,
    original: product.price,
  };
}
