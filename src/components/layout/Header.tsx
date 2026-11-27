import { useState } from 'react';
import { Bell, Car, RefreshCw, X } from 'lucide-react';
import { STUDENT_PROFILE } from '../../data/campusData';
import type { UserRole } from '../../types/smartpark';

interface HeaderProps {
  userRole: UserRole;
  onToggleRole: () => void;
  onOpenNotifications: () => void;
  unreadNotificationsCount?: number;
  onOpenSmartPark: () => void;
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export function Header({
  userRole,
  onToggleRole,
  onOpenNotifications,
  unreadNotificationsCount = 6,
  onOpenSmartPark,
  title = 'Dashboard',
  showBack = false,
  onBack,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between bg-white px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {showBack ? (
          <button
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
            aria-label="Go back"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        ) : (
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex flex-col justify-center gap-1.5 p-1.5 focus:outline-hidden"
            aria-label="Open menu"
          >
            <span className="h-[3px] w-6 rounded-full bg-gradient-to-r from-[#FF817C] to-[#FFC58F]" />
            <span className="h-[3px] w-4 rounded-full bg-gradient-to-r from-[#FF817C] to-[#FFC58F]" />
            <span className="h-[3px] w-5 rounded-full bg-gradient-to-r from-[#FF817C] to-[#FFC58F]" />
          </button>
        )}

        <h1 className="text-lg font-semibold tracking-tight text-[#292929]">{title}</h1>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenNotifications}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
            aria-label="View notifications"
          >
            <Bell className="h-5 w-5 text-slate-700" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-[#FF817C] to-[#FFC58F] text-[10px] font-bold text-white shadow-xs">
                {unreadNotificationsCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative flex w-4/5 max-w-xs flex-1 flex-col bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF817C] to-[#FFD878] text-white shadow-sm font-bold text-lg">
                  {STUDENT_PROFILE.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">{STUDENT_PROFILE.name}</h3>
                  <p className="text-xs text-slate-500">
                    Reg: {STUDENT_PROFILE.registrationNo} · {STUDENT_PROFILE.program}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
              <div className="flex items-center justify-between font-semibold">
                <span>Active Role:</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    userRole === 'staff' ? 'bg-purple-600 text-white' : 'bg-emerald-600 text-white'
                  }`}
                >
                  {userRole}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-amber-800/80">
                {userRole === 'student'
                  ? 'Permitted zones: Main Gate & Block 55 only.'
                  : 'Staff Mode: Adjust reported occupancy for all 6 zones.'}
              </p>
              <button
                onClick={() => {
                  onToggleRole();
                  setDrawerOpen(false);
                }}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-900 py-1.5 text-xs font-medium text-white hover:bg-amber-800 transition-colors"
              >
                <RefreshCw className="h-3 w-3" />
                Switch to {userRole === 'student' ? 'Staff Mode' : 'Student Mode'}
              </button>
            </div>

            <nav className="flex-1 space-y-1 py-2">
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenSmartPark();
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
              >
                <Car className="h-4 w-4 text-[#FF817C]" />
                <span>SmartPark Assistant</span>
                <span className="ml-auto rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-600">
                  New
                </span>
              </button>

              <div className="border-t border-slate-100 my-2 pt-2">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  INT335 Design Thinking Project
                </p>
                <div className="mt-1 rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-800">Topic: Campus Parking Optimization</p>
                  <p>Course: INT335 Design Thinking</p>
                  <p>Evaluator Mode: Click top pill or footer scenarios to run 14-point test cases.</p>
                </div>
              </div>
            </nav>

            <div className="border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>LPU Touch Prototype v2.4</span>
              <p className="text-[10px] text-slate-400">Academic Demo · Sample Data Only</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
