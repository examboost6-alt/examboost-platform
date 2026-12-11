import {
  fetchLiveTestSeriesCatalog,
  type CatalogSeriesProduct,
  type ExamCategorySlug,
} from "@/lib/testSeriesCatalog";

export async function fetchCategoryProducts(
  categorySlug: Exclude<ExamCategorySlug, "all">
): Promise<{
  products: CatalogSeriesProduct[];
  initialError: string | null;
}> {
  try {
    const catalog = await fetchLiveTestSeriesCatalog();
    const products = catalog.products.filter(
      (product) => product.categorySlug === categorySlug
    );
    return { products, initialError: null };
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : "Unable to load live test series catalog.";
    return { products: [], initialError: message };
  }
}
