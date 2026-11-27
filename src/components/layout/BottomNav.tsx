import { LayoutGrid, ListCheck, Newspaper, PenLine } from 'lucide-react';
import type { BottomTab } from '../../types/smartpark';

interface BottomNavProps {
  activeTab: BottomTab;
  onTabChange: (tab: BottomTab) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs: {
    id: BottomTab;
    label: string;
    renderIcon: (active: boolean) => React.ReactNode;
  }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      renderIcon: (active) => (
        <LayoutGrid
          className={`h-5 w-5 transition-colors ${active ? 'text-[#FF817C]' : 'text-[#929292]'}`}
          strokeWidth={active ? 2.5 : 2}
        />
      ),
    },
    {
      id: 'happenings',
      label: 'Happenings',
      renderIcon: (active) => (
        <Newspaper
          className={`h-5 w-5 transition-colors ${active ? 'text-[#FF817C]' : 'text-[#929292]'}`}
          strokeWidth={active ? 2.5 : 2}
        />
      ),
    },
    {
      id: 'rms',
      label: 'RMS',
      renderIcon: (active) => (
        <PenLine
          className={`h-5 w-5 transition-colors ${active ? 'text-[#FF817C]' : 'text-[#929292]'}`}
          strokeWidth={active ? 2.5 : 2}
        />
      ),
    },
    {
      id: 'marks',
      label: 'View Marks',
      renderIcon: (active) => (
        <ListCheck
          className={`h-5 w-5 transition-colors ${active ? 'text-[#FF817C]' : 'text-[#929292]'}`}
          strokeWidth={active ? 2.5 : 2}
        />
      ),
    },
  ];

  return (
    <nav className="shrink-0 w-full border-t border-slate-100 bg-white/95 backdrop-blur-md z-30">
      <div className="grid grid-cols-4 items-center h-14">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center py-1 transition-transform active:scale-95"
            >
              {tab.renderIcon(isActive)}
              <span
                className={`mt-1 text-[10px] font-semibold tracking-tight transition-colors ${
                  isActive ? 'text-[#FF817C]' : 'text-[#929292]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
