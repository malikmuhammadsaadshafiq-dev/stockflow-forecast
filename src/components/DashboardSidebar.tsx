'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  AlertTriangle,
  FileText,
  Calculator,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  User
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Wallet, label: 'AR/AP Timeline', href: '/dashboard?tab=ar-ap' },
  { icon: TrendingUp, label: 'Cash Forecast', href: '/dashboard?tab=forecast' },
  { icon: AlertTriangle, label: 'Cash Crunch Alerts', href: '/dashboard?tab=alerts' },
  { icon: FileText, label: 'Vendor Negotiations', href: '/dashboard?tab=vendor' },
  { icon: Calculator, label: 'Scenario Planning', href: '/dashboard?tab=scenario' },
  { icon: Calendar, label: 'Seasonal Alerts', href: '/dashboard?tab=seasonal' },
];

const bottomItems = [
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export default function DashboardSidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const NavItem = ({ item, isActive }: { item: typeof menuItems[0]; isActive: boolean }) => (
    <Link
      href={item.href}
      onClick={() => setIsMobileOpen(false)}
      className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${
        isActive
          ? 'bg-[#1B365D] text-white'
          : 'text-slate-600 hover:bg-slate-100 hover:text-[#1B365D]'
      }`}
    >
      <item.icon className={`h-5 w-5 mr-3 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#1B365D]'}`} />
      <span className="font-medium">{item.label}</span>
      {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
    </Link>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#1B365D] z-50 flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-6 w-6 text-white" />
          <span className="text-white font-bold text-lg">StockFlow</span>
        </div>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 text-white"
        >
          {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:transform-none ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Logo - Desktop */}
        <div className="hidden lg:flex items-center h-16 px-6 border-b border-slate-200">
          <TrendingUp className="h-6 w-6 text-[#1B365D] mr-2" />
          <span className="text-[#1B365D] font-bold text-xl">StockFlow</span>
        </div>

        {/* Mobile spacing */}
        <div className="h-16 lg:hidden" />

        {/* User Profile */}
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-[#1B365D] flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">Sarah Chen</p>
              <p className="text-xs text-slate-500 truncate">CFO, Midwest Distribution</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {menuItems.map((item) => (
            <NavItem 
              key={item.label} 
              item={item} 
              isActive={pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))}
            />
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-200 space-y-1">
          {bottomItems.map((item) => (
            <NavItem 
              key={item.label} 
              item={item} 
              isActive={pathname === item.href}
            />
          ))}
          <button className="w-full flex items-center px-4 py-3 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200">
            <LogOut className="h-5 w-5 mr-3 text-slate-400" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
