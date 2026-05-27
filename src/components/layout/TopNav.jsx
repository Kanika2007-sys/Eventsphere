import React, { useEffect, useState } from 'react';
import { Menu, Bell, Moon, Sun, Search } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export function TopNav({ setSidebarOpen }) {
  const [isDark, setIsDark] = useState(() => {
    return typeof window !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-card/80 backdrop-blur-md px-4 sm:px-6 shadow-sm">

      {/* Sidebar toggle */}
      <button
        type="button"
        className="text-slate-500 hover:text-slate-700 lg:hidden"
        onClick={() => setSidebarOpen?.(true)}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" />
      </button>

      {/* Search */}
      <div className="flex-1 flex items-center">
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-2.5 top-2.5 h-5 w-5 text-slate-400" />
          <Input
            type="search"
            placeholder="Search events, attendees..."
            className="pl-10 bg-slate-50 dark:bg-slate-900 border-none rounded-full h-10"
          />
        </div>
      </div>

      {/* Right side buttons */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsDark(prev => !prev)}
          className="rounded-full"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        <Button variant="ghost" size="icon" className="rounded-full relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500 border-2 border-card"></span>
        </Button>
      </div>
    </header>
  );
}