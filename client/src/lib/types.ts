export interface Workout {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight?: number; // lbs
  duration?: number; // minutes
  date: string; // ISO date string
}

export interface Activity {
  date: string; // YYYY-MM-DD
  steps: number;
  activeMinutes: number;
}

export const PRESET_EXERCISES = [
  "Pushups",
  "Squats",
  "Running",
  "Plank",
  "Pull-ups",
  "Lunges",
  "Bench Press",
  "Deadlift",
  "Cycling"
];
