'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search as SearchIcon, TrendingUp, X, Loader2 } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getTrendingProducts, getAllProductsForSearch } from '@/lib/data';
import type { Product } from '@/lib/definitions';
import { ScrollArea } from './ui/scroll-area';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function SearchResults({
  trending,
  products,
  query,
  onClose,
}: {
  trending: Product[];
  products: Product[];
  query: string;
  onClose: () => void;
}) {
  const router = useRouter();

  const filteredProducts = useMemo(() => {
    if (!query) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, query]);

  const handleProductClick = (productId: string) => {
    router.push(`/products/${productId}`);
    onClose();
  };

  const hasResults = filteredProducts.length > 0;
  const showTrending = !query && trending.length > 0;

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        {showTrending && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold flex items-center text-muted-foreground mb-2">
              <TrendingUp className="mr-2 h-4 w-4" />
              Trending Products
            </h3>
            <div className="flex flex-col gap-2">
              {trending.map((product) => (
                <ProductItem key={product.id} product={product} onClick={handleProductClick} />
              ))}
            </div>
          </div>
        )}

        {query && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              {hasResults ? 'Products' : `No results for "${query}"`}
            </h3>
            {hasResults && (
              <div className="flex flex-col gap-2">
                {filteredProducts.map((product) => (
                  <ProductItem key={product.id} product={product} onClick={handleProductClick} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </ScrollArea>
  );
}

function ProductItem({ product, onClick }: { product: Product; onClick: (id: string) => void }) {
  const image = PlaceHolderImages.find(img => img.id === product.imageIds[0]);
  return (
    <button
      onClick={() => onClick(product.id)}
      className="w-full text-left p-2 rounded-md hover:bg-accent flex items-center gap-4 transition-colors"
    >
        <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md">
            {image ? (
                <Image src={image.imageUrl} alt={product.name} fill className="object-cover" />
            ) : (
                <div className="h-full w-full bg-muted" />
            )}
        </div>
        <div className='flex-grow'>
            <p className="text-sm font-medium">{product.name}</p>
            <p className="text-sm text-primary">${product.price.toFixed(2)}</p>
        </div>
    </button>
  );
}


export default function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      Promise.all([getTrendingProducts(), getAllProductsForSearch()]).then(
        ([trending, all]) => {
          setTrendingProducts(trending);
          setAllProducts(all);
          setIsLoading(false);
        }
      );
    }
  }, [isOpen]);

  const handleOpenChange = useCallback((open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setQuery('');
    }
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(query.trim()){
        router.push(`/products?q=${encodeURIComponent(query)}`);
        handleOpenChange(false);
    }
  }

  const SearchBar = (
    <form onSubmit={handleSearchSubmit} className="relative w-full">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="pl-10"
      />
       {query && (
        <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            onClick={() => setQuery('')}
        >
            <X className="h-4 w-4" />
        </Button>
      )}
    </form>
  );

  if (isMobile) {
    return (
      <>
        <Button variant="ghost" size="icon" onClick={() => handleOpenChange(true)}>
          <SearchIcon className="h-5 w-5" />
        </Button>
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
          <DialogContent className="p-0 gap-0 top-0 translate-y-0 h-full max-w-full">
            <DialogHeader className="p-4 border-b">
              <DialogTitle asChild>{SearchBar}</DialogTitle>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading...
                </div>
              ) : (
                <SearchResults
                  trending={trendingProducts}
                  products={allProducts}
                  query={query}
                  onClose={() => handleOpenChange(false)}
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <div className="relative md:w-full md:max-w-sm">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
            <Input placeholder="Search products..." className="pl-10" />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[30rem] p-0" align="start">
        <div className="p-4 border-b">{SearchBar}</div>
        <div className="h-[400px]">
          {isLoading ? (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading...
            </div>
          ) : (
            <SearchResults
              trending={trendingProducts}
              products={allProducts}
              query={query}
              onClose={() => handleOpenChange(false)}
            />
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
