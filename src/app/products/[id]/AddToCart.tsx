'use client';

import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartProvider';
import { type Product } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import QuantitySelector from '@/components/QuantitySelector';

interface AddToCartProps {
  product: Product;
}

export default function AddToCart({ product }: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} maxQuantity={product.stock} />
      <Button onClick={handleAddToCart} size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90" disabled={product.stock === 0}>
        <ShoppingCart className="mr-2 h-5 w-5" />
        {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
      </Button>
    </div>
  );
}
