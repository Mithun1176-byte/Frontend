import { Search, Bell, Settings } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex justify-between items-center px-6 h-16 bg-surface-container/30 backdrop-blur-xl border-b border-white/10 shrink-0">
      <div className="flex items-center gap-4 md:hidden">
        <span className="font-display font-bold text-primary tracking-tight">FacultyPortal</span>
      </div>
      <div className="hidden md:flex items-center w-full max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          <input 
            type="text" 
            placeholder="Search courses, students..." 
            className="w-full bg-surface-variant/30 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-on-surface focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-on-surface-variant"
          />
        </div>
      </div>
      <div className="flex items-center gap-4 ml-auto">
        <button className="text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 p-2 rounded-full hidden sm:block">
          <Bell size={20} />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 p-2 rounded-full hidden sm:block">
          <Settings size={20} />
        </button>
        <div className="h-8 w-8 rounded-full border border-white/20 overflow-hidden">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaTlAwsDYRBrZhJMZCnEoX4qC7irjk2gtBSFBjoh39adlCQdpLzskIOw62wqW5MgAW6_0UahVZp_mNdpcso0aUcqUMJbKW1NjR7xTNJwz7eeFsPhCTWRO7lpj6jE6KVCjay2UsLBXHSG93Oql3W8VIYvZs2Y3hdAPLSJa4swztUAuIpwQO-sAHOF3HFckhCl9r7SarvGc0uZd96kN_1Rh5-Xf6WTtvkr0fNAYNwy6rGMYdEX0GEBjrJvO7VTS_-kMyRh6d-VZ67apK" 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
