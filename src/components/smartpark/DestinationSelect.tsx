import { useState } from 'react';
import { ArrowLeft, Building, Check, ChevronRight, CircleAlert, Search } from 'lucide-react';
import { ACADEMIC_DESTINATIONS } from '../../data/campusData';
import type { AcademicDestination } from '../../types/smartpark';

interface DestinationSelectProps {
  onBack: () => void;
  onSelectDestination: (destination: AcademicDestination) => void;
  initialDestinationId?: string;
}

export function DestinationSelect({
  onBack,
  onSelectDestination,
  initialDestinationId,
}: DestinationSelectProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialDestinationId || ACADEMIC_DESTINATIONS[0].id
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredDestinations = ACADEMIC_DESTINATIONS.filter(
    (dest) =>
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.blockName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#FFFDF7] text-slate-800">
      <div className="shrink-0 flex items-center gap-3 border-b border-amber-100/70 bg-white/95 px-4 py-3 backdrop-blur-md z-10">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-base font-bold text-slate-900 leading-tight">Select Destination</h1>
          <p className="text-[11px] text-[#929292]">Step 1 of 3: Academic Location</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar">
        <div>
          <h2 className="text-xl font-bold text-[#292929]">Where are you headed?</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            SmartPark calculates real walking distances to recommend the most convenient authorized
            parking space.
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search block, department, or library..."
            className="w-full rounded-2xl border border-amber-200/80 bg-white py-2.5 pl-10 pr-4 text-xs font-medium text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-[#FF817C] focus:outline-hidden"
          />
        </div>

        <div className="space-y-2.5">
          {filteredDestinations.map((dest) => {
            const isSelected = selectedId === dest.id;
            const mainGateDist = dest.distances['main-gate'];
            const block55Dist = dest.distances['block-55'];

            return (
              <div
                key={dest.id}
                onClick={() => {
                  setSelectedId(dest.id);
                  setErrorMsg(null);
                }}
                className={`relative flex cursor-pointer flex-col rounded-2xl p-3.5 transition-all shadow-2xs ${
                  isSelected
                    ? 'border-2 border-[#FF817C] bg-white ring-2 ring-[#FF817C]/20'
                    : 'border border-[#F3EBDD] bg-white hover:border-amber-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                        isSelected ? 'bg-[#FF817C] text-white' : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      <Building className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{dest.name}</h3>
                      <p className="text-[11px] text-slate-500">{dest.blockName}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                        isSelected
                          ? 'border-[#FF817C] bg-[#FF817C] text-white'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-500">
                  <span className="truncate max-w-[170px] text-slate-600 font-medium">
                    {dest.department}
                  </span>
                  <div className="flex items-center gap-2 font-mono">
                    <span>Main Gate: ~{mainGateDist?.walkMinutes}m</span>
                    <span>·</span>
                    <span>Blk 55: ~{block55Dist?.walkMinutes}m</span>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredDestinations.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-400">
              No academic destination matches &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700">
            <CircleAlert className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="pt-2">
          <button
            onClick={() => {
              const found = ACADEMIC_DESTINATIONS.find((d) => d.id === selectedId);
              if (found) {
                setErrorMsg(null);
                onSelectDestination(found);
              } else {
                setErrorMsg('Please select your academic destination to proceed.');
              }
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF817C] via-[#FF9E79] to-[#FFD878] py-3.5 text-sm font-extrabold text-[#292929] shadow-lg shadow-[#FF817C]/20 transition-all hover:opacity-95 active:scale-98"
          >
            <span>Find Suitable Parking</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
