import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarPlus, 
  CalendarDays, 
  Ticket, 
  Tags, 
  Users, 
  QrCode, 
  Undo2, 
  Star, 
  Wand2, 
  Settings,
  X
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useApp } from '../../context/AppContext';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Create Event', href: '/create-event', icon: CalendarPlus },
  { name: 'Manage Events', href: '/manage-events', icon: CalendarDays },
  { name: 'Ticket Management', href: '/ticket-management', icon: Ticket },
  { name: 'Discount Coupons', href: '/coupons', icon: Tags },
  { name: 'Attendees', href: '/attendee', icon: Users },
  { name: 'QR Check-in', href: '/check-in', icon: QrCode },
  { name: 'Refund Requests', href: '/refunds', icon: Undo2 },
  { name: 'Reviews & Ratings', href: '/ratings', icon: Star },
  { name: 'AI Tools', href: '/ai-tools', icon: Wand2 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar({ open, setOpen }) {
  const { profile } = useApp();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/80 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:w-72 flex flex-col",
        open ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-border justify-between lg:justify-center">
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
            EventSphere
          </span>
          <button className="lg:hidden text-slate-500 hover:text-slate-700 dark:hover:text-slate-300" onClick={() => setOpen(false)}>
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/50"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn(
                      "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                      isActive
                        ? "text-indigo-700 dark:text-indigo-400"
                        : "text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
                    )}
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        
        {/* User profile compact */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
            <img
              className="h-10 w-10 rounded-full bg-slate-200"
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=6366f1&color=fff`}
              alt="Admin Profile"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{profile.name}</p>
              <p className="text-xs text-slate-500 truncate">{profile.email}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
