import { Card } from "@/components/ui/card";
import { Brain, Lightbulb, Puzzle, Hash } from "lucide-react";
import { GameType } from "@/types/game-types";
import { getDifficultyStars } from "@/lib/game-utils";

interface GameCardProps {
  gameType: GameType;
  title: string;
  description: string;
  difficulty: number;
  bestScore: string;
  points: number;
  onClick: () => void;
}

const gameIcons = {
  memory: Brain,
  simon: Lightbulb,
  pattern: Puzzle,
  number: Hash
};

const gameGradients = {
  memory: "from-blue-500 to-indigo-600",
  simon: "from-emerald-500 to-green-600",
  pattern: "from-purple-500 to-pink-600",
  number: "from-amber-500 to-orange-600"
};

export default function GameCard({ 
  gameType, 
  title, 
  description, 
  difficulty, 
  bestScore, 
  points, 
  onClick 
}: GameCardProps) {
  const Icon = gameIcons[gameType];
  const gradient = gameGradients[gameType];
  const difficultyStars = getDifficultyStars(difficulty);

  return (
    <Card 
      className="overflow-hidden game-card-hover cursor-pointer border-border"
      onClick={onClick}
      data-testid={`game-card-${gameType}`}
    >
      <div className={`bg-gradient-to-br ${gradient} p-6`}>
        <div className="flex items-center justify-between text-white">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-white/80 text-sm">{description}</p>
          </div>
          <Icon className="text-2xl opacity-80" size={32} />
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between text-sm mb-3">
          <span className="text-muted-foreground">Difficulty</span>
          <div className="flex space-x-1">
            {Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < difficultyStars ? 'bg-secondary' : 'bg-border'
                }`}
              />
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Best: <span className="font-semibold text-foreground">{bestScore}</span>
          </span>
          <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
            +{points} pts
          </span>
        </div>
      </div>
    </Card>
  );
}
