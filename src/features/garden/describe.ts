import { bloomForStreak, PLANT_NAMES, plantForDay, type GardenDay } from '@/lib/garden';

/** Screen-reader description of a plot, e.g. "Daisy, 1-day streak". */
export function plotDescription(day: GardenDay | undefined): string {
  if (!day) return 'not yet';
  switch (day.state) {
    case 'bloom':
      return `${PLANT_NAMES[plantForDay(day)]}, ${day.streak}-day streak`;
    case 'wilt':
      return 'wilted, over the daily limit';
    case 'seed':
      return 'seed, nothing logged';
    case 'today':
      return 'growing today';
  }
}

/** Heading for the day sheet. */
export function dayTitle(day: GardenDay): string {
  switch (day.state) {
    case 'bloom':
      return `${PLANT_NAMES[plantForDay(day)]} bloomed`;
    case 'wilt':
      return 'This one wilted';
    case 'seed':
      return 'Just a seed';
    case 'today':
      return 'Growing today';
  }
}

/** The flower that blooms tonight if today stays under the limit. */
export const nextBloomName = (day: GardenDay): string =>
  PLANT_NAMES[bloomForStreak(day.streak + 1)].toLowerCase();
