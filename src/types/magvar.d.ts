/**
 * `magvar` ships no type declarations, so this describes the one function the
 * compass imports. It bundles the World Magnetic Model coefficients and
 * returns magnetic declination in degrees — positive east — for a point.
 */
declare module 'magvar' {
  /**
   * Magnetic declination in degrees at a location, positive east.
   *
   * @param latitude  Degrees north.
   * @param longitude Degrees east.
   * @param date      Defaults to now. The WMM is only valid for a five-year
   *                  epoch, so results drift once the bundled model expires.
   */
  export function magvar(latitude: number, longitude: number, date?: Date): number;
}
