import { ArrowRight, X } from 'lucide-react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSmartPark: () => void;
}

const NOTIFICATIONS = [
  {
    title: 'SmartPark Live Alert',
    desc: 'Main Gate Parking has reached 100% capacity. Please route to Block 55 Parking.',
    time: '12m ago',
    isParking: true,
  },
  {
    title: 'INT335 Studio Evaluation',
    desc: 'Your Design Thinking Prototype evaluation session is set for 01:00 PM today.',
    time: '1h ago',
  },
  {
    title: 'Attendance Verification',
    desc: 'Attendance for PEL136 marked: Present (Overall 95.2%).',
    time: '2h ago',
  },
  {
    title: 'Hostel Gatepass Notice',
    desc: 'Day scholar vehicle gate passes are valid through 09:30 PM.',
    time: '3h ago',
  },
  {
    title: 'Fee Receipt #94819',
    desc: 'Tuition installment fee receipt has been verified by accounts branch.',
    time: '1d ago',
  },
  {
    title: 'Library Book Due Reminder',
    desc: '"Design of Everyday Things" due date in 3 days.',
    time: '2d ago',
  },
];

export function NotificationsModal({
  isOpen,
  onClose,
  onOpenSmartPark,
}: NotificationsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">Notifications</h3>
            <p className="text-xs text-slate-500">6 Recent Campus Announcements</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
            aria-label="Close notifications"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="my-3 max-h-72 overflow-y-auto space-y-2.5 pr-1">
          {NOTIFICATIONS.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-3 border transition-colors ${
                item.isParking ? 'border-rose-200 bg-rose-50/50' : 'border-slate-100 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold ${
                    item.isParking ? 'text-rose-700' : 'text-slate-900'
                  }`}
                >
                  {item.title}
                </span>
                <span className="text-[10px] text-slate-400">{item.time}</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
              {item.isParking && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenSmartPark();
                  }}
                  className="mt-2 flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline"
                >
                  <span>Open SmartPark Guidance</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white mt-2"
        >
          Close
        </button>
      </div>
    </div>
  );
}
