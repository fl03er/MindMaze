import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Medal, Flame, Crown } from "lucide-react";

interface ProgressPanelProps {
  weeklyProgress: Array<{
    day: string;
    score: number;
    games: number;
  }>;
  achievements: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
  }>;
}

const achievementIcons = {
  medal: Medal,
  fire: Flame,
  crown: Crown
};

export default function ProgressPanel({ weeklyProgress, achievements }: ProgressPanelProps) {
  const maxScore = Math.max(...weeklyProgress.map(day => day.score), 1000);

  return (
    <div className="space-y-6">
      {/* Weekly Progress */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Progress</h3>
        <div className="space-y-3">
          {weeklyProgress.map((day, index) => (
            <div key={index} className="flex items-center justify-between" data-testid={`progress-${day.day}`}>
              <span className="text-sm text-muted-foreground w-8">{day.day}</span>
              <div className="flex items-center space-x-2 flex-1 ml-4">
                <div className="w-24 bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary rounded-full h-2 transition-all duration-500" 
                    style={{ width: `${(day.score / maxScore) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-foreground w-12 text-right">
                  {day.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Achievements */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Achievements</h3>
        <div className="space-y-3">
          {achievements.length === 0 ? (
            <p className="text-sm text-muted-foreground">No achievements yet. Keep playing to unlock them!</p>
          ) : (
            achievements.slice(0, 3).map((achievement) => {
              const IconComponent = achievementIcons[achievement.icon as keyof typeof achievementIcons] || Medal;
              return (
                <div key={achievement.id} className="flex items-center space-x-3" data-testid={`achievement-${achievement.id}`}>
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <IconComponent className="text-accent" size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{achievement.title}</p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>

      {/* Daily Tip */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-semibold text-foreground mb-3">💡 Daily Tip</h3>
        <p className="text-sm text-foreground/80 mb-3">
          Practice memory games for 15 minutes daily to improve your working memory and concentration skills.
        </p>
        <button className="text-primary text-sm font-medium hover:text-primary/80 transition-colors" data-testid="learn-more-button">
          Learn more →
        </button>
      </Card>
    </div>
  );
}
