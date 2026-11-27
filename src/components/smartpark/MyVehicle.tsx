import { useState } from 'react';
import {
  ArrowLeft,
  Bike,
  Car,
  CirclePlus,
  MapPin,
  Navigation,
  PenLine,
  Trash2,
} from 'lucide-react';
import type { ParkingZone, SavedVehicle } from '../../types/smartpark';

interface MyVehicleProps {
  savedVehicle: SavedVehicle | null;
  onBack: () => void;
  onFindParking: () => void;
  onUpdateVehicle: (vehicle: SavedVehicle) => void;
  onClearVehicle: () => void;
  parkingZones?: ParkingZone[];
}

export function MyVehicle({
  savedVehicle,
  onBack,
  onFindParking,
  onUpdateVehicle,
  onClearVehicle,
}: MyVehicleProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [row, setRow] = useState(savedVehicle?.row || '');
  const [landmark, setLandmark] = useState(savedVehicle?.landmark || '');
  const [description, setDescription] = useState(savedVehicle?.vehicleDescription || '');

  const openEditModal = () => {
    if (savedVehicle) {
      setRow(savedVehicle.row);
      setLandmark(savedVehicle.landmark);
      setDescription(savedVehicle.vehicleDescription || '');
      setEditOpen(true);
    }
  };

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
            <h1 className="text-base font-bold text-slate-900 leading-tight">My Parked Vehicle</h1>
            <p className="text-[11px] text-[#929292]">Active Slot &amp; Wayfinding</p>
          </div>
        </div>
        {savedVehicle && (
          <button
            onClick={openEditModal}
            className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <PenLine className="h-3 w-3" />
            <span>Edit</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar">
        {savedVehicle ? (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-[#FF817C] via-[#FF9E79] to-[#FFD878] p-4 text-[#292929]">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#292929] text-white shadow-md">
                      {savedVehicle.vehicleType === 'two_wheeler' ? (
                        <Bike className="h-6 w-6 text-[#FFC58F]" />
                      ) : (
                        <Car className="h-6 w-6 text-[#FFC58F]" />
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-black/70">
                        Parked Vehicle
                      </span>
                      <h3 className="text-base font-black tracking-tight">
                        {savedVehicle.vehicleDescription || 'Student Vehicle'}
                      </h3>
                      <p className="text-xs font-medium text-black/80">
                        Color: {savedVehicle.vehicleColor}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-[10px] font-bold text-slate-800 font-mono">
                    {savedVehicle.savedAt}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-amber-50/70 p-3 border border-amber-200/80">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Parking Zone
                    </span>
                    <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                      {savedVehicle.zoneName}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-rose-50/70 p-3 border border-rose-200/80">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Row / Slot
                    </span>
                    <p className="text-sm font-black text-rose-600 mt-0.5 font-mono">
                      {savedVehicle.row}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100 flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#FF817C] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Nearby Landmark / Pillar
                    </span>
                    <p className="text-xs font-semibold text-slate-800 mt-0.5">
                      {savedVehicle.landmark}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 mb-1">
                    <Navigation className="h-4 w-4" />
                    <span>Return Wayfinding</span>
                  </div>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    Head towards <strong>{savedVehicle.zoneName}</strong>. Look for landmark &ldquo;
                    {savedVehicle.landmark}&rdquo; and proceed directly to{' '}
                    <strong>{savedVehicle.row}</strong>.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 p-3.5 flex items-center gap-2">
                <button
                  onClick={openEditModal}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Update Details
                </button>
                <button
                  onClick={onFindParking}
                  className="flex-1 rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  Change Location
                </button>
                <button
                  onClick={onClearVehicle}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                  title="Clear parking spot"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="my-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-amber-200 bg-white p-8 text-center shadow-xs">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#FF817C] mb-3">
              <Car className="h-8 w-8 stroke-[1.8]" />
            </div>
            <h2 className="text-base font-bold text-slate-800">
              You haven&apos;t saved your parking location yet.
            </h2>
            <p className="mt-1 text-xs text-slate-500 max-w-xs leading-relaxed">
              When you arrive on campus, use SmartPark to locate an authorized parking zone and save
              your exact bay or row number.
            </p>
            <button
              onClick={onFindParking}
              className="mt-6 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF817C] to-[#FFC58F] px-6 py-3 text-xs font-extrabold text-[#292929] shadow-md transition-all active:scale-95"
            >
              <CirclePlus className="h-4 w-4" />
              <span>Find Parking</span>
            </button>
          </div>
        )}

        {editOpen && savedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
            <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
              <h3 className="text-base font-bold text-slate-900 mb-3">
                Update Parked Vehicle Details
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const updated: SavedVehicle = {
                    ...savedVehicle,
                    row: row.trim() || savedVehicle.row,
                    landmark: landmark.trim() || savedVehicle.landmark,
                    vehicleDescription: description.trim() || undefined,
                  };
                  try {
                    localStorage.setItem('lpu_smartpark_vehicle', JSON.stringify(updated));
                  } catch (err) {
                    console.warn(err);
                  }
                  onUpdateVehicle(updated);
                  setEditOpen(false);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Row / Slot</label>
                  <input
                    type="text"
                    value={row}
                    onChange={(e) => setRow(e.target.value)}
                    className="w-full rounded-xl border border-amber-200 p-2 text-xs font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Landmark / Pillar
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="w-full rounded-xl border border-amber-200 p-2 text-xs font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Vehicle Description
                  </label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-amber-200 p-2 text-xs font-semibold"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditOpen(false)}
                    className="flex-1 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
