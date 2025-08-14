import { Card } from "@/components/ui/card";
import { Trophy, Gamepad2, Target, Flame } from "lucide-react";

interface DashboardStatsProps {
  todayScore: number;
  gamesPlayed: number;
  accuracy: number;
  bestStreak: number;
}

export default function DashboardStats({ 
  todayScore, 
  gamesPlayed, 
  accuracy, 
  bestStreak 
}: DashboardStatsProps) {
  const stats = [
    {
      title: "Today's Score",
      value: todayScore.toLocaleString(),
      icon: Trophy,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Games Played",
      value: gamesPlayed.toString(),
      icon: Gamepad2,
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      title: "Accuracy",
      value: `${accuracy}%`,
      icon: Target,
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      title: "Best Streak",
      value: bestStreak.toString(),
      icon: Flame,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="p-6 animate-fade-in" data-testid={`stat-${stat.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">{stat.title}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
              <stat.icon className={`${stat.color} text-xl`} size={24} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
