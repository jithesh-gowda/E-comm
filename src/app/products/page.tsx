import { getProducts, getProductCount } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import PaginationControls from '@/components/PaginationControls';

const PRODUCTS_PER_PAGE = 8;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const page = searchParams['page'] ? Number(searchParams['page']) : 1;
  const category = searchParams['category'] as string | undefined;
  const query = searchParams['q'] as string | undefined;

  const limit = PRODUCTS_PER_PAGE;
  
  const products = await getProducts(page, limit, category, query);
  const totalProducts = await getProductCount(category, query);

  const hasNextPage = (page * limit) < totalProducts;
  const hasPrevPage = page > 1;

  let pageTitle = category ? decodeURIComponent(category) : 'All Products';
  if (query) {
    pageTitle = `Search results for "${query}"`;
  }


  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center">{pageTitle}</h1>
      {products.length > 0 ? (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products.map(product => (
                <ProductCard key={product.id} product={product} />
                ))}
            </div>
            <PaginationControls hasNextPage={hasNextPage} hasPrevPage={hasPrevPage} />
        </>
      ) : (
        <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">{query ? `No products found for "${query}".` : 'No products found in this category.'}</p>
        </div>
      )}
    </div>
  );
}
