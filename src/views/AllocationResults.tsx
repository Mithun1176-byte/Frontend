import { CheckCircle2, AlertCircle, Star, Search, Download, ArrowRight, ChevronRight } from 'lucide-react';
import { allocationData } from '../data';

export default function AllocationResults() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-4xl font-display font-bold text-on-surface mb-2 tracking-tight">Allocation Results</h2>
          <p className="text-base text-on-surface-variant">Review final student placements for the current academic term.</p>
        </div>
        <button className="px-6 py-2 rounded-full glow-button-primary text-white text-sm font-medium flex items-center gap-2">
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4 text-on-surface-variant">
            <CheckCircle2 size={20} />
            <span className="text-sm font-medium">Total Allocated</span>
          </div>
          <div className="text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary to-secondary">
            342
          </div>
        </div>
        <div className="glass-card rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group border-error/20">
          <div className="absolute inset-0 bg-error/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="flex items-center gap-2 mb-4 text-error relative z-10">
            <AlertCircle size={20} />
            <span className="text-sm font-medium">Not Allocated</span>
          </div>
          <div className="text-5xl font-display font-bold text-error relative z-10">
            18
          </div>
        </div>
        <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4 text-on-surface-variant">
            <Star size={20} />
            <span className="text-sm font-medium">Avg CGPA</span>
          </div>
          <div className="text-5xl font-display font-bold text-on-surface">
            8.42
          </div>
        </div>
      </div>

      <section>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className="text-xl font-display font-semibold text-on-surface">Allocated Students</h3>
          <div className="flex items-center gap-2 glass-card rounded-full px-4 py-1.5 w-full sm:w-64">
            <Search size={18} className="text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search students..." 
              className="bg-transparent border-none text-sm text-on-surface focus:outline-none w-full placeholder:text-on-surface-variant/50"
            />
          </div>
        </div>
        
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/5 bg-white/5">
                  <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Student Name</th>
                  <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">ID Number</th>
                  <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">CGPA</th>
                  <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider text-right">Preference Got</th>
                </tr>
              </thead>
              <tbody className="text-sm text-on-surface">
                {allocationData.map((s, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6">{s.name}</td>
                    <td className="py-4 px-6 text-on-surface-variant">{s.id}</td>
                    <td className="py-4 px-6">{s.cgpa.toFixed(2)}</td>
                    <td className="py-4 px-6 text-right">
                      <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-medium ${
                        s.status === 'success' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-[0_0_10px_rgba(167,243,208,0.3)]' :
                        s.status === 'warning' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-[0_0_10px_rgba(253,230,138,0.3)]' :
                        'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_10px_rgba(124,58,237,0.3)]'
                      }`}>
                        {s.pref}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="py-4 px-6 border-t border-white/5 flex justify-center">
            <button className="text-primary text-sm font-medium hover:text-secondary transition-colors flex items-center gap-1">
              View All 342 Students <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="glass-card rounded-xl p-6 border border-error/30 shadow-[0_0_15px_rgba(255,180,171,0.15)] relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,180,171,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-error mt-1" size={24} />
              <div>
                <h3 className="text-xl font-display font-semibold text-error mb-1">Manual Intervention Required</h3>
                <p className="text-sm text-on-surface-variant">18 students could not be allocated based on their preferences and CGPA constraints.</p>
              </div>
            </div>
            <button className="px-5 py-2 rounded-full border border-error/50 text-error text-sm font-medium hover:bg-error/10 transition-colors whitespace-nowrap self-start md:self-auto">
              Resolve Pending (18)
            </button>
          </div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Liam Davies', cgpa: 6.20 },
              { name: 'Priya Sharma', cgpa: 6.15 },
              { name: 'James Wilson', cgpa: 5.90 }
            ].map((p, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-on-surface">{p.name}</p>
                  <p className="text-xs text-on-surface-variant">CGPA: {p.cgpa.toFixed(2)}</p>
                </div>
                <ChevronRight className="text-error/70" size={20} />
              </div>
            ))}
            <div className="hidden lg:flex bg-white/5 border border-white/10 rounded-lg p-4 items-center justify-between hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-on-surface">Nina Kraviz</p>
                  <p className="text-xs text-on-surface-variant">CGPA: 5.85</p>
                </div>
                <ChevronRight className="text-error/70" size={20} />
            </div>
            <div className="bg-white/5 border border-white/10 border-dashed rounded-lg p-4 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-error/80">+ 13 more</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
