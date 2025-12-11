import { Workout } from "@/lib/types";
import { format, parseISO } from "date-fns";
import { Dumbbell, Clock, Calendar } from "lucide-react";

interface WorkoutCardProps {
  workout: Workout;
}

export function WorkoutCard({ workout }: WorkoutCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-secondary/30 p-5 transition-all hover:bg-secondary/50 hover:shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display font-bold text-lg text-foreground tracking-tight">
          {workout.name}
        </h3>
        <span className="text-xs font-medium text-muted-foreground bg-white/50 px-2 py-1 rounded-full">
          {format(parseISO(workout.date), "MMM d")}
        </span>
      </div>
      
      <div className="flex gap-4">
        {workout.duration ? (
          <div className="flex items-center gap-1.5 text-sm text-foreground/80">
            <Clock className="w-4 h-4 text-primary" />
            <span className="font-semibold">{workout.duration}</span>
            <span className="text-muted-foreground text-xs uppercase tracking-wide">min</span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-1.5 text-sm text-foreground/80">
              <span className="font-display font-bold text-lg">{workout.sets}</span>
              <span className="text-muted-foreground text-xs uppercase tracking-wide">Sets</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-foreground/80">
              <span className="font-display font-bold text-lg">{workout.reps}</span>
              <span className="text-muted-foreground text-xs uppercase tracking-wide">Reps</span>
            </div>
            {workout.weight && (
              <div className="flex items-center gap-1.5 text-sm text-foreground/80">
                <Dumbbell className="w-3.5 h-3.5 text-primary" />
                <span className="font-semibold">{workout.weight}</span>
                <span className="text-muted-foreground text-xs uppercase tracking-wide">lbs</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
