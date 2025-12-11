import { Layout } from "@/components/layout";
import { useActivity, useStreak, useWorkouts } from "@/lib/storage";
import { ActivityRing } from "@/components/activity-ring";
import { WorkoutCard } from "@/components/workout-card";
import { format } from "date-fns";
import streakIcon from '@assets/generated_images/minimalist_3d_lightning_bolt_icon.png';

export default function Home() {
  const { getActivity } = useActivity();
  const { workouts } = useWorkouts();
  const streak = useStreak();
  
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayActivity = getActivity(today);
  
  // Get today's workouts
  const todaysWorkouts = workouts.filter(w => w.date.startsWith(today));

  return (
    <Layout>
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-foreground mb-1">
          Hello,
        </h1>
        <p className="text-muted-foreground font-medium">
          Ready to move today?
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="col-span-1 bg-white rounded-3xl border border-border/50 p-6 flex flex-col items-center justify-center shadow-sm relative overflow-hidden group">
          <ActivityRing 
            current={todayActivity.activeMinutes} 
            target={60} 
            label="Activity" 
            unit="min" 
          />
        </div>
        
        <div className="col-span-1 bg-primary/5 rounded-3xl border border-primary/10 p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full -mr-10 -mt-10"></div>
          
          <img 
            src={streakIcon} 
            alt="Streak" 
            className="w-16 h-16 object-contain mb-2 animate-in zoom-in duration-700"
          />
          <div className="text-center">
            <span className="text-3xl font-display font-bold text-primary block leading-none">
              {streak}
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-primary/60">Day Streak</span>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-display font-bold">Today's Workouts</h2>
          <span className="text-sm text-muted-foreground font-medium bg-secondary px-2 py-1 rounded-md">
            {todaysWorkouts.length} completed
          </span>
        </div>
        
        <div className="space-y-3">
          {todaysWorkouts.length > 0 ? (
            todaysWorkouts.map(workout => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))
          ) : (
            <div className="text-center py-10 px-4 border-2 border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground font-medium mb-1">No workouts yet</p>
              <p className="text-xs text-muted-foreground/60">Log your first activity to start the day</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
