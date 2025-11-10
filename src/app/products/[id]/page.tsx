import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/data';
import ProductCarousel from '@/components/ProductCarousel';
import AddToCart from './AddToCart';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }
  
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="md:sticky md:top-24 self-start">
            <ProductCarousel images={product.images} productName={product.name} />
        </div>
        <div>
          <h1 className="text-3xl lg:text-4xl font-headline font-bold mb-2">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-4">
            <p className="text-2xl lg:text-3xl font-semibold text-primary">{product.currency}{product.price.toFixed(2)}</p>
            {product.rating && (
                <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{product.rating}</span>
                </div>
            )}
          </div>
          
          <div className="prose prose-lg text-muted-foreground max-w-none mb-6">
            <p>{product.description}</p>
          </div>

          <p className={`font-semibold mb-6 ${product.stock > 10 ? 'text-green-600' : 'text-destructive'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
          
          <div className="mt-8">
            <AddToCart product={product} />
          </div>

          <Card className="mt-8">
            <CardHeader>
                <CardTitle>Specifications</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableBody>
                        {Object.entries(product.specifications).map(([key, value]) =>(
                            <TableRow key={key}>
                                <TableCell className="font-semibold">{key}</TableCell>
                                <TableCell>{value}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
