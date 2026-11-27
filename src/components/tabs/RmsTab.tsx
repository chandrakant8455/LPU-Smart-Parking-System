interface RmsTabProps {
  onBackToDashboard: () => void;
}

export function RmsTab({ onBackToDashboard }: RmsTabProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar text-slate-800">
      <div className="flex items-center justify-between border-b border-amber-100 pb-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Relationship Management (RMS)</h2>
          <p className="text-xs text-slate-500">Student queries, requests & grievance tracker</p>
        </div>
        <button
          onClick={onBackToDashboard}
          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
        >
          Dashboard
        </button>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-900 space-y-2">
        <h3 className="font-bold">Lodge a Parking Suggestion / Feedback</h3>
        <p className="text-[11px] text-amber-800/80">
          Have an observation regarding Block 55 or Main Gate parking capacity? Submit an RMS ticket
          directly to Security & Transport Department.
        </p>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Your Recent Requests
        </h3>
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-slate-800">#RMS-99412</span>
            <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
              Resolved
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-800">
            SmartPark Day Scholar EV Charging Request
          </p>
          <p className="text-[11px] text-slate-500">
            Resolved by Transport Division: 6 EV charging points operational in Block 55.
          </p>
        </div>
      </div>
    </div>
  );
}
