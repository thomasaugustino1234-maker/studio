"use client";

import React, { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from '@/components/ui/sidebar';
import { MoreHorizontal, User, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function UserProfile() {
  const { state } = useSidebar();
  const [profile, setProfile] = useState({ name: 'Jacob', username: '@jacob_lingo', avatarId: 'user-avatar' });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedProfile = localStorage.getItem('lingolink-profile');
    if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile);
        setProfile(p => ({ ...p, name: parsedProfile.name, username: parsedProfile.username, avatarId: parsedProfile.avatarId }));
    }
  }, []);

  const userAvatar = PlaceHolderImages.find(img => img.id === profile.avatarId) || PlaceHolderImages.find(img => img.id === 'user-avatar');

  const menuContent = (
    <DropdownMenuContent side="right" align="start" className="w-56">
      <DropdownMenuLabel>
        <div className="flex flex-col space-y-1">
          <p className="text-sm font-medium leading-none">{profile.name}</p>
          <p className="text-xs leading-none text-muted-foreground">
            {profile.username}
          </p>
        </div>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem asChild>
          <Link href="/profile">
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/settings">
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <LogOut className="mr-2 h-4 w-4" />
        <span>Log out</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  );

  if (state === 'collapsed') {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="w-full justify-start p-2">
            <Avatar className="h-8 w-8">
              {isClient && userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
              <AvatarFallback>{isClient ? profile.name.charAt(0) : 'J'}</AvatarFallback>
            </Avatar>
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </DropdownMenuTrigger>
        {menuContent}
      </DropdownMenu>
    );
  }

  return (
    <div className="flex items-center justify-between p-2">
      <div className="flex items-center gap-2 overflow-hidden">
        <Avatar className="h-8 w-8">
          {isClient && userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
          <AvatarFallback>{isClient ? profile.name.charAt(0) : 'J'}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col truncate">
          <span className="text-sm font-semibold truncate">{profile.name}</span>
          <span className="text-xs text-muted-foreground truncate">{profile.username}</span>
        </div>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </DropdownMenuTrigger>
        {menuContent}
      </DropdownMenu>
    </div>
  );
}
