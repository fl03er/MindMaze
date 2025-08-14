import { useState, useEffect, useCallback } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GameResult } from '@/types/game-types';
import { generateNumberSequence, calculateScore } from '@/lib/game-utils';
import { useGameTimer } from '@/hooks/use-game-timer';

interface NumberSequenceProps {
  difficulty: number;
  onGameComplete: (result: GameResult) => void;
  onExit: () => void;
}

export default function NumberSequence({ difficulty, onGameComplete, onExit }: NumberSequenceProps) {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<string>('');
  const [phase, setPhase] = useState<'showing' | 'input' | 'waiting'>('waiting');
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  
  const { timeElapsed, formattedTime, stop } = useGameTimer(isGameActive);

  const startRound = useCallback(() => {
    setIsGameActive(true);
    const newSequence = generateNumberSequence(Math.min(difficulty + level - 1, 8));
    setSequence(newSequence);
    setUserInput('');
    setCurrentIndex(0);
    setPhase('showing');
    setFeedback(null);
  }, [difficulty, level]);

  const showSequence = useCallback(async () => {
    for (let i = 0; i < sequence.length; i++) {
      setCurrentIndex(i);
      await new Promise(resolve => setTimeout(resolve, 1000 - (difficulty * 100)));
    }
    setCurrentIndex(-1);
    setPhase('input');
  }, [sequence, difficulty]);

  useEffect(() => {
    if (phase === 'showing' && sequence.length > 0) {
      showSequence();
    }
  }, [phase, sequence, showSequence]);

  const handleSubmit = useCallback(() => {
    const userNumbers = userInput.split('').map(char => parseInt(char)).filter(n => !isNaN(n));
    const isCorrect = userNumbers.length === sequence.length && 
                     userNumbers.every((num, index) => num === sequence[index]);
    
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    
    if (isCorrect) {
      const roundScore = (level * 100) + (sequence.length * 25);
      setScore(prev => prev + roundScore);
      setLevel(prev => prev + 1);
      
      setTimeout(() => {
        if (level >= (5 + difficulty * 2)) {
          // Game complete
          setIsGameActive(false);
          const finalTime = stop();
          const finalScore = calculateScore('number', score + roundScore, finalTime);
          
          const result: GameResult = {
            score: finalScore,
            duration: finalTime,
            level: level + 1,
            gameType: 'number'
          };
          
          onGameComplete(result);
        } else {
          startRound();
        }
      }, 1500);
    } else {
      // Game over
      setTimeout(() => {
        setIsGameActive(false);
        const finalTime = stop();
        const finalScore = calculateScore('number', score, finalTime);
        
        const result: GameResult = {
          score: finalScore,
          duration: finalTime,
          level,
          gameType: 'number'
        };
        
        onGameComplete(result);
      }, 1500);
    }
  }, [userInput, sequence, level, score, difficulty, stop, onGameComplete, startRound]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && phase === 'input' && userInput.length > 0) {
      handleSubmit();
    }
  }, [phase, userInput, handleSubmit]);

  return (
    <Card className="p-6" data-testid="number-sequence-game">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">Number Sequence</h3>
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

      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="bg-foreground text-background rounded-2xl px-6 py-4 inline-block mb-4">
            <p className="text-sm text-background/70">Level</p>
            <p className="text-3xl font-bold" data-testid="number-level">{level}</p>
          </div>
          
          {phase === 'waiting' && (
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground">
                Memorize the number sequence
              </p>
              <Button 
                onClick={startRound}
                className="px-8 py-3 bg-accent text-accent-foreground rounded-xl font-semibold hover:bg-accent/90"
                data-testid="start-number-round"
              >
                Start Round
              </Button>
            </div>
          )}
        </div>

        {phase === 'showing' && (
          <div className="text-center mb-8">
            <p className="text-lg text-muted-foreground mb-4">Memorize this sequence:</p>
            <div className="flex justify-center space-x-2">
              {sequence.map((number, index) => (
                <div
                  key={index}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary text-primary-foreground scale-110'
                      : index < currentIndex
                      ? 'bg-muted text-muted-foreground'
                      : 'bg-border text-foreground/50'
                  }`}
                  data-testid={`number-digit-${index}`}
                >
                  {index <= currentIndex ? number : '?'}
                </div>
              ))}
            </div>
          </div>
        )}

        {phase === 'input' && (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-lg text-foreground mb-4">
                Enter the sequence you saw:
              </p>
              <Input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value.replace(/[^0-9]/g, ''))}
                onKeyPress={handleKeyPress}
                placeholder="Enter numbers..."
                className="text-center text-2xl font-mono max-w-xs mx-auto"
                maxLength={sequence.length}
                autoFocus
                data-testid="number-input"
              />
              <p className="text-sm text-muted-foreground mt-2">
                {userInput.length} / {sequence.length} digits
              </p>
            </div>
            
            <div className="text-center">
              <Button 
                onClick={handleSubmit}
                disabled={userInput.length === 0}
                className="px-8 py-3 bg-secondary text-secondary-foreground rounded-xl font-semibold hover:bg-secondary/90"
                data-testid="submit-sequence"
              >
                Submit
              </Button>
            </div>
          </div>
        )}

        {feedback && (
          <div className={`text-center py-4 rounded-xl ${
            feedback === 'correct' ? 'bg-secondary/10 text-secondary' : 'bg-destructive/10 text-destructive'
          }`}>
            <p className="text-lg font-semibold">
              {feedback === 'correct' ? '✓ Correct!' : '✗ Incorrect'}
            </p>
          </div>
        )}

        <div className="text-center mt-6">
          <div className="inline-flex items-center space-x-6 bg-muted rounded-2xl px-6 py-3">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Sequence Length</p>
              <p className="text-2xl font-bold text-foreground" data-testid="sequence-length">
                {sequence.length}
              </p>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Score</p>
              <p className="text-2xl font-bold text-primary" data-testid="number-score">
                {score}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
