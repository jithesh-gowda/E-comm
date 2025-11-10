import { Package } from 'lucide-react';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Package className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline tracking-tighter">
        ShopWave
      </span>
    </Link>
  );
};

export default Logo;
