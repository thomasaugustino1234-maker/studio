import React from 'react';
import { cn } from "@/lib/utils"

const ParrotIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14.5 9.5a2 2 0 0 0-5 0" />
    <path d="M10.5 13.5a2 2 0 0 1-2-2" />
    <path d="M14 18c-3-3-3-6-1-8a4.3 4.3 0 0 1 5-1" />
    <path d="M9 13c-3-3-3-6 0-8a4.3 4.3 0 0 1 4-1" />
    <path d="M16 15a1 1 0 0 1-1 1" />
    <path d="M18 13a1 1 0 0 1-1 1" />
    <path d="M11.5 10.5a1 1 0 1 0-1-1 1 1 0 0 0 1 1Z" />
  </svg>
);


export function AppLogo() {
  return (
    <div className="flex items-center gap-3 p-2">
      <div className={cn("flex items-center justify-center p-2 bg-sidebar-primary text-sidebar-primary-foreground rounded-lg")}>
        <ParrotIcon className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold tracking-tighter text-sidebar-foreground group-data-[collapsible=icon]/sidebar:hidden font-headline">
        LingoLink
      </h1>
    </div>
  );
}
