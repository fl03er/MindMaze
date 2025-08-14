import { useState, useEffect, useCallback } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GameResult, PatternItem } from '@/types/game-types';
import { generatePatternSequence, calculateScore, shuffleArray } from '@/lib/game-utils';
import { useGameTimer } from '@/hooks/use-game-timer';

interface PatternRecognitionProps {
  difficulty: number;
  onGameComplete: (result: GameResult) => void;
  onExit: () => void;
}

const SHAPES = {
  circle: '●',
  square: '■',
  triangle: '▲',
  diamond: '♦',
  star: '★',
  hexagon: '⬢'
};

const COLORS = {
  red: 'text-red-500',
  blue: 'text-blue-500',
  green: 'text-green-500',
  yellow: 'text-yellow-500',
  purple: 'text-purple-500',
  orange: 'text-orange-500'
};

export default function PatternRecognition({ difficulty, onGameComplete, onExit }: PatternRecognitionProps) {
  const [patterns, setPatterns] = useState<PatternItem[]>([]);
  const [missingIndex, setMissingIndex] = useState(0);
  const [options, setOptions] = useState<PatternItem[]>([]);
  const [correctAnswer, setCorrectAnswer] = useState<PatternItem | null>(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isGameActive, setIsGameActive] = useState(true);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  
  const { timeElapsed, formattedTime, stop } = useGameTimer(isGameActive);

  const generateRound = useCallback(() => {
    const sequence = generatePatternSequence(difficulty);
    const missing = Math.floor(Math.random() * (sequence.length - 1)) + 1; // Don't make first item missing
    
    setPatterns(sequence);
    setMissingIndex(missing);
    setCorrectAnswer(sequence[missing]);
    
    // Generate options including the correct answer
    const wrongOptions: PatternItem[] = [];
    const shapes = Object.keys(SHAPES);
    const colors = Object.keys(COLORS);
    
    while (wrongOptions.length < 3) {
      const wrongItem: PatternItem = {
        id: wrongOptions.length + 100,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        size: sequence[missing].size + Math.floor(Math.random() * 20) - 10
      };
      
      // Make sure it's different from the correct answer
      if (wrongItem.shape !== sequence[missing].shape || 
          wrongItem.color !== sequence[missing].color) {
        wrongOptions.push(wrongItem);
      }
    }
    
    const allOptions = shuffleArray([sequence[missing], ...wrongOptions]);
    setOptions(allOptions);
    setSelectedOption(null);
    setFeedback(null);
  }, [difficulty]);

  useEffect(() => {
    generateRound();
  }, [generateRound]);

  const handleOptionClick = useCallback((optionIndex: number, option: PatternItem) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(optionIndex);
    
    const isCorrect = option.shape === correctAnswer?.shape && 
                     option.color === correctAnswer?.color;
    
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    
    if (isCorrect) {
      setScore(prev => prev + (100 + (difficulty * 50)));
    }
    
    setTimeout(() => {
      if (round >= (5 + difficulty * 2)) {
        // Game complete
        setIsGameActive(false);
        const finalTime = stop();
        const finalScore = calculateScore('pattern', score + (isCorrect ? 100 + (difficulty * 50) : 0), finalTime);
        
        const result: GameResult = {
          score: finalScore,
          duration: finalTime,
          accuracy: Math.round((score / (round * (100 + difficulty * 50))) * 100),
          gameType: 'pattern'
        };
        
        onGameComplete(result);
      } else {
        setRound(prev => prev + 1);
        generateRound();
      }
    }, 1500);
  }, [selectedOption, correctAnswer, difficulty, round, score, stop, onGameComplete, generateRound]);

  return (
    <Card className="p-6" data-testid="pattern-recognition-game">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">Pattern Recognition</h3>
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

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <p className="text-lg font-medium text-foreground mb-2">
            Find the missing pattern
          </p>
          <p className="text-sm text-muted-foreground">
            Round {round} of {5 + difficulty * 2}
          </p>
        </div>

        {/* Pattern Sequence */}
        <div className="flex items-center justify-center space-x-4 mb-8 p-6 bg-muted rounded-2xl">
          {patterns.map((item, index) => (
            <div key={item.id} className="flex items-center justify-center">
              {index === missingIndex ? (
                <div className="w-16 h-16 border-2 border-dashed border-muted-foreground rounded-xl flex items-center justify-center">
                  <span className="text-muted-foreground text-2xl">?</span>
                </div>
              ) : (
                <div 
                  className={`${COLORS[item.color as keyof typeof COLORS]} flex items-center justify-center`}
                  style={{ fontSize: `${item.size}px` }}
                  data-testid={`pattern-item-${index}`}
                >
                  {SHAPES[item.shape as keyof typeof SHAPES]}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {options.map((option, index) => (
            <button
              key={option.id}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                selectedOption === index
                  ? feedback === 'correct'
                    ? 'border-secondary bg-secondary/10'
                    : 'border-destructive bg-destructive/10'
                  : 'border-border hover:border-primary bg-card'
              }`}
              onClick={() => handleOptionClick(index, option)}
              disabled={selectedOption !== null}
              data-testid={`pattern-option-${index}`}
            >
              <div 
                className={`${COLORS[option.color as keyof typeof COLORS]} flex items-center justify-center`}
                style={{ fontSize: `${option.size}px` }}
              >
                {SHAPES[option.shape as keyof typeof SHAPES]}
              </div>
            </button>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center space-x-6 bg-muted rounded-2xl px-6 py-3">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Round</p>
              <p className="text-2xl font-bold text-foreground" data-testid="pattern-round">
                {round}
              </p>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Score</p>
              <p className="text-2xl font-bold text-primary" data-testid="pattern-score">
                {score}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
