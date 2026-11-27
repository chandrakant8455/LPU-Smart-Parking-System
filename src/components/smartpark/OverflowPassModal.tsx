import { useState } from 'react';
import { CircleAlert, Clock, Ticket, X } from 'lucide-react';
import { STUDENT_PROFILE } from '../../data/campusData';
import type { OverflowPassRequest } from '../../types/smartpark';

interface OverflowPassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OverflowPassModal({ isOpen, onClose }: OverflowPassModalProps) {
  const [reason, setReason] = useState('End-Term Theory & Practical Examinations');
  const [date, setDate] = useState('2026-11-04');
  const [vehicleType, setVehicleType] = useState('Two-Wheeler (Motorcycle/Scooter)');
  const [submittedPass, setSubmittedPass] = useState<OverflowPassRequest | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request: OverflowPassRequest = {
      id: `LPU-OVF-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName: STUDENT_PROFILE.name,
      registrationNo: STUDENT_PROFILE.registrationNo,
      reason,
      date,
      vehicleType,
      status: 'pending',
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setSubmittedPass(request);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-[#FF817C]" />
            <h3 className="text-base font-bold text-slate-800">
              Temporary Overflow Parking Pass
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submittedPass ? (
          <div className="my-3 space-y-3 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <Clock className="h-6 w-6 stroke-[2.2]" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Pass Request Pending Approval</h4>
            <p className="text-xs text-slate-500">
              Request Ref: <strong className="font-mono text-slate-800">{submittedPass.id}</strong>
            </p>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Applicant:</span>
                <span className="font-semibold text-slate-800">{submittedPass.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reason:</span>
                <span className="font-medium text-slate-800 truncate max-w-[170px]">
                  {submittedPass.reason}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Target Date:</span>
                <span className="font-semibold text-slate-800">{submittedPass.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="rounded-full bg-amber-200/90 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                  UNDER SECURITY REVIEW
                </span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 italic">
              Notice: Prototype simulated pass. Unapproved overflow areas cannot be used for regular
              parking.
            </p>

            <button
              onClick={() => {
                setSubmittedPass(null);
                onClose();
              }}
              className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="my-3 space-y-3">
            <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-3 text-xs text-amber-900">
              <div className="flex items-start gap-2">
                <CircleAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="font-semibold leading-relaxed">
                  Subject to university and security approval. This prototype does not issue a valid
                  parking permit.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Student Name &amp; Registration
              </label>
              <input
                type="text"
                readOnly
                value={`${STUDENT_PROFILE.name} (Reg: ${STUDENT_PROFILE.registrationNo})`}
                className="w-full rounded-xl border border-slate-200 bg-slate-100 p-2 text-xs font-medium text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Event / Exceptional Reason
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full rounded-xl border border-amber-200 p-2 text-xs font-semibold text-slate-800 focus:outline-hidden"
              >
                <option value="End-Term Theory & Practical Examinations">
                  End-Term Theory &amp; Practical Examinations
                </option>
                <option value="Placement Drive & Tech Interviews">
                  Placement Drive &amp; Tech Interviews
                </option>
                <option value="YouthVibe / University Cultural Fest">
                  YouthVibe / University Cultural Fest
                </option>
                <option value="Convocation Ceremony">Convocation Ceremony</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Required Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-amber-200 p-2 text-xs font-semibold text-slate-800 focus:outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Vehicle Classification
              </label>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full rounded-xl border border-amber-200 p-2 text-xs font-semibold text-slate-800 focus:outline-hidden"
              >
                <option value="Two-Wheeler (Motorcycle/Scooter)">
                  Two-Wheeler (Motorcycle/Scooter)
                </option>
                <option value="Four-Wheeler (Car)">Four-Wheeler (Car)</option>
                <option value="Electric Scooter / Bicycle">Electric Scooter / Bicycle</option>
              </select>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF817C] to-[#FFC58F] py-2.5 text-xs font-bold text-[#292929] shadow-md hover:opacity-95"
            >
              <span>Request Temporary Overflow Pass</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
