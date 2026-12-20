export interface CoupleConfig {
  yourName: string;
  herName: string;
  originCity: string;
  destinationCity: string;
  distanceKm: number;
  /** ISO date string (YYYY-MM-DD or full ISO timestamp) for when your story began */
  startDate: string;
  /** Human-readable start date label; replace [START DATE] or set to formatted date */
  startDateLabel: string;
  /** ISO date string (YYYY-MM-DD or full ISO timestamp) for your next meetup */
  nextMeetDate: string;
  /** Human-readable next meet date label; replace [DATE] or set to formatted date */
  nextMeetDateLabel: string;
}

export const COUPLE_CONFIG: CoupleConfig = {
  yourName: '[YOUR NAME]',
  herName: '[HER NAME]',
  originCity: 'Mumbai',
  destinationCity: 'Bhubaneswar',
  distanceKm: 1618,
  startDate: '2025-02-14T00:00:00+05:30',
  startDateLabel: '[START DATE]',
  nextMeetDate: '2027-02-14T00:00:00+05:30',
  nextMeetDateLabel: '[DATE]',
};
