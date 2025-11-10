'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartProvider';
import { Button } from '@/components/ui/button';
import { SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Trash2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import QuantitySelector from './QuantitySelector';

export default function CartSheet() {
  const { cartItems, removeItem, updateQuantity, totalItems, cartTotal } = useCart();

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle>Shopping Cart ({totalItems})</SheetTitle>
      </SheetHeader>
      <Separator />
      {totalItems > 0 ? (
        <>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-4 p-6">
              {cartItems.map(item => {
                const image = PlaceHolderImages.find(img => img.id === item.imageId);
                return (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                      {image ? (
                        <Image
                          src={image.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      ) : <div className="h-full w-full bg-muted" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                      <div className="mt-2">
                        <QuantitySelector
                          quantity={item.quantity}
                          onQuantityChange={(newQuantity) => updateQuantity(item.id, newQuantity)}
                        />
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
          <Separator />
          <SheetFooter className="p-6">
            <div className="flex w-full flex-col gap-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
              <SheetClose asChild>
                <Button asChild className="w-full" variant="default">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <h3 className="text-lg font-semibold">Your cart is empty</h3>
          <p className="text-sm text-muted-foreground">Add some products to get started!</p>
          <SheetClose asChild>
            <Button asChild variant="outline">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </SheetClose>
        </div>
      )}
    </SheetContent>
  );
}
