"use client";

import { usePathname } from 'next/navigation';
import { Home, Sword, BarChart3, Library, Store } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';

const menuItems = [
  { href: "/", icon: Home, label: "Home", tooltip: "Home" },
  { href: "/quests", icon: Sword, label: "Quests", tooltip: "Quests" },
  { href: "/progress", icon: BarChart3, label: "Progress", tooltip: "Progress" },
  { href: "/library", icon: Library, label: "Library", tooltip: "Library" },
  { href: "/shop", icon: Store, label: "Shop", tooltip: "Shop" },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {menuItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.tooltip}>
            <a href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
