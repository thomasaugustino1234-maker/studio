"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, Library, BarChart3, Store, User, Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/library", icon: Library, label: "Library" },
  { href: "/progress", icon: Compass, label: "Progress", isCentral: true },
  { href: "/shop", icon: Store, label: "Shop" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-transparent z-50 md:hidden">
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-card rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)] flex justify-around items-center px-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          if (item.isCentral) return <div key={item.href} className="w-12 h-12" />; // Placeholder for central button space
          return (
            <Link href={item.href} key={item.href} className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary transition-colors">
              <item.icon className={cn("w-6 h-6", isActive && "text-primary")} />
              <span className={cn("text-xs font-medium", isActive && "text-primary")}>{item.label}</span>
            </Link>
          );
        })}
      </div>
      {/* Central Button */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
         <Link href="/progress" className="w-16 h-16 bg-gray-800 text-white rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-110">
           <Compass className="w-8 h-8" />
         </Link>
      </div>
    </div>
  );
}
