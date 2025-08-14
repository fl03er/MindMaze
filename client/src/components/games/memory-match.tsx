import { useState, useEffect, useCallback } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GameCard, GameResult } from '@/types/game-types';
import { generateMemoryCards, calculateScore } from '@/lib/game-utils';
import { useGameTimer } from '@/hooks/use-game-timer';

interface MemoryMatchProps {
  difficulty: number;
  onGameComplete: (result: GameResult) => void;
  onExit: () => void;
}

export default function MemoryMatch({ difficulty, onGameComplete, onExit }: MemoryMatchProps) {
  const [cards, setCards] = useState<GameCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [isGameActive, setIsGameActive] = useState(true);
  
  const { timeElapsed, formattedTime, stop } = useGameTimer(isGameActive);

  useEffect(() => {
    const newCards = generateMemoryCards(difficulty);
    setCards(newCards);
  }, [difficulty]);

  const handleCardClick = useCallback((cardId: number) => {
    if (!isGameActive || flippedCards.length >= 2) return;
    
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    // Flip the card
    setCards(prev => prev.map(c => 
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isMatched: true }
              : c
          ));
          setMatchedPairs(prev => prev + 1);
          setScore(prev => prev + 100);
          setFlippedCards([]);
        }, 500);
      } else {
        // No match - flip back after delay
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isFlipped: false }
              : c
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  }, [cards, flippedCards, isGameActive]);

  useEffect(() => {
    const totalPairs = cards.length / 2;
    if (matchedPairs === totalPairs && totalPairs > 0) {
      setIsGameActive(false);
      const finalTime = stop();
      const finalScore = calculateScore('memory', score, finalTime, moves);
      
      const result: GameResult = {
        score: finalScore,
        duration: finalTime,
        moves,
        gameType: 'memory'
      };
      
      setTimeout(() => onGameComplete(result), 1000);
    }
  }, [matchedPairs, cards.length, score, moves, stop, onGameComplete]);

  return (
    <Card className="p-6" data-testid="memory-match-game">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">Memory Match</h3>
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

      <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`flip-card w-16 h-16 cursor-pointer ${card.isFlipped || card.isMatched ? 'flipped' : ''}`}
            onClick={() => handleCardClick(card.id)}
            data-testid={`memory-card-${card.id}`}
          >
            <div className="flip-card-inner w-full h-full">
              <div className="flip-card-front bg-gradient-to-br from-muted to-muted/80 rounded-xl flex items-center justify-center">
                <span className="text-muted-foreground text-lg">?</span>
              </div>
              <div className={`flip-card-back bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center`}>
                <span className="text-white text-lg">{card.symbol}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <div className="inline-flex items-center space-x-6 bg-muted rounded-2xl px-6 py-3">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Matches</p>
            <p className="text-2xl font-bold text-foreground" data-testid="match-count">
              {matchedPairs}
            </p>
          </div>
          <div className="w-px h-8 bg-border"></div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Moves</p>
            <p className="text-2xl font-bold text-foreground" data-testid="move-count">
              {moves}
            </p>
          </div>
          <div className="w-px h-8 bg-border"></div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Score</p>
            <p className="text-2xl font-bold text-primary" data-testid="current-score">
              {score}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
