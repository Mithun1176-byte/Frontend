export type ViewState = 'overview' | 'roster' | 'allocation' | 'attendance';

export interface Student {
  id: string;
  name: string;
  usn: string;
  department: string;
  cgpa: number;
  status: 'Registered' | 'Waitlisted' | 'Dropped';
  sessions: number;
  totalSessions: number;
  avatar: string;
}
