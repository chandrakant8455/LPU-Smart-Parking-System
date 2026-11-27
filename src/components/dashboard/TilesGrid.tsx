import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  Car,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Key,
  Megaphone,
  Plus,
  Receipt,
  X,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../../data/campusData';
import type { DashboardTile } from '../../types/smartpark';

interface TilesGridProps {
  tiles: DashboardTile[];
  onOpenAddTilesModal: () => void;
  onOpenSmartPark: () => void;
}

const KNOWN_DETAIL_TILES = new Set([
  'announce',
  'attendance',
  'results',
  'assignment',
  'fee-statement',
  'edu-revolution',
]);

export function TilesGrid({ tiles, onOpenAddTilesModal, onOpenSmartPark }: TilesGridProps) {
  const [activeTile, setActiveTile] = useState<DashboardTile | null>(null);

  const renderTileIcon = (iconName: string) => {
    const baseProps = { className: 'w-7 h-7 text-slate-800' };
    switch (iconName) {
      case 'Megaphone':
        return <Megaphone {...baseProps} />;
      case 'GraduationCap':
        return <GraduationCap {...baseProps} />;
      case 'Receipt':
        return <Receipt {...baseProps} />;
      case 'ClipboardCheck':
        return <ClipboardCheck {...baseProps} />;
      case 'FileText':
        return <FileText {...baseProps} />;
      case 'BarChart3':
        return <BarChart3 {...baseProps} />;
      case 'Car':
        return <Car className="w-7 h-7 text-[#FF817C]" strokeWidth={2.2} />;
      case 'Calendar':
        return <Calendar {...baseProps} />;
      case 'Building2':
        return <Building2 {...baseProps} />;
      case 'BookOpen':
        return <BookOpen {...baseProps} />;
      case 'Bus':
        return <Bus {...baseProps} />;
      case 'Key':
        return <Key {...baseProps} />;
      default:
        return <FileText {...baseProps} />;
    }
  };

  const enabledTiles = tiles.filter((tile) => tile.enabled);

  return (
    <section className="px-4 py-3 pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold tracking-tight text-[#292929]">Add More Tiles</h2>
          <p className="text-xs text-[#929292]">Click on the plus button to add menu grids.</p>
        </div>
        <button
          onClick={onOpenAddTilesModal}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#292929] text-white shadow-xs transition-transform hover:scale-105 active:scale-95"
          aria-label="Add more tiles"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-3">
        {enabledTiles.map((tile) => {
          const isSmartPark = Boolean(tile.isSmartPark);
          const isEdu = tile.id === 'edu-revolution';
          return (
            <div
              key={tile.id}
              onClick={() => {
                if (isSmartPark) {
                  onOpenSmartPark();
                } else {
                  setActiveTile(tile);
                }
              }}
              className={`relative flex flex-col items-center justify-between rounded-2xl bg-[#FFFDF7] p-2.5 pt-3.5 pb-2 transition-all cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-md hover:-translate-y-0.5 active:scale-98 min-h-[114px] ${
                isSmartPark
                  ? 'border-2 border-[#FF817C] bg-gradient-to-b from-[#FFFDF7] to-[#FFF6F5]'
                  : isEdu
                    ? 'border-2 border-[#FF817C]/70'
                    : 'border border-[#F3EBDD]'
              }`}
            >
              {tile.badge && (
                <div className="absolute -top-1.5 -right-1 z-10">
                  <span className="flex items-center justify-center rounded-md bg-gradient-to-r from-[#FF817C] to-[#FFC58F] px-1.5 py-0.5 text-[9.5px] font-bold text-white shadow-xs">
                    {tile.badge}
                  </span>
                </div>
              )}

              <div className="my-auto flex items-center justify-center pt-1">
                {renderTileIcon(tile.icon)}
              </div>

              <div
                className={`mt-2 w-full rounded-lg py-1 px-1 text-center transition-colors ${
                  isSmartPark ? 'bg-[#FF817C] text-white shadow-xs' : 'bg-[#FFC58F]/75 text-[#292929]'
                }`}
              >
                <span className="block truncate text-[11px] font-bold tracking-tight">
                  {tile.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {activeTile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  {renderTileIcon(activeTile.icon)}
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{activeTile.label}</h3>
                  <span className="text-[10px] text-slate-400">LPU Touch Student Module</span>
                </div>
              </div>
              <button
                onClick={() => setActiveTile(null)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close tile details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-4 text-xs text-slate-600">
              {activeTile.id === 'announce' && (
                <div className="space-y-2">
                  <p className="font-semibold text-slate-800">Recent Campus Announcements (10 Unread):</p>
                  <div className="rounded-xl bg-slate-50 p-2.5">
                    <p className="font-bold text-slate-900">1. Parking Advisory for Mid-Terms</p>
                    <p className="text-slate-500 text-[11px]">
                      Heavy traffic expected at Main Gate. Students are advised to use Block 55
                      Parking or university shuttle.
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5">
                    <p className="font-bold text-slate-900">
                      2. INT335 Project Presentation Schedule
                    </p>
                    <p className="text-slate-500 text-[11px]">
                      Design Thinking studio reviews commence in Block 34.
                    </p>
                  </div>
                </div>
              )}

              {activeTile.id === 'attendance' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-3 text-emerald-800">
                    <span className="font-bold text-lg">95.2 %</span>
                    <span className="text-[11px] font-semibold bg-emerald-200/80 px-2 py-0.5 rounded-full">
                      Safe Zone (&gt; 75%)
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Total Lectures Delivered: 146 · Attended: 139 · Leave: 3
                  </p>
                </div>
              )}

              {activeTile.id === 'results' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-amber-50 p-3 text-amber-800">
                    <span className="font-bold text-lg">CGPA: 8.13</span>
                    <span className="text-[11px] font-semibold bg-amber-200 px-2 py-0.5 rounded-full">
                      First Division
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Term 4 Results verified by Examination Branch. All credits cleared.
                  </p>
                </div>
              )}

              {activeTile.id === 'assignment' && (
                <div className="space-y-2">
                  <p className="font-semibold text-slate-800">8 Active Assignments:</p>
                  <div className="rounded-xl bg-slate-50 p-2.5">
                    <p className="font-bold text-slate-900">INT335 — Design Thinking CP5</p>
                    <p className="text-[11px] text-rose-500 font-semibold">
                      Due in 2 days · Status: In Progress
                    </p>
                  </div>
                </div>
              )}

              {activeTile.id === 'fee-statement' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-800">
                    <p className="font-bold">Academic Session 2024-25</p>
                    <p className="text-xs">Dues: ₹0.00 (No Outstanding Dues)</p>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Last payment receipt: #LPU-REC-94819 cleared.
                  </p>
                </div>
              )}

              {activeTile.id === 'edu-revolution' && (
                <div className="space-y-2">
                  <p className="font-semibold text-slate-800">Active MOOC & Certification Portals:</p>
                  <p className="text-slate-500 text-[11px]">
                    Coursera, NPTEL and edX course tracks synchronized with your student ID.
                  </p>
                </div>
              )}

              {!KNOWN_DETAIL_TILES.has(activeTile.id) && (
                <p>
                  Demonstration tile for {activeTile.label}. Data synchronized with student ID{' '}
                  {STUDENT_PROFILE.registrationNo}.
                </p>
              )}
            </div>

            <button
              onClick={() => setActiveTile(null)}
              className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
