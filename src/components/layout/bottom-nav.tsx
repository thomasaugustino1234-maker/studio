"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutGrid, Target, Signal, Link as LinkIcon, Gamepad2, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { href: "/", icon: LayoutGrid, label: "Home" },
  { href: "/quests", icon: Target, label: "Quests" },
  { href: "/progress", icon: Signal, label: "Progress" },
  { href: "/library", icon: LinkIcon, label: "Library" },
  { href: "/shop", icon: Gamepad2, label: "Shop" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-auto z-50 md:hidden">
      <div className="bg-gray-900 rounded-full flex items-center p-2 shadow-lg">
        <nav className="flex items-center gap-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                href={item.href}
                key={item.href}
                className={cn(
                  "flex items-center justify-center rounded-full h-12 w-12 text-gray-400 transition-all duration-300",
                  isActive ? "bg-primary text-primary-foreground" : "hover:text-white"
                )}
                aria-label={item.label}
              >
                <item.icon className="w-6 h-6" />
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
