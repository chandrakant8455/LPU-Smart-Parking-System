interface MarksTabProps {
  onBackToDashboard: () => void;
}

const COURSE_MARKS = [
  { code: 'INT335', name: 'Design Thinking & Innovation', marks: '94 / 100', grade: 'A+' },
  { code: 'CSE320', name: 'Software Engineering', marks: '88 / 100', grade: 'A' },
  { code: 'MTH401', name: 'Discrete Mathematics', marks: '85 / 100', grade: 'A' },
  { code: 'PEL136', name: 'Communication Skills Lab', marks: '91 / 100', grade: 'A+' },
];

export function MarksTab({ onBackToDashboard }: MarksTabProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8 no-scrollbar text-slate-800">
      <div className="flex items-center justify-between border-b border-amber-100 pb-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Academic Marks & CGPA</h2>
          <p className="text-xs text-slate-500">Term 4 verified scorecards</p>
        </div>
        <button
          onClick={onBackToDashboard}
          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
        >
          Dashboard
        </button>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-[#FF817C] to-[#FFD878] p-4 text-[#292929] shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-black/60">
              Cumulative GPA
            </span>
            <h3 className="text-2xl font-black font-mono">8.13 CGPA</h3>
            <p className="text-xs font-semibold text-black/70">First Class with Distinction</p>
          </div>
          <div className="rounded-xl bg-white/70 px-3 py-1.5 text-xs font-bold text-slate-900">
            Term 4 Completed
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Course Breakdown
        </h3>
        {COURSE_MARKS.map((course) => (
          <div
            key={course.code}
            className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-2xs"
          >
            <div>
              <span className="font-mono text-xs font-extrabold text-[#FF817C]">{course.code}</span>
              <p className="text-xs font-bold text-slate-800">{course.name}</p>
            </div>
            <div className="text-right">
              <span className="block font-mono text-xs font-bold text-slate-900">
                {course.marks}
              </span>
              <span className="text-[10px] font-extrabold text-emerald-600">{course.grade}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
