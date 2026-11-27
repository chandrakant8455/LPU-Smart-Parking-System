import { useState } from 'react';
import { CircleCheck, Clock, HeartHandshake, MapPin, X } from 'lucide-react';
import { TODAY_TIMETABLE } from '../../data/campusData';
import type { TimetableEntry } from '../../types/smartpark';

interface TimetableSectionProps {
  onSelectDestinationForClass: (destinationId: string) => void;
}

export function TimetableSection({ onSelectDestinationForClass }: TimetableSectionProps) {
  const [selectedCourse, setSelectedCourse] = useState<TimetableEntry | null>(null);
  const [showYourDost, setShowYourDost] = useState(false);

  const mapClassroomToBlock = (classroom: string) => {
    if (classroom.startsWith('25')) return 'block-25';
    if (classroom.startsWith('33') || classroom.startsWith('34')) return 'block-34';
    return 'block-25';
  };

  return (
    <section className="px-4 py-3">
      <div className="flex items-center justify-between pb-2.5">
        <h2 className="text-base font-bold tracking-tight text-[#292929]">Today's Timetable</h2>
        <button
          onClick={() => setShowYourDost(true)}
          className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF817C] to-[#FFC58F] px-3.5 py-1 text-xs font-semibold text-white shadow-xs transition-transform active:scale-95 hover:opacity-95"
        >
          <span>Your Dost</span>
        </button>
      </div>

      <div className="flex gap-3.5 overflow-x-auto pb-2 pt-1 no-scrollbar -mx-4 px-4 snap-x snap-mandatory">
        {TODAY_TIMETABLE.map((entry) => (
          <div
            key={entry.courseCode}
            onClick={() => setSelectedCourse(entry)}
            className="relative min-w-[210px] w-[210px] flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-r from-[#FF817C] via-[#FF9E79] to-[#FFD878] p-3.5 shadow-[0_4px_12px_rgba(255,129,124,0.22)] transition-all hover:scale-[1.01] active:scale-[0.99] snap-start"
          >
            <div className="pointer-events-none absolute right-2 top-2 opacity-15">
              <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#292929" strokeWidth="1.2">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                <path d="M6 6h10" />
                <path d="M6 10h10" />
                <path d="M6 14h6" />
              </svg>
            </div>

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-[#292929]">
                  {entry.courseCode}
                </h3>
                <p className="text-xs font-semibold text-[#292929]/80 mt-0.5">{entry.classroom}</p>
              </div>
            </div>

            <div className="relative z-10 my-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                <span>{entry.status}</span>
              </span>
            </div>

            <div className="-mx-3.5 -mb-3.5 mt-2 flex items-center justify-center bg-[#292929] py-1.5 px-2 text-white">
              <span className="text-[11px] font-semibold tracking-wider font-mono">
                {entry.timing}
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  Course Session
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedCourse.courseCode} — {selectedCourse.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCourse(null)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
                aria-label="Close course modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <Clock className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-xs text-slate-400">Classroom & Timing</p>
                  <p className="font-semibold text-slate-800">
                    Room {selectedCourse.classroom} · {selectedCourse.timing}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-3">
                <CircleCheck className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-xs text-slate-400">Status</p>
                  <p className="font-semibold text-emerald-700">
                    {selectedCourse.status} (95% Overall Attendance)
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                onSelectDestinationForClass(mapClassroomToBlock(selectedCourse.classroom));
                setSelectedCourse(null);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF817C] to-[#FFC58F] py-2.5 text-xs font-bold text-white shadow-md active:scale-98"
            >
              <MapPin className="h-4 w-4" />
              <span>Find Parking for Block {selectedCourse.classroom.split('-')[0]}</span>
            </button>
          </div>
        </div>
      )}

      {showYourDost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-rose-500" />
                <h3 className="text-base font-bold text-slate-800">Your Dost — LPU Wellness</h3>
              </div>
              <button
                onClick={() => setShowYourDost(false)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
                aria-label="Close Your Dost modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="my-3 text-xs text-slate-600 leading-relaxed">
              YourDOST is an online counseling and emotional wellness platform available for all LPU
              students. Connect with psychologists, career coaches, and peer counselors 24/7.
            </p>
            <div className="rounded-xl bg-rose-50 p-3 text-xs text-rose-800 mb-4">
              <span className="font-bold">24x7 Helpline:</span> 1800-419-3678 (Free confidential
              student toll-free)
            </div>
            <button
              onClick={() => setShowYourDost(false)}
              className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
