import { Minus, Plus, X } from 'lucide-react';
import type { DashboardTile } from '../../types/smartpark';

interface CustomizeTilesModalProps {
  isOpen: boolean;
  onClose: () => void;
  tiles: DashboardTile[];
  onToggleTile: (tileId: string) => void;
  onResetTiles: () => void;
}

export function CustomizeTilesModal({
  isOpen,
  onClose,
  tiles,
  onToggleTile,
  onResetTiles,
}: CustomizeTilesModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-800">Customize Dashboard Tiles</h3>
            <p className="text-xs text-slate-500">Toggle tiles to display in your 3-column grid</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
            aria-label="Close customize tiles modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="my-3 max-h-72 overflow-y-auto space-y-2 pr-1">
          {tiles.map((tile) => (
            <div
              key={tile.id}
              onClick={() => {
                if (!tile.isSmartPark) {
                  onToggleTile(tile.id);
                }
              }}
              className={`flex items-center justify-between rounded-xl p-3 border transition-all cursor-pointer ${
                tile.enabled
                  ? 'border-amber-200 bg-amber-50/40 text-slate-900'
                  : 'border-slate-100 bg-slate-50/60 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                    tile.enabled ? 'bg-[#FF817C] text-white shadow-2xs' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {tile.label.charAt(0)}
                </span>
                <div>
                  <p className="text-xs font-bold">{tile.label}</p>
                  {tile.isSmartPark && (
                    <span className="text-[10px] text-rose-500 font-semibold">
                      Required for Evaluation
                    </span>
                  )}
                </div>
              </div>

              {tile.isSmartPark ? (
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                  Fixed
                </span>
              ) : (
                <button
                  type="button"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    tile.enabled
                      ? 'bg-rose-500 text-white hover:bg-rose-600'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {tile.enabled ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
          <button
            onClick={onResetTiles}
            className="flex-1 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Reset Default
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
