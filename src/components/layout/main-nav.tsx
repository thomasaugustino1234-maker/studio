"use client";

import { usePathname } from 'next/navigation';
import { LayoutGrid, Target, Signal, Link as LinkIcon, Gamepad2, User } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';

const menuItems = [
  { href: "/", icon: LayoutGrid, label: "Home", tooltip: "Home" },
  { href: "/quests", icon: Target, label: "Quests", tooltip: "Quests" },
  { href: "/progress", icon: Signal, label: "Progress", tooltip: "Progress" },
  { href: "/library", icon: LinkIcon, label: "Library", tooltip: "Library" },
  { href: "/shop", icon: Gamepad2, label: "Shop", tooltip: "Shop" },
  { href: "/profile", icon: User, label: "Profile", tooltip: "Profile" },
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
