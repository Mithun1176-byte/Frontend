import { LayoutDashboard, Users, ClipboardCheck, CalendarCheck, LogOut } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export default function Sidebar({ currentView, onNavigate }: SidebarProps) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'roster', label: 'Student Roster', icon: Users },
    { id: 'allocation', label: 'Allocation Results', icon: ClipboardCheck },
    { id: 'attendance', label: 'Attendance Tracker', icon: CalendarCheck },
  ] as const;

  return (
    <aside className="hidden md:flex flex-col w-64 h-full bg-surface-container/40 backdrop-blur-xl border-r border-white/10 shrink-0">
      <div className="p-6 mb-4">
        <div className="flex items-center gap-3 mb-6">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHNedoP60UevLqtyW8KGvGlsg87uEjUk11hYkoQlysB9mOMS6mPam8PbghlXSIKq8UnCy7zy4rASwZrI-mcLXVZe0YkTACP3q3NVoT-gV3NR09VBWUwCGaCPQ-Eb7ulLKymLV32tPRl1G9qJOitP_odu62UEDL_SEyhAoG0xlo2zL7zzZlOEWZM1JmoJkK1bNg-wIQKwd3USYz64WFV5QrxNSEaabNAZpPYN9Nk1ZUVEjZyONM87MC_eJeNSKLtLgmyK7FX-yu6mGo" alt="Logo" className="w-10 h-10 rounded-full" />
          <div>
            <h1 className="font-display text-lg font-bold text-primary leading-tight">Dean's Office</h1>
            <p className="text-xs text-on-surface-variant font-medium">Academic Admin</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map(item => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                isActive 
                  ? 'text-primary bg-primary/10 border-l-4 border-primary glass-glow-primary opacity-90' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5 border-l-4 border-transparent'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/10">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-on-surface-variant hover:text-error hover:bg-error/10 transition-all">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
