import { Calendar, Plus, Minus, Save } from 'lucide-react';
import { attendanceData } from '../data';
import { useState } from 'react';

export default function AttendanceTracker() {
  const [attendance, setAttendance] = useState(attendanceData);

  const updateAttendance = (id: string, delta: number) => {
    setAttendance(prev => prev.map(s => {
      if (s.id === id) {
        const newVal = Math.max(0, s.sessionsAttended + delta);
        return { ...s, sessionsAttended: newVal };
      }
      return s;
    }));
  };

  return (
    <div className="space-y-8 pb-24 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-on-surface mb-2 tracking-tight">CS304: Advanced Algorithms</h2>
          <p className="text-lg text-on-surface-variant flex items-center gap-2">
            <Calendar size={20} />
            Week 7 - Spring Semester
          </p>
        </div>
        <div className="flex items-center gap-3 glass-card rounded-full px-6 py-2">
          <span className="text-sm font-medium text-on-surface-variant">Total Sessions:</span>
          <span className="text-2xl font-display font-bold text-primary">24</span>
        </div>
      </header>

      <div className="flex flex-col gap-4">
        {attendance.map(student => (
          <div key={student.id} className="glass-card rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4 w-full sm:w-1/3">
              <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-full object-cover border border-white/10" />
              <div>
                <h3 className="text-lg md:text-xl font-display font-semibold text-on-surface">{student.name}</h3>
                <p className="text-xs font-medium text-on-surface-variant">USN: {student.usn}</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center w-full sm:w-1/3 border-y sm:border-y-0 sm:border-x border-white/10 py-4 sm:py-0">
              <span className="text-xs font-semibold text-on-surface-variant mb-1 uppercase tracking-widest">Sessions Attended</span>
              <span className="text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary to-secondary">
                {student.sessionsAttended.toString().padStart(2, '0')}
              </span>
            </div>
            
            <div className="flex items-center justify-end gap-3 w-full sm:w-1/3">
              <button 
                onClick={() => updateAttendance(student.id, -1)}
                className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface border border-white/20 hover:bg-white/10 transition-colors"
              >
                <Minus size={24} />
              </button>
              <button 
                onClick={() => updateAttendance(student.id, 1)}
                className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface border border-white/20 hover:bg-white/10 transition-colors"
              >
                <Plus size={24} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 md:left-64 right-0 p-6 md:p-10 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none flex justify-end z-20">
        <button className="pointer-events-auto flex items-center gap-2 glow-button-primary text-white px-8 py-4 rounded-full text-sm font-semibold hover:scale-105 transition-transform">
          <Save size={20} />
          Save Changes
        </button>
      </div>
    </div>
  );
}
