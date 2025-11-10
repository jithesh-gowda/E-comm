'use client';

import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  maxQuantity?: number;
}

export default function QuantitySelector({ quantity, onQuantityChange, maxQuantity = 99 }: QuantitySelectorProps) {

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= maxQuantity) {
        onQuantityChange(newQuantity);
    }
  }

  return (
    <div className="flex items-center">
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => handleQuantityChange(quantity - 1)}
        disabled={quantity <= 1}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <Input
        type="number"
        className="h-8 w-12 text-center mx-1"
        value={quantity}
        onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            if (!isNaN(val)) {
                handleQuantityChange(val);
            }
        }}
        aria-label="Quantity"
        min="1"
        max={maxQuantity}
      />
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => handleQuantityChange(quantity + 1)}
        disabled={quantity >= maxQuantity}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
