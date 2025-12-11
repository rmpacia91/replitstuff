import { Link, useLocation } from "wouter";
import { Home, PlusCircle, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background font-sans text-foreground pb-20 md:pb-0 md:pl-20">
      {/* Mobile Header - Optional, maybe just whitespace */}
      
      <main className="container max-w-md mx-auto min-h-screen p-6 md:max-w-3xl md:p-12 animate-in fade-in duration-500">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-t border-border/40 z-50 md:top-0 md:bottom-auto md:w-20 md:h-screen md:border-t-0 md:border-r md:flex-col md:justify-center md:items-center md:gap-8">
        <div className="flex h-full items-center justify-around md:flex-col md:h-auto md:w-full md:gap-8">
          <Link href="/">
            <a className={cn(
              "p-3 rounded-full transition-all duration-300 hover:bg-secondary group",
              location === "/" ? "text-primary bg-primary/10" : "text-muted-foreground"
            )}>
              <Home className="w-6 h-6 md:w-7 md:h-7" strokeWidth={location === "/" ? 2.5 : 2} />
              <span className="sr-only">Home</span>
            </a>
          </Link>

          <Link href="/log">
            <a className={cn(
              "p-3 rounded-full transition-all duration-300 hover:bg-secondary group transform hover:scale-110",
              location === "/log" ? "text-primary bg-primary/10" : "text-primary"
            )}>
              <PlusCircle className="w-8 h-8 md:w-9 md:h-9" strokeWidth={2.5} fill={location === "/log" ? "currentColor" : "none"} />
              <span className="sr-only">Log Workout</span>
            </a>
          </Link>

          <Link href="/stats">
            <a className={cn(
              "p-3 rounded-full transition-all duration-300 hover:bg-secondary group",
              location === "/stats" ? "text-primary bg-primary/10" : "text-muted-foreground"
            )}>
              <BarChart2 className="w-6 h-6 md:w-7 md:h-7" strokeWidth={location === "/stats" ? 2.5 : 2} />
              <span className="sr-only">Stats</span>
            </a>
          </Link>
        </div>
      </nav>
    </div>
  );
}
