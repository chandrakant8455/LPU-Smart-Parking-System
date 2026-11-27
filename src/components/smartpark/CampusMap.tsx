import { Compass, Navigation } from 'lucide-react';
import type { AcademicDestination, Coordinates, ParkingZone } from '../../types/smartpark';

interface CampusMapProps {
  selectedZone: ParkingZone | null;
  selectedDestination: AcademicDestination | null;
  allZones: ParkingZone[];
  onSelectZone?: (zone: ParkingZone) => void;
  showAllZones?: boolean;
}

const ZONE_POSITIONS: Record<string, Coordinates & { label: string }> = {
  'main-gate': { x: 190, y: 380, label: 'Main Gate Parking' },
  'block-55': { x: 380, y: 100, label: 'Block 55 Parking' },
  'food-square': { x: 260, y: 270, label: 'Food Sq Parking' },
  'admission-block': { x: 110, y: 340, label: 'Admin Parking' },
  'block-25': { x: 360, y: 210, label: 'Block 25 Parking' },
  'law-gate': { x: 70, y: 170, label: 'Law Gate Parking' },
};

const DEST_POSITIONS: Record<string, Coordinates & { label: string }> = {
  'block-25': { x: 350, y: 245, label: 'Block 25' },
  'block-32': { x: 220, y: 310, label: 'Block 32' },
  'block-34': { x: 180, y: 335, label: 'Block 34' },
  'block-55': { x: 380, y: 135, label: 'Block 55' },
  'university-library': { x: 260, y: 210, label: 'Library' },
  'admission-block': { x: 120, y: 360, label: 'Admission Block' },
};

