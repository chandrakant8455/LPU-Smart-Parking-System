import { useState } from 'react';
import { ChevronDown, ChevronUp, Monitor, Play, RefreshCw, Smartphone, Sparkles } from 'lucide-react';

export type EvaluationScenarioId =
  | 'reset'
  | 'step-1-2'
  | 'step-3-4'
  | 'step-5-6'
  | 'step-7-8'
  | 'step-9-10'
  | 'step-11-13'
  | 'step-14';

interface EvaluationBannerProps {
  onRunScenario: (scenarioId: EvaluationScenarioId) => void;
  isMobileFrame: boolean;
  onToggleMobileFrame: () => void;
}

const SCENARIOS: { id: EvaluationScenarioId; label: string; desc: string }[] = [
  {
    id: 'step-1-2',
    label: '1-2. Dashboard & Timetable',
    desc: 'Inspect LPU Touch UI matching reference screenshot',
  },
  {
    id: 'step-3-4',
    label: '3-4. Open SmartPark & Pick Block 25',
    desc: 'Select academic block destination',
  },
  {
    id: 'step-5-6',
    label: '5-6. View Recommendation (Block 55)',
    desc: 'Main Gate is Full -> Block 55 is recommended',
  },
  {
    id: 'step-7-8',
    label: '7-8. Schematic Route & Map',
    desc: 'View animated campus walkway to Block 25',
  },
  {
    id: 'step-9-10',
    label: '9-10. Save Spot & Verify My Vehicle',
    desc: 'Saved Row B & Landmark stored in local storage',
  },
  {
    id: 'step-11-13',
    label: '11-13. Staff Toggle -> Main Gate Open',
    desc: 'Update Main Gate to Available -> Student rec updates',
  },
  {
    id: 'step-14',
    label: '14. Both Full -> No Option Guidance',
    desc: 'Verify faculty zones are NEVER recommended to students',
  },
];

export function EvaluationBanner({
  onRunScenario,
  isMobileFrame,
  onToggleMobileFrame,
}: EvaluationBannerProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-auto">
      <div className="mx-auto flex max-w-4xl items-center justify-between bg-slate-900/95 px-3 py-1.5 text-xs text-white shadow-xl backdrop-blur-md border-b border-slate-700/60 rounded-b-xl">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-extrabold text-[#FF817C]">INT335 CP5 Evaluation:</span>
          <span className="hidden sm:inline text-slate-300 font-medium">
            LPU Touch SmartPark Prototype
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleMobileFrame}
            className="hidden sm:flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-300 hover:text-white border border-slate-700"
            title="Toggle authentic mobile phone viewport container"
          >
            {isMobileFrame ? (
              <Smartphone className="h-3 w-3 text-emerald-400" />
            ) : (
              <Monitor className="h-3 w-3 text-amber-400" />
            )}
            <span>{isMobileFrame ? 'Phone View' : 'Full Width'}</span>
          </button>

          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-center gap-1 rounded-lg bg-[#FF817C] px-2.5 py-0.5 text-[11px] font-bold text-slate-950 hover:bg-[#FF9E79] transition-colors"
          >
            <Sparkles className="h-3 w-3" />
            <span>{expanded ? 'Close Evaluation Checklist' : 'Demo 14-Step Scenarios'}</span>
            {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mx-auto max-w-4xl bg-slate-900/98 p-4 text-white shadow-2xl border-x border-b border-slate-800 rounded-b-2xl">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div>
              <h4 className="text-sm font-bold text-white">INT335 Evaluation Checkpoint Runner</h4>
              <p className="text-[11px] text-slate-400">
                Click any scenario to instantly jump to that point in the evaluation test
              </p>
            </div>
            <button
              onClick={() => onRunScenario('reset')}
              className="flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-xs text-slate-300 hover:text-white"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Reset to Step 1</span>
            </button>
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => {
                  onRunScenario(scenario.id);
                  setExpanded(false);
                }}
                className="flex flex-col text-left rounded-xl border border-slate-800 bg-slate-950 p-2.5 hover:border-[#FF817C] hover:bg-slate-900/80 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 group-hover:text-[#FF817C]">
                    {scenario.label}
                  </span>
                  <Play className="h-3 w-3 text-slate-500 group-hover:text-[#FF817C]" />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 leading-snug">{scenario.desc}</p>
              </button>
            ))}
          </div>

          <div className="mt-3 rounded-lg bg-slate-800/80 p-2.5 text-[11px] text-slate-300 flex items-center justify-between">
            <span>
              <strong>Key Principle Enforced:</strong> Day scholars may ONLY park at Main Gate or
              Block 55. Faculty parking is never suggested.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
