import { useState } from 'react';
import { CustomizeTilesModal } from './components/dashboard/CustomizeTilesModal';
import { TilesGrid } from './components/dashboard/TilesGrid';
import { TimetableSection } from './components/dashboard/TimetableSection';
import { BottomNav } from './components/layout/BottomNav';
import { EvaluationBanner, type EvaluationScenarioId } from './components/layout/EvaluationBanner';
import { Header } from './components/layout/Header';
import { NotificationsModal } from './components/layout/NotificationsModal';
import { DestinationSelect } from './components/smartpark/DestinationSelect';
import { MyVehicle } from './components/smartpark/MyVehicle';
import { OverflowPassModal } from './components/smartpark/OverflowPassModal';
import { ParkingAvailability } from './components/smartpark/ParkingAvailability';
import { RouteDirections } from './components/smartpark/RouteDirections';
import { SaveVehicle } from './components/smartpark/SaveVehicle';
import { SmartParkHome } from './components/smartpark/SmartParkHome';
import { StaffConsole } from './components/smartpark/StaffConsole';
import { HappeningsTab } from './components/tabs/HappeningsTab';
import { MarksTab } from './components/tabs/MarksTab';
import { RmsTab } from './components/tabs/RmsTab';
import {
  ACADEMIC_DESTINATIONS,
  DEFAULT_TILES,
  INITIAL_PARKING_ZONES,
} from './data/campusData';
import type {
  AcademicDestination,
  ActiveScreen,
  BottomTab,
  DashboardTile,
  ParkingZone,
  SavedVehicle,
  UserRole,
} from './types/smartpark';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch (err) {
    console.warn(err);
  }
  return fallback;
}

