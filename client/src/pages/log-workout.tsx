import { Layout } from "@/components/layout";
import { PRESET_EXERCISES, Workout } from "@/lib/types";
import { useWorkouts } from "@/lib/storage";
import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Check, Timer, Dumbbell, Flame } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const workoutSchema = z.object({
  name: z.string().min(1, "Required"),
  sets: z.coerce.number().min(1),
  reps: z.coerce.number().min(0),
  weight: z.coerce.number().optional(),
  duration: z.coerce.number().optional(),
});

export default function LogWorkout() {
  const [, setLocation] = useLocation();
  const { addWorkout } = useWorkouts();
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [isCustom, setIsCustom] = useState(false);

  const form = useForm<z.infer<typeof workoutSchema>>({
    resolver: zodResolver(workoutSchema),
    defaultValues: {
      name: "",
      sets: 3,
      reps: 10,
      weight: 0,
      duration: 0,
    },
  });

  const onSubmit = (values: z.infer<typeof workoutSchema>) => {
    addWorkout({
      ...values,
      date: new Date().toISOString(),
      reps: values.reps || 0,
      sets: values.sets || 1,
    });
    setLocation("/");
  };

  const selectPreset = (name: string) => {
    setSelectedPreset(name);
    form.setValue("name", name);
    setIsCustom(false);
  };

  return (
    <Layout>
      <header className="mb-6 flex items-center gap-4">
        <button onClick={() => setLocation("/")} className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-display font-bold">Log Workout</h1>
      </header>

      {!selectedPreset && !isCustom ? (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-2 gap-3">
            {PRESET_EXERCISES.map((exercise) => (
              <button
                key={exercise}
                onClick={() => selectPreset(exercise)}
                className="p-4 bg-white border border-border rounded-xl text-left hover:border-primary hover:shadow-md hover:scale-[1.02] transition-all duration-200 group"
              >
                <span className="font-semibold text-lg group-hover:text-primary transition-colors">{exercise}</span>
              </button>
            ))}
            <button
              onClick={() => setIsCustom(true)}
              className="p-4 bg-secondary/50 border border-transparent rounded-xl text-left hover:bg-secondary transition-all"
            >
              <span className="font-semibold text-lg text-primary">Custom...</span>
            </button>
          </div>
        </div>
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            
            <div className="bg-primary/5 p-4 rounded-xl mb-6 flex items-center justify-between">
              <span className="font-display font-bold text-xl text-primary">
                {selectedPreset || "Custom Workout"}
              </span>
              <button 
                type="button" 
                onClick={() => { setSelectedPreset(null); setIsCustom(false); }}
                className="text-xs font-bold uppercase tracking-wide text-muted-foreground hover:text-foreground"
              >
                Change
              </button>
            </div>

            {isCustom && (
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Exercise Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Jumping Jacks" {...field} className="h-12 text-lg" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="sets"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">Sets</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} className="h-12 text-lg font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="reps"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">Reps</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} className="h-12 text-lg font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><Dumbbell className="w-4 h-4" /> Weight (lbs)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} className="h-12 text-lg font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><Timer className="w-4 h-4" /> Duration (min)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} className="h-12 text-lg font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" size="lg" className="w-full text-lg font-bold h-14 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              <Check className="w-5 h-5 mr-2" /> Save Workout
            </Button>
          </form>
        </Form>
      )}
    </Layout>
  );
}
