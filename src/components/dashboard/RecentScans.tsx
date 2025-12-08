import { ChevronRight } from "lucide-react";

const recentScans = [
  {
    id: 1,
    name: "Organic Oat Milk",
    brand: "Oatly",
    score: "A",
    scoreColor: "bg-primary text-primary-foreground",
    time: "2 min ago",
  },
  {
    id: 2,
    name: "Greek Yogurt",
    brand: "Chobani",
    score: "B",
    scoreColor: "bg-primary/80 text-primary-foreground",
    time: "1 hour ago",
  },
  {
    id: 3,
    name: "Chocolate Bar",
    brand: "Lindt",
    score: "C",
    scoreColor: "bg-accent text-accent-foreground",
    time: "3 hours ago",
  },
  {
    id: 4,
    name: "Energy Drink",
    brand: "Red Bull",
    score: "D",
    scoreColor: "bg-destructive/80 text-destructive-foreground",
    time: "Yesterday",
  },
];

export const RecentScans = () => {
  return (
    <div className="bg-card rounded-2xl border border-border/50 shadow-soft p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Recent Scans</h2>
        <button className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          View All <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {recentScans.map((scan) => (
          <div
            key={scan.id}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${scan.scoreColor}`}>
              {scan.score}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{scan.name}</p>
              <p className="text-sm text-muted-foreground">{scan.brand}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">{scan.time}</p>
              <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
