import type {
  AcademicDestination,
  ParkingRecommendation,
  ParkingZone,
  UserRole,
} from '../types/smartpark';

/**
 * Recommends the closest available authorized parking zone for the given academic destination.
 * Day scholars ('student' role) are strictly restricted to Main Gate and Block 55.
 */
export function getParkingRecommendation(
  destination: AcademicDestination,
  allZones: ParkingZone[],
  role: UserRole = 'student'
): ParkingRecommendation {
  const permittedZones = allZones.filter(
    (zone) =>
      role !== 'student' ||
      (zone.category === 'student' && (zone.id === 'main-gate' || zone.id === 'block-55'))
  );

  const openZones = permittedZones.filter((zone) => zone.status !== 'full');

  if (openZones.length === 0) {
    return {
      recommendedZone: null,
      reason:
        'No available authorized student parking option is currently reported. Please contact authorized parking staff for guidance.',
      alternatives: [],
      isBothFull: true,
      destination,
    };
  }

  const rankedZones = openZones
    .map((zone) => ({
      zone,
      ...(destination.distances[zone.id] ?? { distanceMeters: 800, walkMinutes: 10 }),
    }))
    .sort((a, b) => a.walkMinutes - b.walkMinutes);

  const best = rankedZones[0];
  const alternatives = rankedZones.slice(1).map((item) => item.zone);

  const mainGate = permittedZones.find((z) => z.id === 'main-gate');
  const block55 = permittedZones.find((z) => z.id === 'block-55');

  let reason: string;
  if (mainGate?.status === 'full' && block55?.status !== 'full') {
    reason = `Main Gate Parking is marked Full in this demo. Block 55 Parking is available and is approximately ${best.walkMinutes} minutes (${best.distanceMeters}m) from your destination (${destination.name}). We recommend Block 55.`;
  } else if (block55?.status === 'full' && mainGate?.status !== 'full') {
    reason = `Block 55 Parking is marked Full in this demo. Main Gate Parking is available and is approximately ${best.walkMinutes} minutes (${best.distanceMeters}m) from your destination (${destination.name}). We recommend Main Gate.`;
  } else {
    const runnerUp = rankedZones[1];
    reason = runnerUp
      ? `${best.zone.name} is available and closest to ${destination.name} (~${best.walkMinutes} min walk vs ~${runnerUp.walkMinutes} min from ${runnerUp.zone.name}). We recommend ${best.zone.name}.`
      : `${best.zone.name} is available with reported capacity and is approximately ${best.walkMinutes} minutes walk from ${destination.name}.`;
  }

  return {
    recommendedZone: best.zone,
    reason,
    alternatives,
    isBothFull: false,
    destination,
  };
}
