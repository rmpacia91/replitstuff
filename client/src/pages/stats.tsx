import { Layout } from "@/components/layout";
import { useActivity, useWorkouts } from "@/lib/storage";
import { WeekChart } from "@/components/week-chart";
import { format, subDays, parseISO } from "date-fns";
import { Trophy, TrendingUp, Activity } from "lucide-react";

export default function Stats() {
  const { activities } = useActivity();
  const { workouts } = useWorkouts();

  // Prepare data for the last 7 days
  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = subDays(today, 6 - i);
    const dateStr = format(d, 'yyyy-MM-dd');
    const activity = activities[dateStr] || { date: dateStr, steps: 0, activeMinutes: 0 };
    return activity;
  });

  const totalWorkouts = workouts.length;
  const totalMinutes = Object.values(activities).reduce((acc, curr) => acc + curr.activeMinutes, 0);

  return (
    <Layout>
       <header className="mb-8">
        <h1 className="text-3xl font-display font-extrabold tracking-tight mb-1">
          Your Progress
        </h1>
        <p className="text-muted-foreground font-medium">
          Consistency is key.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-secondary/30 p-5 rounded-2xl">
          <div className="flex items-center gap-2 mb-2 text-primary">
            <Trophy className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Total Workouts</span>
          </div>
          <span className="text-3xl font-display font-bold">{totalWorkouts}</span>
        </div>
        <div className="bg-secondary/30 p-5 rounded-2xl">
          <div className="flex items-center gap-2 mb-2 text-primary">
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Total Minutes</span>
          </div>
          <span className="text-3xl font-display font-bold">{totalMinutes}</span>
        </div>
      </div>

      <section className="space-y-8">
        <div className="bg-white border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-lg">Active Minutes</h3>
            <span className="text-xs font-medium text-muted-foreground">Last 7 Days</span>
          </div>
          <div className="h-48 w-full">
            <WeekChart data={last7Days} dataKey="activeMinutes" />
          </div>
        </div>

        <div className="bg-white border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-lg">Daily Steps</h3>
             <span className="text-xs font-medium text-muted-foreground">Last 7 Days</span>
          </div>
          <div className="h-48 w-full">
            <WeekChart data={last7Days} dataKey="steps" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
