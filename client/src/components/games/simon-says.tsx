import { useState, useEffect, useCallback } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GameResult } from '@/types/game-types';
import { generateSimonSequence, calculateScore } from '@/lib/game-utils';
import { useGameTimer } from '@/hooks/use-game-timer';

interface SimonSaysProps {
  difficulty: number;
  onGameComplete: (result: GameResult) => void;
  onExit: () => void;
}

const SIMON_COLORS = [
  { name: 'red', bg: 'bg-red-500', hover: 'hover:bg-red-600', active: 'bg-red-700' },
  { name: 'blue', bg: 'bg-blue-500', hover: 'hover:bg-blue-600', active: 'bg-blue-700' },
  { name: 'yellow', bg: 'bg-yellow-500', hover: 'hover:bg-yellow-600', active: 'bg-yellow-700' },
  { name: 'green', bg: 'bg-green-500', hover: 'hover:bg-green-600', active: 'bg-green-700' }
];

export default function SimonSays({ difficulty, onGameComplete, onExit }: SimonSaysProps) {
  const [sequence, setSequence] = useState<string[]>([]);
  const [userSequence, setUserSequence] = useState<string[]>([]);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [isShowing, setIsShowing] = useState(false);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [gamePhase, setGamePhase] = useState<'waiting' | 'showing' | 'input' | 'complete'>('waiting');
  const [isGameActive, setIsGameActive] = useState(false);
  
  const { timeElapsed, formattedTime, stop } = useGameTimer(isGameActive);

  const startRound = useCallback(() => {
    setIsGameActive(true);
    const newSequence = generateSimonSequence(Math.min(2 + difficulty + level, 15));
    setSequence(newSequence);
    setUserSequence([]);
    setGamePhase('showing');
    setIsShowing(true);
  }, [difficulty, level]);

  const showSequence = useCallback(async () => {
    for (let i = 0; i < sequence.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setActiveColor(sequence[i]);
      await new Promise(resolve => setTimeout(resolve, 400));
      setActiveColor(null);
    }
    setIsShowing(false);
    setGamePhase('input');
  }, [sequence]);

  useEffect(() => {
    if (gamePhase === 'showing' && sequence.length > 0) {
      showSequence();
    }
  }, [gamePhase, sequence, showSequence]);

  const handleColorClick = useCallback((color: string) => {
    if (gamePhase !== 'input' || isShowing) return;

    const newUserSequence = [...userSequence, color];
    setUserSequence(newUserSequence);

    // Check if the input is correct so far
    const isCorrect = newUserSequence.every((userColor, index) => 
      userColor === sequence[index]
    );

    if (!isCorrect) {
      // Game over
      setIsGameActive(false);
      const finalTime = stop();
      const finalScore = calculateScore('simon', score, finalTime);
      
      const result: GameResult = {
        score: finalScore,
        duration: finalTime,
        level,
        gameType: 'simon'
      };
      
      setTimeout(() => onGameComplete(result), 1000);
      return;
    }

    if (newUserSequence.length === sequence.length) {
      // Round complete
      const roundScore = (level * 50) + (sequence.length * 10);
      setScore(prev => prev + roundScore);
      setLevel(prev => prev + 1);
      setGamePhase('waiting');
      
      // Start next round automatically
      setTimeout(() => {
        startRound();
      }, 1500);
    }
  }, [gamePhase, isShowing, userSequence, sequence, level, score, stop, onGameComplete, startRound]);

  return (
    <Card className="p-6" data-testid="simon-says-game">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">Simon Says</h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-mono font-semibold text-foreground" data-testid="game-timer">
              {formattedTime}
            </span>
          </div>
          <Button variant="outline" onClick={onExit} data-testid="exit-game-button">
            Exit
          </Button>
        </div>
      </div>

      <div className="max-w-sm mx-auto">
        <div className="grid grid-cols-2 gap-4 mb-8">
          {SIMON_COLORS.map((colorData) => (
            <button
              key={colorData.name}
              className={`w-32 h-32 rounded-2xl transition-all duration-150 shadow-lg ${
                activeColor === colorData.name 
                  ? `${colorData.active} scale-105 brightness-150` 
                  : `${colorData.bg} ${colorData.hover}`
              }`}
              onClick={() => handleColorClick(colorData.name)}
              disabled={gamePhase !== 'input'}
              data-testid={`simon-button-${colorData.name}`}
            />
          ))}
        </div>

        <div className="text-center mb-8">
          <div className="bg-foreground text-background rounded-2xl px-6 py-4 inline-block">
            <p className="text-sm text-background/70">Level</p>
            <p className="text-3xl font-bold" data-testid="simon-level">{level}</p>
          </div>
        </div>

        <div className="text-center">
          {gamePhase === 'waiting' && (
            <Button 
              onClick={startRound}
              className="px-8 py-3 bg-secondary text-secondary-foreground rounded-xl font-semibold hover:bg-secondary/90"
              data-testid="start-simon-round"
            >
              Start Round
            </Button>
          )}
          
          {gamePhase === 'showing' && (
            <p className="text-lg font-medium text-muted-foreground">
              Watch the sequence...
            </p>
          )}
          
          {gamePhase === 'input' && (
            <div className="space-y-2">
              <p className="text-lg font-medium text-foreground">
                Repeat the sequence
              </p>
              <p className="text-sm text-muted-foreground">
                {userSequence.length} / {sequence.length}
              </p>
            </div>
          )}
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Score: <span className="font-semibold text-primary" data-testid="simon-score">{score}</span>
          </p>
        </div>
      </div>
    </Card>
  );
}
