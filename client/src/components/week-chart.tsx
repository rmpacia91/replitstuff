import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { Activity } from "@/lib/types";
import { format, parseISO } from "date-fns";

interface WeekChartProps {
  data: Activity[];
  dataKey: "steps" | "activeMinutes";
}

export function WeekChart({ data, dataKey }: WeekChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis 
          dataKey="date" 
          tickFormatter={(value) => format(parseISO(value), "EEE")}
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip 
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                        {dataKey === "activeMinutes" ? "Minutes" : "Steps"}
                      </span>
                      <span className="font-bold text-muted-foreground">
                        {payload[0].value}
                      </span>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
        <Bar
          dataKey={dataKey}
          fill="currentColor"
          radius={[4, 4, 0, 0]}
          className="fill-primary"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
