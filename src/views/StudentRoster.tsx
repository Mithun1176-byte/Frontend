import { ChevronLeft, ChevronRight } from 'lucide-react';
import { studentsData } from '../data';

export default function StudentRoster() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-4xl font-display font-bold text-on-surface mb-2 tracking-tight">Student Roster</h2>
          <p className="text-base text-on-surface-variant">Manage and review student allocations and status.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="px-6 py-2 rounded-full border border-white/20 text-on-surface text-sm font-medium hover:bg-white/10 transition-all">Export</button>
          <button className="px-6 py-2 rounded-full glow-button-primary text-white text-sm font-medium transition-transform">Add Student</button>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-white/5">
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Name</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">USN</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Department</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">CGPA</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider text-right">Sessions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {studentsData.map(student => (
                <tr key={student.id} className="border-b border-white/5 hover:bg-primary/5 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      {student.avatar ? (
                        <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold text-xs">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                      <span className="font-medium text-on-surface group-hover:text-primary transition-colors">{student.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-on-surface-variant">{student.usn}</td>
                  <td className="py-4 px-6 text-on-surface-variant">{student.department}</td>
                  <td className="py-4 px-6 text-on-surface">{student.cgpa.toFixed(2)}</td>
                  <td className="py-4 px-6">
                    <StatusBadge status={student.status} />
                  </td>
                  <td className="py-4 px-6 text-on-surface text-right">{student.sessions}/{student.totalSessions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="border-t border-white/5 p-4 flex items-center justify-between">
          <span className="text-xs text-on-surface-variant">Showing 1 to 5 of 142 students</span>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-on-surface-variant hover:bg-white/5 transition-colors" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(124,58,237,0.3)]">1</button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-on-surface hover:bg-white/5 transition-colors">2</button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-on-surface hover:bg-white/5 transition-colors">3</button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-on-surface-variant hover:bg-white/5 transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'Registered') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.3)]">
        {status}
      </span>
    );
  }
  if (status === 'Waitlisted') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.3)]">
        {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.3)]">
      {status}
    </span>
  );
}
