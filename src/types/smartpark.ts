export type UserRole = 'student' | 'staff';

export type ZoneStatus = 'available' | 'nearly_full' | 'full';

export type ZoneCategory = 'student' | 'faculty';

export type VehicleType = 'two_wheeler' | 'four_wheeler' | 'bicycle';

export type BottomTab = 'dashboard' | 'happenings' | 'rms' | 'marks';

export type ActiveScreen =
  | 'dashboard'
  | 'happenings'
  | 'rms'
  | 'marks'
  | 'smartpark_home'
  | 'smartpark_find'
  | 'smartpark_availability'
  | 'smartpark_directions'
  | 'smartpark_save'
  | 'smartpark_my_vehicle'
  | 'staff_dashboard';

export interface StudentProfile {
  name: string;
  initials: string;
  registrationNo: string;
  program: string;
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface ParkingZone {
  id: string;
  name: string;
  category: ZoneCategory;
  totalCapacity: number;
  occupiedSpaces: number;
  status: ZoneStatus;
  lastUpdated: string;
  description: string;
  allowedRoles: UserRole[];
  coordinates: Coordinates;
  color: string;
}

export interface ZoneDistance {
  distanceMeters: number;
  walkMinutes: number;
}

export interface AcademicDestination {
  id: string;
  name: string;
  code: string;
  blockName: string;
  department: string;
  coordinates: Coordinates;
  distances: Record<string, ZoneDistance>;
}

export interface DashboardTile {
  id: string;
  label: string;
  badge?: string;
  icon: string;
  enabled: boolean;
  isSmartPark?: boolean;
}

export interface TimetableEntry {
  courseCode: string;
  classroom: string;
  status: string;
  timing: string;
  title: string;
}

export interface SavedVehicle {
  zoneId: string;
  zoneName: string;
  row: string;
  landmark: string;
  vehicleType: VehicleType;
  vehicleColor: string;
  vehicleDescription?: string;
  savedAt: string;
}

export interface OverflowPassRequest {
  id: string;
  studentName: string;
  registrationNo: string;
  reason: string;
  date: string;
  vehicleType: string;
  status: 'pending' | 'approved';
  createdAt: string;
}

export interface ParkingRecommendation {
  recommendedZone: ParkingZone | null;
  reason: string;
  alternatives: ParkingZone[];
  isBothFull: boolean;
  destination: AcademicDestination;
}
