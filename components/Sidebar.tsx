'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  MessageSquare,
  Bot,
  Plug,
  Users,
  CreditCard,
  Settings,
} from 'lucide-react';

const navigation = [
  { name: 'Tableau de bord', href: '/', icon: LayoutDashboard },
  { name: 'Conversations', href: '/chat', icon: MessageSquare },
  { name: 'Configuration IA', href: '/ai-config', icon: Bot },
  { name: 'Intégrations', href: '/integrations', icon: Plug },
  { name: 'Équipe', href: '/team', icon: Users },
  { name: 'Facturation', href: '/billing', icon: CreditCard },
  { name: 'Paramètres', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col bg-[#075E54] text-white">
      <div className="flex h-16 items-center justify-center border-b border-[#128C7E] px-4">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Bot className="h-6 w-6 text-[#25D366]" />
          AI Commerce
        </h1>
      </div>
      <nav className="flex-1 space-y-1 px-2 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center rounded-md px-2 py-2 text-sm font-medium ${
                isActive
                  ? 'bg-[#128C7E] text-white'
                  : 'text-gray-300 hover:bg-[#128C7E] hover:text-white'
              }`}
            >
              <item.icon
                className={`mr-3 h-5 w-5 flex-shrink-0 ${
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                }`}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-[#128C7E] p-4">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-[#25D366] flex items-center justify-center text-white font-bold">
            MC
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">Boutique Dakar</p>
            <p className="text-xs text-gray-300">Plan Pro</p>
          </div>
        </div>
      </div>
    </div>
  );
}