export function App() {
  const [screen, setScreen] = useState<ActiveScreen>('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [activeTab, setActiveTab] = useState<BottomTab>('dashboard');

  const [parkingZones, setParkingZones] = useState<ParkingZone[]>(() =>
    readStoredJson('lpu_smartpark_zones', INITIAL_PARKING_ZONES)
  );
  const [savedVehicle, setSavedVehicle] = useState<SavedVehicle | null>(() =>
    readStoredJson('lpu_smartpark_vehicle', null)
  );
  const [tiles, setTiles] = useState<DashboardTile[]>(() =>
    readStoredJson('lpu_dashboard_tiles', DEFAULT_TILES)
  );

  const [selectedDestination, setSelectedDestination] = useState<AcademicDestination>(
    ACADEMIC_DESTINATIONS[0]
  );
  const [selectedZone, setSelectedZone] = useState<ParkingZone | null>(null);

  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [overflowPassOpen, setOverflowPassOpen] = useState(false);
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  const updateZones = (nextZones: ParkingZone[]) => {
    setParkingZones(nextZones);
    try {
      localStorage.setItem('lpu_smartpark_zones', JSON.stringify(nextZones));
    } catch (err) {
      console.warn(err);
    }
  };

  const resetZones = () => {
    setParkingZones(INITIAL_PARKING_ZONES);
    try {
      localStorage.removeItem('lpu_smartpark_zones');
    } catch (err) {
      console.warn(err);
    }
  };

  const toggleTile = (tileId: string) => {
    const nextTiles = tiles.map((tile) =>
      tile.id === tileId ? { ...tile, enabled: !tile.enabled } : tile
    );
    setTiles(nextTiles);
    try {
      localStorage.setItem('lpu_dashboard_tiles', JSON.stringify(nextTiles));
    } catch (err) {
      console.warn(err);
    }
  };

  const resetTiles = () => {
    setTiles(DEFAULT_TILES);
    try {
      localStorage.removeItem('lpu_dashboard_tiles');
    } catch (err) {
      console.warn(err);
    }
    setCustomizeOpen(false);
  };

  const handleSaveVehicleSuccess = (vehicle: SavedVehicle) => {
    setSavedVehicle(vehicle);
    setScreen('smartpark_my_vehicle');
  };

  const handleClearVehicle = () => {
    setSavedVehicle(null);
    try {
      localStorage.removeItem('lpu_smartpark_vehicle');
    } catch (err) {
      console.warn(err);
    }
  };

  const handleTabChange = (tab: BottomTab) => {
    setActiveTab(tab);
    setScreen(tab);
  };

  const handleRunScenario = (scenarioId: EvaluationScenarioId) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (scenarioId === 'reset' || scenarioId === 'step-1-2') {
      resetZones();
      setUserRole('student');
      setActiveTab('dashboard');
      setScreen('dashboard');
    } else if (scenarioId === 'step-3-4') {
      setUserRole('student');
      setSelectedDestination(ACADEMIC_DESTINATIONS[0]);
      setScreen('smartpark_find');
    } else if (scenarioId === 'step-5-6') {
      const nextZones = INITIAL_PARKING_ZONES.map((z) => {
        if (z.id === 'main-gate') return { ...z, occupiedSpaces: 100, status: 'full' as const };
        if (z.id === 'block-55') return { ...z, occupiedSpaces: 48, status: 'available' as const };
        return z;
      });
      updateZones(nextZones);
      setSelectedDestination(ACADEMIC_DESTINATIONS[0]);
      setUserRole('student');
      setScreen('smartpark_availability');
    } else if (scenarioId === 'step-7-8') {
      const block55 =
        parkingZones.find((z) => z.id === 'block-55') ?? INITIAL_PARKING_ZONES[1];
      setSelectedZone(block55);
      setSelectedDestination(ACADEMIC_DESTINATIONS[0]);
      setScreen('smartpark_directions');
    } else if (scenarioId === 'step-9-10') {
      const demoVehicle: SavedVehicle = {
        zoneId: 'block-55',
        zoneName: 'Block 55 Parking',
        row: 'Row B',
        landmark: 'Near Pillar P-14 & North Tree Line',
        vehicleType: 'two_wheeler',
        vehicleColor: 'Black',
        vehicleDescription: 'Royal Enfield Classic 350',
        savedAt: now,
      };
      setSavedVehicle(demoVehicle);
      try {
        localStorage.setItem('lpu_smartpark_vehicle', JSON.stringify(demoVehicle));
      } catch (err) {
        console.warn(err);
      }
      setScreen('smartpark_my_vehicle');
    } else if (scenarioId === 'step-11-13') {
      const nextZones = parkingZones.map((z) =>
        z.id === 'main-gate'
          ? {
              ...z,
              occupiedSpaces: 35,
              status: 'available' as const,
              lastUpdated: `${now} (Attendant)`,
            }
          : z
      );
      updateZones(nextZones);
      setSelectedDestination(ACADEMIC_DESTINATIONS[1]);
      setUserRole('student');
      setScreen('smartpark_availability');
    } else if (scenarioId === 'step-14') {
      const nextZones = parkingZones.map((z) => {
        if (z.id === 'main-gate') return { ...z, occupiedSpaces: 100, status: 'full' as const };
        if (z.id === 'block-55') return { ...z, occupiedSpaces: 80, status: 'full' as const };
        return z;
      });
      updateZones(nextZones);
      setSelectedDestination(ACADEMIC_DESTINATIONS[0]);
      setUserRole('student');
      setScreen('smartpark_availability');
    }
  };

  const handleToggleRoleFromHeader = () => {
    const nextRole: UserRole = userRole === 'student' ? 'staff' : 'student';
    setUserRole(nextRole);
    if (nextRole === 'staff') {
      setScreen('staff_dashboard');
    }
  };

  return (
    <div className="h-screen h-[100dvh] w-full overflow-hidden bg-[#1E1E1E] sm:bg-[#EAE8E1] flex flex-col items-center justify-center antialiased sm:pt-9 sm:pb-2">
      <EvaluationBanner
        onRunScenario={handleRunScenario}
        isMobileFrame={isMobileFrame}
        onToggleMobileFrame={() => setIsMobileFrame((prev) => !prev)}
      />

      <main
        className={`w-full bg-[#FFFDF7] flex flex-col overflow-hidden transition-all duration-300 relative ${
          isMobileFrame
            ? 'h-full sm:h-[min(844px,calc(100dvh-2.75rem))] sm:max-w-[405px] sm:rounded-[38px] sm:border-[8px] sm:border-slate-900 sm:shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
            : 'h-full sm:h-[min(844px,calc(100dvh-2.75rem))] sm:max-w-3xl sm:rounded-2xl sm:border border-slate-300 sm:shadow-xl'
        }`}
      >
        {isMobileFrame && (
          <div className="hidden sm:flex shrink-0 items-center justify-between bg-white px-5 pt-2 pb-1 text-[11px] font-bold text-slate-800 select-none border-b border-slate-100 z-30">
            <span>11:24</span>
            <div className="h-3.5 w-18 rounded-full bg-slate-900 mx-auto" />
            <div className="flex items-center gap-1.5 text-[10px]">
              <span>5G</span>
              <span className="rounded-xs bg-slate-800 text-white px-1 py-0.5 text-[8px]">
                84%
              </span>
            </div>
          </div>
        )}

        <div className="flex-1 h-full min-h-0 flex flex-col overflow-hidden">
          {screen === 'dashboard' && (
            <div className="flex flex-col h-full overflow-hidden">
              <div className="shrink-0">
                <Header
                  userRole={userRole}
                  onToggleRole={handleToggleRoleFromHeader}
                  onOpenNotifications={() => setNotificationsOpen(true)}
                  onOpenSmartPark={() => setScreen('smartpark_home')}
                  title="Dashboard"
                />
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar">
                <TimetableSection
                  onSelectDestinationForClass={(destId) => {
                    const found =
                      ACADEMIC_DESTINATIONS.find((d) => d.id === destId) ??
                      ACADEMIC_DESTINATIONS[0];
                    setSelectedDestination(found);
                    setScreen('smartpark_availability');
                  }}
                />
                <TilesGrid
                  tiles={tiles}
                  onOpenAddTilesModal={() => setCustomizeOpen(true)}
                  onOpenSmartPark={() => setScreen('smartpark_home')}
                />
              </div>
              <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
            </div>
          )}

          {screen === 'happenings' && (
            <div className="flex flex-col h-full overflow-hidden">
              <div className="shrink-0">
                <Header
                  userRole={userRole}
                  onToggleRole={() => setUserRole((r) => (r === 'student' ? 'staff' : 'student'))}
                  onOpenNotifications={() => setNotificationsOpen(true)}
                  onOpenSmartPark={() => setScreen('smartpark_home')}
                  title="Happenings"
                />
              </div>
              <HappeningsTab onBackToDashboard={() => handleTabChange('dashboard')} />
              <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
            </div>
          )}

          {screen === 'rms' && (
            <div className="flex flex-col h-full overflow-hidden">
              <div className="shrink-0">
                <Header
                  userRole={userRole}
                  onToggleRole={() => setUserRole((r) => (r === 'student' ? 'staff' : 'student'))}
                  onOpenNotifications={() => setNotificationsOpen(true)}
                  onOpenSmartPark={() => setScreen('smartpark_home')}
                  title="RMS Portal"
                />
              </div>
              <RmsTab onBackToDashboard={() => handleTabChange('dashboard')} />
              <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
            </div>
          )}

          {screen === 'marks' && (
            <div className="flex flex-col h-full overflow-hidden">
              <div className="shrink-0">
                <Header
                  userRole={userRole}
                  onToggleRole={() => setUserRole((r) => (r === 'student' ? 'staff' : 'student'))}
                  onOpenNotifications={() => setNotificationsOpen(true)}
                  onOpenSmartPark={() => setScreen('smartpark_home')}
                  title="View Marks"
                />
              </div>
              <MarksTab onBackToDashboard={() => handleTabChange('dashboard')} />
              <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
            </div>
          )}

          {screen === 'smartpark_home' && (
            <SmartParkHome
              onBack={() => setScreen('dashboard')}
              onNavigateToFindParking={() => setScreen('smartpark_find')}
              onNavigateToMyVehicle={() => setScreen('smartpark_my_vehicle')}
              onOpenOverflowRequest={() => setOverflowPassOpen(true)}
              onOpenStaffControls={() => setScreen('staff_dashboard')}
              parkingZones={parkingZones}
              savedVehicle={savedVehicle}
            />
          )}

          {screen === 'smartpark_find' && (
            <DestinationSelect
              onBack={() => setScreen('smartpark_home')}
              onSelectDestination={(dest) => {
                setSelectedDestination(dest);
                setScreen('smartpark_availability');
              }}
              initialDestinationId={selectedDestination?.id}
            />
          )}

          {screen === 'smartpark_availability' && (
            <ParkingAvailability
              destination={selectedDestination}
              allZones={parkingZones}
              onBack={() => setScreen('smartpark_find')}
              onSelectZone={(zone) => {
                setSelectedZone(zone);
                setScreen('smartpark_directions');
              }}
              onOpenOverflowRequest={() => setOverflowPassOpen(true)}
            />
          )}

          {screen === 'smartpark_directions' && selectedZone && (
            <RouteDirections
              zone={selectedZone}
              destination={selectedDestination}
              allZones={parkingZones}
              onBack={() => setScreen('smartpark_availability')}
              onConfirmZone={() => setScreen('smartpark_save')}
            />
          )}

          {screen === 'smartpark_save' && selectedZone && (
            <SaveVehicle
              zone={selectedZone}
              onBack={() => setScreen('smartpark_directions')}
              onSaveSuccess={handleSaveVehicleSuccess}
              initialVehicle={savedVehicle}
            />
          )}

          {screen === 'smartpark_my_vehicle' && (
            <MyVehicle
              savedVehicle={savedVehicle}
              onBack={() => setScreen('smartpark_home')}
              onFindParking={() => setScreen('smartpark_find')}
              onUpdateVehicle={(vehicle) => setSavedVehicle(vehicle)}
              onClearVehicle={handleClearVehicle}
              parkingZones={parkingZones}
            />
          )}

          {screen === 'staff_dashboard' && (
            <StaffConsole
              parkingZones={parkingZones}
              onUpdateZones={updateZones}
              onResetZones={resetZones}
              onReturnToStudentView={() => {
                setUserRole('student');
                setScreen('smartpark_home');
              }}
            />
          )}
        </div>
      </main>

      <CustomizeTilesModal
        isOpen={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        tiles={tiles}
        onToggleTile={toggleTile}
        onResetTiles={resetTiles}
      />

      <NotificationsModal
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        onOpenSmartPark={() => {
          setNotificationsOpen(false);
          setScreen('smartpark_home');
        }}
      />

      <OverflowPassModal
        isOpen={overflowPassOpen}
        onClose={() => setOverflowPassOpen(false)}
      />
    </div>
  );
}

export default App;
