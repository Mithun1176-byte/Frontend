/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './views/Overview';
import StudentRoster from './views/StudentRoster';
import AllocationResults from './views/AllocationResults';
import AttendanceTracker from './views/AttendanceTracker';
import { ViewState } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('overview');

  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-surface font-sans">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-10 relative">
          <div className="max-w-6xl mx-auto">
            {currentView === 'overview' && <Overview onNavigate={setCurrentView} />}
            {currentView === 'roster' && <StudentRoster />}
            {currentView === 'allocation' && <AllocationResults />}
            {currentView === 'attendance' && <AttendanceTracker />}
          </div>
        </main>
      </div>
    </div>
  );
}