export function CampusMap({
  selectedZone,
  selectedDestination,
  allZones,
  onSelectZone,
  showAllZones = true,
}: CampusMapProps) {
  const startCoord = selectedZone ? ZONE_POSITIONS[selectedZone.id] ?? { x: 200, y: 380 } : null;
  const endCoord = selectedDestination
    ? DEST_POSITIONS[selectedDestination.id] ?? { x: 350, y: 240 }
    : null;

  let routePath = '';
  if (startCoord && endCoord) {
    const midX = (startCoord.x + endCoord.x) / 2;
    routePath = `M ${startCoord.x} ${startCoord.y} L ${midX} ${startCoord.y} L ${midX} ${endCoord.y} L ${endCoord.x} ${endCoord.y}`;
  }

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-amber-100 bg-[#FBF9F3] shadow-inner">
      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-xs">
        <Compass className="h-3.5 w-3.5 text-amber-600" />
        <span>North ↑</span>
      </div>

      <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur-xs">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span>Schematic Campus Grid</span>
      </div>

      <svg
        viewBox="0 0 500 430"
        className="w-full h-auto select-none"
        style={{ minHeight: '260px' }}
      >
        <defs>
          <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id="routeLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6B6B" />
            <stop offset="100%" stopColor="#FF9F43" />
          </linearGradient>
          <filter id="shadowFilter" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.08" />
          </filter>
        </defs>

        <rect x="15" y="15" width="470" height="400" rx="18" fill="#F4F8F3" stroke="#E2E8F0" strokeWidth="1.5" />
        <rect x="40" y="50" width="130" height="90" rx="10" fill="#E8F4E8" stroke="#D1E7DD" strokeWidth="1" />
        <text x="105" y="100" textAnchor="middle" fill="#6B9B76" fontSize="10" fontWeight="600">
          Sports Arena &amp; Grounds
        </text>
        <rect x="340" y="270" width="115" height="75" rx="8" fill="#E8F4E8" stroke="#D1E7DD" strokeWidth="1" />
        <text x="397" y="312" textAnchor="middle" fill="#6B9B76" fontSize="9" fontWeight="600">
          Green Courtyard
        </text>

        <rect x="15" y="395" width="470" height="20" fill="url(#roadGradient)" />
        <text x="250" y="409" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="600" letterSpacing="0.5">
          GRAND TRUNK ROAD (GT ROAD) — NH-1
        </text>

        <path
          d="M 190 395 L 190 280 L 260 280 L 260 170 L 380 170 L 380 30"
          stroke="#CBD5E1"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 50 170 L 450 170 M 110 340 L 450 340 M 350 170 L 350 340"
          stroke="#E2E8F0"
          strokeWidth="6"
          strokeDasharray="4 4"
          fill="none"
        />

        <g transform="translate(90, 310)">
          <rect
            width="65"
            height="35"
            rx="5"
            fill={selectedDestination?.id === 'admission-block' ? '#FFE8E6' : '#FFFFFF'}
            stroke={selectedDestination?.id === 'admission-block' ? '#FF817C' : '#E2E8F0'}
            strokeWidth={selectedDestination?.id === 'admission-block' ? 2 : 1}
            filter="url(#shadowFilter)"
          />
          <text x="32" y="18" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
            Admin Block
          </text>
          <text x="32" y="28" textAnchor="middle" fill="#94A3B8" fontSize="7">
            Block 01
          </text>
        </g>

        <g transform="translate(160, 290)">
          <rect
            width="55"
            height="32"
            rx="5"
            fill={selectedDestination?.id === 'block-34' ? '#FFE8E6' : '#FFFFFF'}
            stroke={selectedDestination?.id === 'block-34' ? '#FF817C' : '#E2E8F0'}
            strokeWidth={selectedDestination?.id === 'block-34' ? 2 : 1}
            filter="url(#shadowFilter)"
          />
          <text x="27" y="16" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
            Block 34
          </text>
          <text x="27" y="26" textAnchor="middle" fill="#94A3B8" fontSize="7">
            Design
          </text>
        </g>

        <g transform="translate(195, 230)">
          <rect
            width="55"
            height="32"
            rx="5"
            fill={selectedDestination?.id === 'block-32' ? '#FFE8E6' : '#FFFFFF'}
            stroke={selectedDestination?.id === 'block-32' ? '#FF817C' : '#E2E8F0'}
            strokeWidth={selectedDestination?.id === 'block-32' ? 2 : 1}
            filter="url(#shadowFilter)"
          />
          <text x="27" y="16" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
            Block 32
          </text>
          <text x="27" y="26" textAnchor="middle" fill="#94A3B8" fontSize="7">
            Business
          </text>
        </g>

        <g transform="translate(230, 185)">
          <rect
            width="65"
            height="35"
            rx="5"
            fill={selectedDestination?.id === 'university-library' ? '#FFE8E6' : '#FFFFFF'}
            stroke={selectedDestination?.id === 'university-library' ? '#FF817C' : '#E2E8F0'}
            strokeWidth={selectedDestination?.id === 'university-library' ? 2 : 1}
            filter="url(#shadowFilter)"
          />
          <text x="32" y="18" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
            Central Library
          </text>
          <text x="32" y="28" textAnchor="middle" fill="#94A3B8" fontSize="7">
            Knowledge Hub
          </text>
        </g>

        <g transform="translate(325, 220)">
          <rect
            width="60"
            height="36"
            rx="5"
            fill={selectedDestination?.id === 'block-25' ? '#FFE8E6' : '#FFFFFF'}
            stroke={selectedDestination?.id === 'block-25' ? '#FF817C' : '#E2E8F0'}
            strokeWidth={selectedDestination?.id === 'block-25' ? 2 : 1}
            filter="url(#shadowFilter)"
          />
          <text x="30" y="18" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
            Block 25
          </text>
          <text x="30" y="28" textAnchor="middle" fill="#94A3B8" fontSize="7">
            Computer Sci
          </text>
        </g>

        <g transform="translate(230, 280)">
          <rect
            width="60"
            height="28"
            rx="5"
            fill="#FFF7ED"
            stroke="#FED7AA"
            strokeWidth="1"
            filter="url(#shadowFilter)"
          />
          <text x="30" y="15" textAnchor="middle" fill="#C2410C" fontSize="8" fontWeight="700">
            Food Square
          </text>
          <text x="30" y="24" textAnchor="middle" fill="#EA580C" fontSize="6.5">
            UniMall Dining
          </text>
        </g>

        <g transform="translate(350, 115)">
          <rect
            width="65"
            height="34"
            rx="5"
            fill={selectedDestination?.id === 'block-55' ? '#FFE8E6' : '#FFFFFF'}
            stroke={selectedDestination?.id === 'block-55' ? '#FF817C' : '#E2E8F0'}
            strokeWidth={selectedDestination?.id === 'block-55' ? 2 : 1}
            filter="url(#shadowFilter)"
          />
          <text x="32" y="18" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
            Block 55
          </text>
          <text x="32" y="28" textAnchor="middle" fill="#94A3B8" fontSize="7">
            Bioengineering
          </text>
        </g>

        {routePath && (
          <>
            <path
              d={routePath}
              stroke="url(#routeLineGrad)"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-500"
            />
            <path
              d={routePath}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-pulse"
            />
          </>
        )}

        {allZones.map((zone) => {
          const pos = ZONE_POSITIONS[zone.id];
          if (!pos) return null;

          const isStudent = zone.category === 'student';
          if (!showAllZones && !isStudent) return null;

          const isSelected = selectedZone?.id === zone.id;
          const isFull = zone.status === 'full';
          const isNearlyFull = zone.status === 'nearly_full';

          let fill = '#10B981';
          if (!isStudent) {
            fill = '#8B5CF6';
          } else if (isFull) {
            fill = '#EF4444';
          } else if (isNearlyFull) {
            fill = '#F59E0B';
          }

          return (
            <g
              key={zone.id}
              className="cursor-pointer transition-transform duration-200 hover:scale-110"
              onClick={() => onSelectZone?.(zone)}
            >
              {isSelected && (
                <circle cx={pos.x} cy={pos.y} r="18" fill="#FF817C" opacity="0.3" className="animate-ping" />
              )}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isSelected ? 14 : 11}
                fill={fill}
                stroke="#FFFFFF"
                strokeWidth="2.5"
                filter="url(#shadowFilter)"
              />
              {isStudent ? (
                <text
                  x={pos.x}
                  y={pos.y + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={isSelected ? 11 : 9.5}
                  fontWeight="800"
                >
                  P
                </text>
              ) : (
                <text
                  x={pos.x}
                  y={pos.y + 3.5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="8"
                  fontWeight="700"
                >
                  F
                </text>
              )}

              <rect
                x={pos.x - 38}
                y={pos.y + (isSelected ? 16 : 14)}
                width="76"
                height="15"
                rx="4"
                fill="#FFFFFF"
                stroke="#E2E8F0"
                strokeWidth="0.8"
                filter="url(#shadowFilter)"
              />
              <text
                x={pos.x}
                y={pos.y + (isSelected ? 27 : 25)}
                textAnchor="middle"
                fill={isStudent ? '#1E293B' : '#6B21A8'}
                fontSize="7"
                fontWeight="700"
              >
                {isStudent ? `${isFull ? 'FULL · ' : ''}${zone.name.replace(' Parking', '')}` : 'Faculty Only'}
              </text>
            </g>
          );
        })}

        {endCoord && selectedDestination && (
          <g transform={`translate(${endCoord.x}, ${endCoord.y})`}>
            <circle cx="0" cy="0" r="16" fill="#FF817C" opacity="0.25" className="animate-ping" />
            <circle cx="0" cy="0" r="9" fill="#FF817C" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
            <rect x="-35" y="-26" width="70" height="16" rx="4" fill="#292929" />
            <text x="0" y="-15" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700">
              📍 {selectedDestination.name}
            </text>
          </g>
        )}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-amber-100 bg-white/95 px-3 py-2 text-[10px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 border border-white" />
          <span>Student Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500 border border-white" />
          <span>Student Full</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-purple-500 border border-white" />
          <span>Faculty Only</span>
        </div>
        {routePath && (
          <div className="flex items-center gap-1 font-semibold text-rose-600">
            <Navigation className="h-3 w-3" />
            <span>Walking Route</span>
          </div>
        )}
      </div>
    </div>
  );
}
