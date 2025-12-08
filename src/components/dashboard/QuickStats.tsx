import { Scan, TrendingUp, Heart, Award } from "lucide-react";

const stats = [
  {
    icon: Scan,
    label: "Products Scanned",
    value: "127",
    change: "+12 this week",
    color: "primary",
  },
  {
    icon: TrendingUp,
    label: "Avg. Health Score",
    value: "B+",
    change: "Improved from C",
    color: "primary",
  },
  {
    icon: Heart,
    label: "Favorites",
    value: "24",
    change: "8 new this month",
    color: "accent",
  },
  {
    icon: Award,
    label: "Streak",
    value: "7 days",
    change: "Keep it up!",
    color: "primary",
  },
];

export const QuickStats = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="bg-card rounded-2xl border border-border/50 shadow-soft p-5 hover:shadow-card transition-all duration-300"
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
            stat.color === "primary" ? "bg-primary/10" : "bg-accent/10"
          }`}>
            <stat.icon className={`w-6 h-6 ${stat.color === "primary" ? "text-primary" : "text-accent"}`} />
          </div>
          <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          <p className={`text-xs mt-2 ${stat.color === "primary" ? "text-primary" : "text-accent"}`}>
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
};
