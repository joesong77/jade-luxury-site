export function filterProducts(products, filters) {
  const { category, priceMode, certificateOnly, query } = filters;
  return products.filter((product) => {
    const matchesCategory = !category || category === "all" || product.category === category;
    const matchesPrice = priceMode === "all" || (priceMode === "priced" ? !product.priceOnRequest : product.priceOnRequest);
    const matchesCertificate = !certificateOnly || product.certificate;
    const search = `${product.name} ${product.englishName} ${product.description}`.toLowerCase();
    const matchesQuery = !query || search.includes(query.toLowerCase());
    return matchesCategory && matchesPrice && matchesCertificate && matchesQuery;
  });
}
