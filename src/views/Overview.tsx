import { ArrowRight, Users, Calendar } from 'lucide-react';
import { ViewState } from '../types';

interface OverviewProps {
  onNavigate: (v: ViewState) => void;
}

export default function Overview({ onNavigate }: OverviewProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="flex flex-col gap-2">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-on-surface tracking-tight">
          Welcome back,<br />
          <span className="text-primary glow-text-primary">Dr. Sarah Johnson</span>
        </h1>
        <p className="text-lg text-on-surface-variant mt-2">Here is the overview for your active courses.</p>
      </section>

      <section className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-container/20 rounded-full blur-[80px] pointer-events-none group-hover:scale-110 transition-transform duration-700"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex-1 space-y-4 w-full">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">CS402</span>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/20 border border-primary/50 shadow-[0_0_10px_rgba(124,58,237,0.3)]">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                <span className="text-xs text-primary uppercase font-bold tracking-wider">Open</span>
              </div>
            </div>
            <h2 className="text-3xl font-display font-bold text-on-surface tracking-tight">Advanced Machine Learning</h2>
            <div className="pt-4 max-w-md w-full">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-on-surface-variant">Seat Occupancy</span>
                <span className="text-2xl font-bold text-on-surface">55<span className="text-lg text-on-surface-variant font-normal">/60</span></span>
              </div>
              <div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden border border-white/5 relative">
                <div className="h-full bg-gradient-to-r from-primary-container to-secondary w-[92%] relative shadow-[0_0_10px_rgba(124,58,237,0.5)] rounded-full">
                  <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/20 blur-[2px]"></div>
                </div>
              </div>
              <div className="mt-2 text-right">
                <span className="text-xs font-medium text-primary">92% Enrolled</span>
              </div>
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto">
            <button 
              onClick={() => onNavigate('roster')}
              className="w-full md:w-auto glow-button-primary px-8 py-4 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2"
            >
              View Roster
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-6 flex flex-col justify-between h-40 group hover:border-white/20 transition-colors relative overflow-hidden">
          <div className="relative z-10 flex flex-col justify-between h-full">
            <span className="text-sm font-medium text-on-surface-variant flex items-center gap-2">
              <Users size={20} /> Total Enrolled
            </span>
            <span className="text-5xl font-display font-bold text-on-surface">55</span>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6 flex flex-col justify-between h-40 group hover:border-white/20 transition-colors relative overflow-hidden">
          <div className="relative z-10 flex flex-col justify-between h-full">
            <span className="text-sm font-medium text-on-surface-variant flex items-center gap-2">
              <Calendar size={20} /> Sessions This Week
            </span>
            <span className="text-5xl font-display font-bold text-on-surface">3</span>
          </div>
        </div>
      </section>
    </div>
  );
}
