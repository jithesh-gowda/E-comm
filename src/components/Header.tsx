'use client';

import Link from 'next/link';
import { LogIn, LogOut, Menu, ShoppingCart, User as UserIcon } from 'lucide-react';
import { useUser, useAuth as useFirebaseAuth } from '@/firebase';
import { useCart } from '@/context/CartProvider';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import CartSheet from './CartSheet';
import Logo from './Logo';
import Search from './Search';
import { signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const navLinks = [
  { href: '/products/category/Electronics', label: 'Electronics' },
  { href: '/products/category/Grocery', label: 'Grocery' },
  { href: '/products/category/Medicines', label: 'Medicines' },
  { href: '/products/category/Sports', label: 'Sports' },
];

const moreLinks = [
    { href: '/products', label: 'All Products' },
    { href: '/admin/generate-description', label: 'AI Tool' },
]

export default function Header() {
  const { user } = useUser();
  const auth = useFirebaseAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'There was an error logging you out. Please try again.',
      });
    }
  };

  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-4 p-4">
                  <Logo />
                  <nav className="flex flex-col gap-2">
                    {[...navLinks, ...moreLinks].map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Button variant="ghost" asChild className="justify-start">
                          <Link href={link.href} className="flex items-center">
                            {link.label}
                          </Link>
                        </Button>
                      </SheetClose>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="hidden md:flex">
            <Logo />
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <Button key={link.href} variant="link" asChild className="text-muted-foreground hover:text-foreground">
                <Link href={link.href}>
                  {link.label}
                </Link>
              </Button>
            ))}
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="link" className="text-muted-foreground hover:text-foreground">
                        More
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {moreLinks.map(link => (
                         <DropdownMenuItem key={link.href} asChild>
                            <Link href={link.href}>{link.label}</Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end gap-4">
            <div className="hidden md:flex flex-1 max-w-sm items-center relative">
                <Search />
            </div>
            <div className="md:hidden">
                <Search />
            </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {totalItems}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <CartSheet />
          </Sheet>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <UserIcon className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {user ? (
                <>
                  <DropdownMenuLabel>
                    <div className="font-normal">
                      <p className="text-sm font-medium leading-none">{user.displayName || 'User'}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuLabel>Guest</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/login">
                      <LogIn className="mr-2 h-4 w-4" />
                      <span>Login</span>
                    </Link>
                  </DropdownMenuItem>
                   <DropdownMenuItem asChild>
                    <Link href="/signup">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Sign Up</span>
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
