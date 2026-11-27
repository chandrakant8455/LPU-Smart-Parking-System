import { useState } from 'react';
import { ArrowLeft, Bookmark, ChevronRight, CircleAlert, CircleCheck } from 'lucide-react';
import type { ParkingZone, SavedVehicle, VehicleType } from '../../types/smartpark';

interface SaveVehicleProps {
  zone: ParkingZone;
  onBack: () => void;
  onSaveSuccess: (vehicle: SavedVehicle) => void;
  initialVehicle: SavedVehicle | null;
}

const ROW_PRESETS = ['Row A', 'Row B', 'Row C', 'Row D', 'Row E', 'Bay 12'];

const VEHICLE_TYPES: { id: VehicleType; label: string }[] = [
  { id: 'two_wheeler', label: 'Two-Wheeler / Bike' },
  { id: 'four_wheeler', label: 'Car / 4-Wheeler' },
  { id: 'bicycle', label: 'Bicycle / EV' },
];

const VEHICLE_COLORS = ['Black', 'White', 'Silver', 'Blue', 'Red', 'Grey'];

export function SaveVehicle({
  zone,
  onBack,
  onSaveSuccess,
  initialVehicle,
}: SaveVehicleProps) {
  const [row, setRow] = useState(initialVehicle?.row || 'Row B');
  const [landmark, setLandmark] = useState(
    initialVehicle?.landmark || 'Near Pillar P-14 & North Tree Line'
  );
  const [vehicleType, setVehicleType] = useState<VehicleType>(
    initialVehicle?.vehicleType || 'two_wheeler'
  );
  const [vehicleColor, setVehicleColor] = useState(initialVehicle?.vehicleColor || 'Black');
  const [vehicleDescription, setVehicleDescription] = useState(
    initialVehicle?.vehicleDescription || 'Royal Enfield Hunter 350'
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [savedData, setSavedData] = useState<SavedVehicle | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!row.trim()) {
      setErrorMsg('Please provide a parking row or slot (e.g., Row B).');
      return;
    }
    if (!landmark.trim()) {
      setErrorMsg('Please provide a nearby landmark to help find your vehicle later.');
      return;
    }

    setErrorMsg(null);
    const vehicleRecord: SavedVehicle = {
      zoneId: zone.id,
      zoneName: zone.name,
      row: row.trim(),
      landmark: landmark.trim(),
      vehicleType,
      vehicleColor,
      vehicleDescription: vehicleDescription.trim() || undefined,
      savedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    try {
      localStorage.setItem('lpu_smartpark_vehicle', JSON.stringify(vehicleRecord));
    } catch (err) {
      console.warn('Could not save to localStorage', err);
    }

    setSavedData(vehicleRecord);
    setShowSuccessModal(true);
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
            <h1 className="text-base font-bold text-slate-900 leading-tight">Save My Vehicle</h1>
            <p className="text-[11px] text-[#929292]">Remember your parked location</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
          {zone.name.replace(' Parking', '')}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs text-amber-900">
          <p className="font-bold">Locate vehicle anytime</p>
          <p className="text-[11px] text-amber-800/80 mt-0.5">
            Your saved slot details are securely stored locally on this device so you can navigate
            back after classes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Confirmed Parking Zone
            </label>
            <input
              type="text"
              readOnly
              value={zone.name}
              className="w-full rounded-xl border border-slate-200 bg-slate-100 py-2.5 px-3.5 text-xs font-bold text-slate-600 focus:outline-hidden"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700">
                Row / Slot Identifier <span className="text-rose-500">*</span>
              </label>
              <span className="text-[10px] text-slate-400">e.g., Row B</span>
            </div>
            <input
              type="text"
              value={row}
              onChange={(e) => setRow(e.target.value)}
              placeholder="e.g. Row B, Bay 4"
              className="w-full rounded-xl border border-amber-200/90 bg-white py-2.5 px-3.5 text-xs font-semibold text-slate-900 focus:border-[#FF817C] focus:outline-hidden"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {ROW_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRow(preset)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    row === preset
                      ? 'bg-[#FF817C] text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nearby Landmark or Pillar <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g., Near Pillar P-14, Security Gate 2"
              className="w-full rounded-xl border border-amber-200/90 bg-white py-2.5 px-3.5 text-xs font-semibold text-slate-900 focus:border-[#FF817C] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Vehicle Type</label>
            <div className="grid grid-cols-3 gap-2">
              {VEHICLE_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setVehicleType(item.id)}
                  className={`rounded-xl p-2.5 text-center text-xs font-bold transition-all ${
                    vehicleType === item.id
                      ? 'border-2 border-[#FF817C] bg-orange-50/70 text-slate-900 shadow-2xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Vehicle Color</label>
            <div className="flex flex-wrap gap-2">
              {VEHICLE_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setVehicleColor(color)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    vehicleColor === color
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Vehicle Description / Model (Optional)
            </label>
            <input
              type="text"
              value={vehicleDescription}
              onChange={(e) => setVehicleDescription(e.target.value)}
              placeholder="e.g. Royal Enfield, Honda Activa 6G, Swift"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 px-3.5 text-xs font-medium text-slate-800 focus:border-[#FF817C] focus:outline-hidden"
            />
            <p className="mt-1 text-[10px] text-slate-400">
              No registration number required for privacy.
            </p>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700">
              <CircleAlert className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF817C] via-[#FF9E79] to-[#FFD878] py-3.5 text-sm font-extrabold text-[#292929] shadow-lg shadow-[#FF817C]/20 transition-all hover:opacity-95 active:scale-98"
            >
              <Bookmark className="h-4 w-4" />
              <span>Save Parking Location</span>
            </button>
          </div>
        </form>
      </div>

      {showSuccessModal && savedData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 text-center shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-xs mb-3">
              <CircleCheck className="h-8 w-8 stroke-[2.5]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Parking Location Saved!</h3>
            <p className="text-xs text-slate-500 mt-1">
              Your vehicle coordinates at <strong>{savedData.zoneName}</strong> have been recorded.
            </p>

            <div className="my-4 rounded-2xl bg-amber-50/70 p-3.5 text-left border border-amber-200/80 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Zone:</span>
                <span className="font-bold text-slate-800">{savedData.zoneName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Row / Slot:</span>
                <span className="font-extrabold text-[#FF817C] font-mono">{savedData.row}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Landmark:</span>
                <span className="font-medium text-slate-800 truncate max-w-[170px]">
                  {savedData.landmark}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Saved Time:</span>
                <span className="font-mono text-slate-600">{savedData.savedAt}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowSuccessModal(false);
                onSaveSuccess(savedData);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800"
            >
              <span>View in &ldquo;My Parked Vehicle&rdquo;</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
