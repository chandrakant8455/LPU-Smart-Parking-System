import { useEffect, useState } from 'react';
import { ArrowLeft, RotateCcw, SlidersVertical } from 'lucide-react';
import type { ParkingZone, ZoneStatus } from '../../types/smartpark';

interface StaffConsoleProps {
  parkingZones: ParkingZone[];
  onUpdateZones: (zones: ParkingZone[]) => void;
  onResetZones: () => void;
  onReturnToStudentView: () => void;
}

export function StaffConsole({
  parkingZones,
  onUpdateZones,
  onResetZones,
  onReturnToStudentView,
}: StaffConsoleProps) {
  const [zones, setZones] = useState<ParkingZone[]>(parkingZones);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setZones(parkingZones);
  }, [parkingZones]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const computeStatus = (occupied: number, total: number): ZoneStatus => {
    if (occupied >= total) return 'full';
    if (occupied >= total * 0.85) return 'nearly_full';
    return 'available';
  };

  const handleOccupancyChange = (zoneId: string, nextValue: number) => {
    const updated = zones.map((zone) => {
      if (zone.id === zoneId) {
        const clamped = Math.max(0, Math.min(nextValue, zone.totalCapacity));
        const status = computeStatus(clamped, zone.totalCapacity);
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return {
          ...zone,
          occupiedSpaces: clamped,
          status,
          lastUpdated: `${now} (Attendant)`,
        };
      }
      return zone;
    });
    setZones(updated);
    onUpdateZones(updated);
  };

  const applyPreset = (preset: 'default' | 'both_full' | 'main_open') => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let updated: ParkingZone[] = zones;

    if (preset === 'default') {
      updated = zones.map((z) => {
        if (z.id === 'main-gate') {
          return {
            ...z,
            occupiedSpaces: 100,
            totalCapacity: 100,
            status: 'full',
            lastUpdated: `${now} (Preset)`,
          };
        }
        if (z.id === 'block-55') {
          return {
            ...z,
            occupiedSpaces: 48,
            totalCapacity: 80,
            status: 'available',
            lastUpdated: `${now} (Preset)`,
          };
        }
        return z;
      });
      showToast('Applied Preset 1: Main Gate Full · Block 55 Available');
    } else if (preset === 'both_full') {
      updated = zones.map((z) => {
        if (z.id === 'main-gate') {
          return {
            ...z,
            occupiedSpaces: 100,
            totalCapacity: 100,
            status: 'full',
            lastUpdated: `${now} (Preset)`,
          };
        }
        if (z.id === 'block-55') {
          return {
            ...z,
            occupiedSpaces: 80,
            totalCapacity: 80,
            status: 'full',
            lastUpdated: `${now} (Preset)`,
          };
        }
        return z;
      });
      showToast('Applied Preset 2: Both Student Zones Full');
    } else if (preset === 'main_open') {
      updated = zones.map((z) =>
        z.id === 'main-gate'
          ? {
              ...z,
              occupiedSpaces: 35,
              totalCapacity: 100,
              status: 'available',
              lastUpdated: `${now} (Preset)`,
            }
          : z
      );
      showToast('Applied Preset 3: Main Gate Marked Available (35/100)');
    }

    setZones(updated);
    onUpdateZones(updated);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-slate-900 text-slate-100">
      <div className="shrink-0 flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-3 backdrop-blur-md z-10">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onReturnToStudentView}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
            aria-label="Return to student view"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-white">Staff Attendant Console</h1>
              <span className="rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 px-2 py-0.5 text-[9px] font-bold">
                SIMULATION
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Manage reported parking zone capacities</p>
          </div>
        </div>
        <button
          onClick={onReturnToStudentView}
          className="rounded-xl bg-[#FF817C] px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-[#FF9E79] transition-colors"
        >
          View as Student
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar">
        <div className="rounded-2xl border border-purple-500/30 bg-purple-950/40 p-3.5 text-xs text-purple-200">
          <div className="flex items-start gap-2">
            <SlidersVertical className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-white">Demonstration Control Mode</p>
              <p className="text-[11px] text-purple-300/80 mt-0.5">
                Adjust capacity below to test how student recommendations adapt instantly. Faculty
                zones remain strictly faculty-only regardless of occupancy.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-3.5 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Quick Demonstration Presets (INT335 Evaluation Scenarios)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <button
              onClick={() => applyPreset('default')}
              className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-left text-xs font-semibold hover:border-amber-500 transition-colors"
            >
              <span className="block font-bold text-amber-400">1. Default State</span>
              <span className="text-[10px] text-slate-400">Main Gate FULL · Block 55 OPEN</span>
            </button>
            <button
              onClick={() => applyPreset('both_full')}
              className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-left text-xs font-semibold hover:border-rose-500 transition-colors"
            >
              <span className="block font-bold text-rose-400">2. Both Zones FULL</span>
              <span className="text-[10px] text-slate-400">
                Triggers &ldquo;No Option&rdquo; guidance
              </span>
            </button>
            <button
              onClick={() => applyPreset('main_open')}
              className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-left text-xs font-semibold hover:border-emerald-500 transition-colors"
            >
              <span className="block font-bold text-emerald-400">3. Main Gate OPEN</span>
              <span className="text-[10px] text-slate-400">35/100 occupied (Available)</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Campus Parking Zones (6 Areas)
            </h3>
            <button
              onClick={onResetZones}
              className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset All</span>
            </button>
          </div>

          {zones.map((zone) => {
            const isStudent = zone.category === 'student';
            const isFull = zone.status === 'full';
            const isNearlyFull = zone.status === 'nearly_full';
            const occupancyPct = Math.round((zone.occupiedSpaces / zone.totalCapacity) * 100);

            return (
              <div
                key={zone.id}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-4 transition-all shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{zone.name}</h4>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
                          isStudent
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        }`}
                      >
                        {isStudent ? 'Day Scholar Allowed' : 'Faculty Only'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{zone.description}</p>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      isFull
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : isNearlyFull
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}
                  >
                    {zone.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="mt-3.5 rounded-xl bg-slate-900 p-3">
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-slate-300 font-sans text-[11px]">Reported Occupancy:</span>
                    <span className="font-bold text-white text-sm">
                      {zone.occupiedSpaces} / {zone.totalCapacity} ({occupancyPct}%)
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max={zone.totalCapacity}
                    value={zone.occupiedSpaces}
                    onChange={(e) => handleOccupancyChange(zone.id, parseInt(e.target.value, 10))}
                    className="w-full accent-[#FF817C] cursor-pointer"
                  />

                  <div className="mt-2.5 flex items-center justify-between gap-1.5 pt-1 border-t border-slate-800">
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleOccupancyChange(zone.id, 0)}
                        className="rounded-lg bg-slate-800 px-2 py-1 text-[10px] font-bold text-slate-300 hover:bg-slate-700"
                      >
                        Empty (0)
                      </button>
                      <button
                        onClick={() =>
                          handleOccupancyChange(zone.id, Math.round(zone.totalCapacity * 0.5))
                        }
                        className="rounded-lg bg-slate-800 px-2 py-1 text-[10px] font-bold text-slate-300 hover:bg-slate-700"
                      >
                        50%
                      </button>
                      <button
                        onClick={() => handleOccupancyChange(zone.id, zone.totalCapacity)}
                        className="rounded-lg bg-slate-800 px-2 py-1 text-[10px] font-bold text-rose-300 hover:bg-slate-700"
                      >
                        Mark FULL
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOccupancyChange(zone.id, zone.occupiedSpaces - 5)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-white hover:bg-slate-700"
                        title="Subtract 5 spots"
                      >
                        -5
                      </button>
                      <button
                        onClick={() => handleOccupancyChange(zone.id, zone.occupiedSpaces + 5)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-white hover:bg-slate-700"
                        title="Add 5 spots"
                      >
                        +5
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Last Updated: {zone.lastUpdated}</span>
                  <span className="font-mono">Allowed: {zone.allowedRoles.join(', ')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transform rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
