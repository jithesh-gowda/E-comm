'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

interface PaginationControlsProps {
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export default function PaginationControls({ hasNextPage, hasPrevPage }: PaginationControlsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const page = searchParams.get('page') ?? '1';

  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <Button
        disabled={!hasPrevPage}
        onClick={() => {
          router.push(`${pathname}?page=${Number(page) - 1}`);
        }}
        variant="outline"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Previous
      </Button>
      <span className="text-sm font-medium">Page {page}</span>
      <Button
        disabled={!hasNextPage}
        onClick={() => {
          router.push(`${pathname}?page=${Number(page) + 1}`);
        }}
        variant="outline"
      >
        Next
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}
