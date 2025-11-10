import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ProductCarousel from '@/components/ProductCarousel';
import AddToCart from './AddToCart';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  const productImages = product.imageIds
    .map(id => PlaceHolderImages.find(img => img.id === id))
    .filter((img): img is NonNullable<typeof img> => img !== undefined);
  
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="md:sticky md:top-24 self-start">
            <ProductCarousel images={productImages} />
        </div>
        <div>
          <h1 className="text-3xl lg:text-4xl font-headline font-bold mb-2">{product.name}</h1>
          <p className="text-2xl lg:text-3xl font-semibold text-primary mb-6">${product.price.toFixed(2)}</p>
          
          <div className="prose prose-lg text-muted-foreground max-w-none">
            <p>{product.description}</p>
          </div>
          
          <div className="mt-8">
            <AddToCart product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
