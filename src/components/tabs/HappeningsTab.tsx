import { Calendar } from 'lucide-react';

interface HappeningsTabProps {
  onBackToDashboard: () => void;
}

const HAPPENINGS = [
  {
    title: 'INT335 Design Thinking Project Showcase',
    date: '28 Oct 2026 · Shanti Devi Mittal Auditorium',
    category: 'Academic Studio',
    desc: 'Interactive student prototypes for Smart Campus Mobility and Student Well-Being evaluated by faculty panel.',
  },
  {
    title: 'YouthVibe Mega Fest 2026 Registrations',
    date: '02 Nov 2026 · UniMall Open Arena',
    category: 'Cultural',
    desc: 'National inter-university cultural & technical carnival with 120+ competitive events.',
  },
  {
    title: 'Automated Campus Shuttle & Parking Advisory',
    date: 'Today · Main Security Gate',
    category: 'Notice',
    desc: 'Electric shuttles running every 7 minutes between Main Gate and North Block 55.',
  },
];

export function HappeningsTab({ onBackToDashboard }: HappeningsTabProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar text-slate-800">
      <div className="flex items-center justify-between border-b border-amber-100 pb-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Campus Happenings</h2>
          <p className="text-xs text-slate-500">Official events & university newsfeed</p>
        </div>
        <button
          onClick={onBackToDashboard}
          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
        >
          Dashboard
        </button>
      </div>

      <div className="space-y-3">
        {HAPPENINGS.map((item, idx) => (
          <div key={idx} className="rounded-2xl border border-amber-100 bg-white p-4 shadow-2xs space-y-1.5">
            <span className="rounded-md bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-bold">
              {item.category}
            </span>
            <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {item.date}
            </p>
            <p className="text-xs text-slate-600 pt-1 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
