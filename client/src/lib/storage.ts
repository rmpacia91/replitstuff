import { useState, useEffect } from 'react';
import { Workout, Activity } from './types';
import { format, subDays, isSameDay, parseISO } from 'date-fns';

const WORKOUTS_KEY = 'pulse_workouts';
const ACTIVITY_KEY = 'pulse_activity';

// Helper to update activity directly in storage
const updateActivityInStorage = (date: string, minutes: number) => {
  try {
    const stored = localStorage.getItem(ACTIVITY_KEY);
    const activities: Record<string, Activity> = stored ? JSON.parse(stored) : {};
    
    const current = activities[date] || { date, steps: 0, activeMinutes: 0 };
    const updated = {
      ...activities,
      [date]: {
        ...current,
        activeMinutes: (current.activeMinutes || 0) + minutes
      }
    };
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(updated));
    // Dispatch a custom event so other hooks can update
    window.dispatchEvent(new Event('storage-update'));
  } catch (e) {
    console.error("Failed to update activity storage", e);
  }
};

export function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  useEffect(() => {
    const load = () => {
      const stored = localStorage.getItem(WORKOUTS_KEY);
      if (stored) {
        setWorkouts(JSON.parse(stored));
      }
    };
    load();
    window.addEventListener('storage-update', load);
    return () => window.removeEventListener('storage-update', load);
  }, []);

  const addWorkout = (workout: Omit<Workout, 'id'>) => {
    const newWorkout = { ...workout, id: crypto.randomUUID() };
    const updated = [newWorkout, ...workouts];
    setWorkouts(updated);
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(updated));
    
    // Also update active minutes automatically if duration is present
    if (workout.duration) {
      updateActivityInStorage(workout.date.split('T')[0], workout.duration);
    } else {
       // Estimate active minutes for strength training (e.g. 1 min per set + 1 min rest)
       const estimatedMinutes = (workout.sets * 2);
       updateActivityInStorage(workout.date.split('T')[0], estimatedMinutes);
    }
    window.dispatchEvent(new Event('storage-update'));
  };

  return { workouts, addWorkout };
}

export function useActivity() {
  const [activities, setActivities] = useState<Record<string, Activity>>({});

  useEffect(() => {
    const load = () => {
      const stored = localStorage.getItem(ACTIVITY_KEY);
      if (stored) {
        setActivities(JSON.parse(stored));
      } else {
        // Seed some dummy data for the prototype if empty
        const today = new Date();
        const dummy: Record<string, Activity> = {};
        for (let i = 0; i < 7; i++) {
          const date = format(subDays(today, i), 'yyyy-MM-dd');
          dummy[date] = {
            date,
            steps: Math.floor(Math.random() * 8000) + 2000,
            activeMinutes: Math.floor(Math.random() * 60) + 10
          };
        }
        setActivities(dummy);
        localStorage.setItem(ACTIVITY_KEY, JSON.stringify(dummy));
      }
    };
    load();
    window.addEventListener('storage-update', load);
    return () => window.removeEventListener('storage-update', load);
  }, []);

  const updateActivity = (date: string, updates: Partial<Activity>) => {
    const current = activities[date] || { date, steps: 0, activeMinutes: 0 };
    const updated = {
      ...activities,
      [date]: {
        ...current,
        steps: (current.steps || 0) + (updates.steps || 0),
        activeMinutes: (current.activeMinutes || 0) + (updates.activeMinutes || 0)
      }
    };
    setActivities(updated);
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage-update'));
  };

  const getActivity = (date: string) => {
    return activities[date] || { date, steps: 0, activeMinutes: 0 };
  };

  return { activities, updateActivity, getActivity };
}

export function useStreak() {
  const { activities } = useActivity();
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    let currentStreak = 0;
    const today = new Date();
    
    // Simple streak logic: check consecutive days backwards
    for (let i = 0; i < 365; i++) {
      const dateKey = format(subDays(today, i), 'yyyy-MM-dd');
      const activity = activities[dateKey];
      
      // If activity exists and is greater than 0, increment streak
      if (activity && (activity.steps > 1000 || activity.activeMinutes > 10)) {
        currentStreak++;
      } else if (i === 0) {
        // If today has no activity yet, don't break the streak immediately
        continue; 
      } else {
        break;
      }
    }
    setStreak(currentStreak);
  }, [activities]);

  return streak;
}
