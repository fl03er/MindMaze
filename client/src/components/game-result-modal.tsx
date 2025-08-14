import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trophy } from "lucide-react";
import { GameResult } from "@/types/game-types";
import { formatTime } from "@/lib/game-utils";

interface GameResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: GameResult | null;
  onPlayAgain: () => void;
  onNextGame: () => void;
}

export default function GameResultModal({
  isOpen,
  onClose,
  result,
  onPlayAgain,
  onNextGame
}: GameResultModalProps) {
  if (!result) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="game-result-modal">
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="text-secondary text-3xl" size={40} />
          </div>
          
          <h3 className="text-2xl font-bold text-foreground mb-2">Great Job!</h3>
          <p className="text-muted-foreground mb-6">
            You completed the {result.gameType} game
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground" data-testid="final-score">
                {result.score.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Score</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground" data-testid="final-time">
                {formatTime(result.duration)}
              </p>
              <p className="text-sm text-muted-foreground">Time</p>
            </div>
          </div>
          
          {result.moves && (
            <div className="text-center mb-6">
              <p className="text-lg font-semibold text-foreground">
                {result.moves} moves
              </p>
              <p className="text-sm text-muted-foreground">Efficiency</p>
            </div>
          )}
          
          <div className="flex space-x-3">
            <Button 
              variant="outline" 
              className="flex-1" 
              onClick={onPlayAgain}
              data-testid="play-again-button"
            >
              Play Again
            </Button>
            <Button 
              className="flex-1" 
              onClick={onNextGame}
              data-testid="next-game-button"
            >
              Next Game
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
