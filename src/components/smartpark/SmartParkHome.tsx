import {
  ArrowLeft,
  BookmarkCheck,
  Car,
  ChevronRight,
  CircleAlert,
  Clock,
  ShieldAlert,
  SlidersVertical,
  Sparkles,
  Ticket,
} from 'lucide-react';
import type { ParkingZone, SavedVehicle } from '../../types/smartpark';

interface SmartParkHomeProps {
  onBack: () => void;
  onNavigateToFindParking: () => void;
  onNavigateToMyVehicle: () => void;
  onOpenOverflowRequest: () => void;
  onOpenStaffControls: () => void;
  parkingZones: ParkingZone[];
  savedVehicle: SavedVehicle | null;
}

export function SmartParkHome({
  onBack,
  onNavigateToFindParking,
  onNavigateToMyVehicle,
  onOpenOverflowRequest,
  onOpenStaffControls,
  parkingZones,
  savedVehicle,
}: SmartParkHomeProps) {
  const studentZones = parkingZones.filter((zone) => zone.category === 'student');

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#FFFDF7] text-slate-800">
      <div className="shrink-0 flex items-center justify-between border-b border-amber-100/70 bg-white/95 px-4 py-3 backdrop-blur-md z-10">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-base font-bold text-slate-900 leading-tight">SmartPark</h1>
            <p className="text-[11px] text-[#929292]">Find your parking. Save your time.</p>
          </div>
        </div>
        <button
          onClick={onOpenStaffControls}
          className="flex items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-2.5 py-1 text-[11px] font-semibold text-purple-700 hover:bg-purple-100 transition-colors"
          title="Simulate Staff Occupancy updates"
        >
          <SlidersVertical className="h-3 w-3" />
          <span>Staff View</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar">
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-900 shadow-2xs">
          <div className="flex items-start gap-2">
            <CircleAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold tracking-tight">DEMO MODE — Sample parking data only</p>
              <p className="text-[11px] text-amber-800/80 mt-0.5">
                Parking occupancy is not live. Prototype designed for INT335 Design Thinking
                academic evaluation.
              </p>
            </div>
          </div>
        </div>

        <div
          onClick={onNavigateToFindParking}
          className="relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-r from-[#FF817C] via-[#FF9E79] to-[#FFD878] p-5 text-white shadow-[0_4px_16px_rgba(255,129,124,0.3)] transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                <Sparkles className="h-3 w-3" />
                Intelligent Allocation
              </span>
              <h2 className="text-xl font-extrabold text-[#292929]">Find Parking</h2>
              <p className="text-xs text-[#292929]/80 max-w-[210px]">
                Choose your academic block for personalized walking distance recommendations.
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#292929] text-white shadow-md">
              <Car className="h-6 w-6 text-[#FFC58F]" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-2 text-xs font-bold text-[#292929]">
            <span>Start Route &amp; Availability Check</span>
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>

        <div
          onClick={onNavigateToMyVehicle}
          className="cursor-pointer rounded-2xl border border-amber-100 bg-white p-4 shadow-sm hover:border-amber-200 transition-all active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#FF817C]">
                <BookmarkCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">My Parked Vehicle</h3>
                {savedVehicle ? (
                  <p className="text-xs font-semibold text-emerald-600">
                    Parked at {savedVehicle.zoneName} · {savedVehicle.row}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">No active parking spot saved yet</p>
                )}
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-400" />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Student Permitted Zones (Reported Sample Status)
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Live updates</span>
          </div>

          <div className="space-y-3">
            {studentZones.map((zone) => {
              const isFull = zone.status === 'full';
              const isNearlyFull = zone.status === 'nearly_full';
              const occupancyPct = Math.round((zone.occupiedSpaces / zone.totalCapacity) * 100);

              let badgeClass = 'bg-emerald-100 text-emerald-800 border-emerald-200';
              let badgeLabel = 'Available';
              let barClass = 'bg-emerald-500';

              if (isFull) {
                badgeClass = 'bg-rose-100 text-rose-800 border-rose-200';
                badgeLabel = 'Full';
                barClass = 'bg-rose-500';
              } else if (isNearlyFull) {
                badgeClass = 'bg-amber-100 text-amber-800 border-amber-200';
                badgeLabel = 'Nearly Full';
                barClass = 'bg-amber-500';
              }

              return (
                <div
                  key={zone.id}
                  className={`rounded-2xl border p-4 bg-white transition-all shadow-xs ${
                    isFull ? 'border-rose-100' : 'border-amber-100'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{zone.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{zone.description}</p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeClass}`}
                    >
                      {badgeLabel}
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                      <span>Occupancy: {occupancyPct}%</span>
                      <span className="font-mono">
                        {zone.occupiedSpaces} / {zone.totalCapacity} spots
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${barClass}`}
                        style={{ width: `${occupancyPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>Updated: {zone.lastUpdated}</span>
                    </div>
                    <span className="font-medium text-slate-500">Authorized for Day Scholars</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-bold text-slate-900 mb-1.5">
            <ShieldAlert className="h-4 w-4 text-amber-600" />
            <span>Campus Parking Authorization Policy</span>
          </div>
          <ul className="space-y-1 text-[11px] text-slate-600 list-disc list-inside">
            <li>
              Day scholar students are authorized to park{' '}
              <strong>only at Main Gate and Block 55</strong>.
            </li>
            <li>
              Faculty bays (Food Square, Admission Block, Block 25, Law Gate) are strictly
              reserved.
            </li>
            <li>
              If student zones are full, temporary overflow must be requested via security pass.
            </li>
          </ul>
          <button
            onClick={onOpenOverflowRequest}
            className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#FF817C] hover:underline"
          >
            <Ticket className="h-3.5 w-3.5" />
            <span>Request Temporary Event / Overflow Pass →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
