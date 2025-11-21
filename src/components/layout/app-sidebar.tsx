'use client';

import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Leaf, LayoutDashboard, Sparkles, PencilRuler } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const menuItems = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    href: '/generate',
    icon: Sparkles,
    label: 'Generate MCQs',
  },
  {
    href: '/',
    icon: PencilRuler,
    label: 'Take Quiz',
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="hidden border-r bg-muted/40 lg:block">
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">EcoLearn AI</span>
        </Link>
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                className={cn('justify-start')}
                isActive={pathname === item.href}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}
