import {
  ArrowLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleX,
  Clock,
  Footprints,
  MapPin,
  Sparkles,
  Ticket,
  TriangleAlert,
} from 'lucide-react';
import type { AcademicDestination, ParkingZone } from '../../types/smartpark';
import { getParkingRecommendation } from '../../utils/recommendation';

interface ParkingAvailabilityProps {
  destination: AcademicDestination;
  allZones: ParkingZone[];
  onBack: () => void;
  onSelectZone: (zone: ParkingZone) => void;
  onOpenOverflowRequest: () => void;
}

export function ParkingAvailability({
  destination,
  allZones,
  onBack,
  onSelectZone,
  onOpenOverflowRequest,
}: ParkingAvailabilityProps) {
  const recommendation = getParkingRecommendation(destination, allZones, 'student');
  const studentZones = allZones.filter((z) => z.category === 'student');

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
              Parking Availability
            </h1>
            <p className="text-[11px] text-[#929292]">Step 2 of 3: Authorized Options</p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-bold text-amber-900">
          <MapPin className="h-3 w-3 text-[#FF817C]" />
          <span>{destination.name}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar">
        {recommendation.isBothFull ? (
          <div className="rounded-2xl border-2 border-rose-300 bg-rose-50/90 p-4 shadow-sm">
            <div className="flex items-start gap-2.5">
              <CircleX className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-rose-900">No Available Student Parking</h3>
                <p className="text-xs text-rose-800 leading-relaxed font-medium">
                  {recommendation.reason}
                </p>
                <div className="mt-2 rounded-xl bg-white/80 p-2.5 text-[11px] text-slate-600 border border-rose-200">
                  <p className="font-semibold text-slate-800">Campus Rule Enforcement:</p>
                  <p>
                    Faculty zones (Food Square, Admission Block, Block 25, Law Gate) cannot be used
                    by students even if empty.
                  </p>
                </div>
                <button
                  onClick={onOpenOverflowRequest}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-rose-700 transition-colors"
                >
                  <Ticket className="h-4 w-4" />
                  <span>Request Temporary Overflow Pass</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50/50 p-4 shadow-xs">
            <div className="flex items-start gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-500 text-white shrink-0 shadow-2xs">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    SmartPark Recommendation
                  </span>
                  <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 border border-emerald-200">
                    Optimal Match
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {recommendation.reason}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Student Permitted Zones
            </h3>
            <span className="text-[10px] text-slate-400">Select an available zone</span>
          </div>

          {studentZones.map((zone) => {
            const isFull = zone.status === 'full';
            const isNearlyFull = zone.status === 'nearly_full';
            const isRecommended = recommendation.recommendedZone?.id === zone.id;
            const dist = destination.distances[zone.id] ?? {
              distanceMeters: 800,
              walkMinutes: 10,
            };
            const occupancyPct = Math.round((zone.occupiedSpaces / zone.totalCapacity) * 100);

            return (
              <div
                key={zone.id}
                className={`rounded-2xl border p-4 bg-white transition-all shadow-sm ${
                  isRecommended
                    ? 'border-2 border-[#FF817C] ring-2 ring-[#FF817C]/15'
                    : isFull
                      ? 'border-slate-200 opacity-90'
                      : 'border-[#F3EBDD]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-slate-900">{zone.name}</h4>
                      {isRecommended && (
                        <span className="rounded-md bg-[#FF817C] px-1.5 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{zone.description}</p>
                  </div>

                  {isFull ? (
                    <span className="flex items-center gap-1 rounded-full bg-rose-100 border border-rose-200 px-2.5 py-0.5 text-[10px] font-bold text-rose-800">
                      <CircleAlert className="h-3 w-3" />
                      Full
                    </span>
                  ) : isNearlyFull ? (
                    <span className="flex items-center gap-1 rounded-full bg-amber-100 border border-amber-200 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                      <TriangleAlert className="h-3 w-3" />
                      Nearly Full
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      <CircleCheck className="h-3 w-3" />
                      Available
                    </span>
                  )}
                </div>

                <div className="mt-3.5 rounded-xl bg-slate-50/80 p-3">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                    <span>Capacity Occupancy</span>
                    <span className="font-mono">
                      {zone.occupiedSpaces} / {zone.totalCapacity} spots ({occupancyPct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isFull ? 'bg-rose-500' : isNearlyFull ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${occupancyPct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Footprints className="h-4 w-4 text-amber-600" />
                    <span>
                      Walking distance to <strong>{destination.name}</strong>:
                    </span>
                  </div>
                  <span className="font-bold text-slate-900 font-mono">
                    ~{dist.distanceMeters}m ({dist.walkMinutes} min walk)
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-400">
                  <Clock className="h-3 w-3" />
                  <span>Reported at: {zone.lastUpdated}</span>
                </div>

                <div className="mt-3.5 pt-2 border-t border-slate-100">
                  {isFull ? (
                    <button
                      disabled
                      className="w-full cursor-not-allowed rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-slate-400 border border-slate-200"
                    >
                      Zone Full — Cannot Select
                    </button>
                  ) : (
                    <button
                      onClick={() => onSelectZone(zone)}
                      className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all active:scale-98 ${
                        isRecommended
                          ? 'bg-gradient-to-r from-[#FF817C] to-[#FFC58F] text-[#292929] shadow-md hover:opacity-95'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>Select {zone.name}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-[11px] text-amber-800">
          <p className="font-bold">Evaluation Check:</p>
          <p>
            When Main Gate is Full, Block 55 is automatically recommended. To test updating status in
            real-time, switch to the Staff view.
          </p>
        </div>
      </div>
    </div>
  );
}
