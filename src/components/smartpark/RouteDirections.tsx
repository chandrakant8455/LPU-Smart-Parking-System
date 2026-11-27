import { ArrowLeft, ChevronRight, Clock, Footprints, ShieldCheck } from 'lucide-react';
import type { AcademicDestination, ParkingZone } from '../../types/smartpark';
import { CampusMap } from './CampusMap';

interface RouteDirectionsProps {
  zone: ParkingZone;
  destination: AcademicDestination;
  allZones: ParkingZone[];
  onBack: () => void;
  onConfirmZone: () => void;
}

export function RouteDirections({
  zone,
  destination,
  allZones,
  onBack,
  onConfirmZone,
}: RouteDirectionsProps) {
  const dist = destination.distances[zone.id] ?? { distanceMeters: 620, walkMinutes: 8 };

  const turnByTurnSteps =
    zone.id === 'block-55'
      ? [
          `Exit ${zone.name} through North Pedestrian Gate.`,
          'Follow the paved shaded boulevard heading southeast past Central Library (~4 min).',
          `Arrive at main front entrance of ${destination.name} (${destination.blockName}).`,
        ]
      : [
          `Exit ${zone.name} through Main Campus Corridor near GT Road Gate.`,
          'Proceed north along University Central Walkway past UniMall and Food Square (~6 min).',
          `Turn east toward courtyard entrance of ${destination.name}.`,
        ];

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#FFFDF7] text-slate-800">
      <div className="shrink-0 flex items-center justify-between border-b border-amber-100/70 bg-white/95 px-4 py-3 backdrop-blur-md z-10">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-base font-bold text-slate-900 leading-tight">
              Route &amp; Directions
            </h1>
            <p className="text-[11px] text-[#929292]">Step 3 of 3: Campus Navigation</p>
          </div>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
          <ShieldCheck className="h-3 w-3" />
          Authorized Zone
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-amber-200 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <Clock className="h-4 w-4 text-amber-600" />
              <span>Est. Walk Time</span>
            </div>
            <p className="text-xl font-extrabold text-slate-900 font-mono">
              ~{dist.walkMinutes} <span className="text-xs font-normal text-slate-500">mins</span>
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Paved student walkway</p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <Footprints className="h-4 w-4 text-rose-500" />
              <span>Distance</span>
            </div>
            <p className="text-xl font-extrabold text-slate-900 font-mono">
              ~{dist.distanceMeters}{' '}
              <span className="text-xs font-normal text-slate-500">meters</span>
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Well-lit campus route</p>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-white p-3.5 shadow-2xs space-y-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
              P
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                Starting Point (Parking)
              </span>
              <p className="text-xs font-bold text-slate-900">{zone.name}</p>
            </div>
          </div>

          <div className="ml-3.5 border-l-2 border-dashed border-amber-300 h-4" />

          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">
              📍
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                Academic Destination
              </span>
              <p className="text-xs font-bold text-slate-900">
                {destination.name} — {destination.blockName}
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Interactive Campus Route Map
            </h3>
            <span className="text-[10px] text-rose-600 font-semibold animate-pulse">
              ● Animated Walking Path
            </span>
          </div>
          <CampusMap
            selectedZone={zone}
            selectedDestination={destination}
            allZones={allZones}
            showAllZones
          />
        </div>

        <div className="rounded-2xl border border-amber-100 bg-white p-4 shadow-2xs space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Turn-by-Turn Guidance
          </h3>
          <div className="space-y-2">
            {turnByTurnSteps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-[10px] font-bold text-amber-900">
                  {idx + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-1">
          <button
            onClick={onConfirmZone}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF817C] via-[#FF9E79] to-[#FFD878] py-3.5 text-sm font-extrabold text-[#292929] shadow-lg shadow-[#FF817C]/20 transition-all hover:opacity-95 active:scale-98"
          >
            <span>Confirm Parking Zone &amp; Save Spot</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
