"use client";

import { useEffect, useState } from "react";
import Board from "./components/Board";
import Keyboard from "./components/Keyboard";
import Modal from "./components/Modal";
import { getRandomWord } from "./utils/getRandomWord";

export default function Home() {
  const [word, setWord] = useState('');
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  const [usedKeys, setUsedKeys] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setWord(getRandomWord().toUpperCase());
  }, []);

  useEffect(() => {
    if (guesses.includes(word) && word !== '') {
      setResultMessage('🎉 You Win!');
      setGameOver(true);
    } else if (guesses.length >= 6) {
      setResultMessage(`💀 You Lose! Word was: ${word}`);
      setGameOver(true);
    }
  }, [guesses, word]);

  const resetGame = () => {
    setWord(getRandomWord().toUpperCase());
    setGuesses([]);
    setCurrentGuess('');
    setGameOver(false);
    setResultMessage('');
    setUsedKeys({});
  };

  const handleKeyPress = (key: string) => {
    if (gameOver) return;

    const limit = 5;
    const upperKey = key.toUpperCase();

    if (upperKey === 'ENTER') {
      if (currentGuess.length === limit) {
        setGuesses(prev => [...prev, currentGuess]);
        updateUsedKeys(currentGuess);
        setCurrentGuess('');
      }
    } else if (upperKey === 'DELETE' || upperKey === 'BACKSPACE') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (currentGuess.length < limit && /^[A-Z]$/.test(upperKey)) {
      setCurrentGuess(prev => prev + upperKey);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      let key = e.key;
      if (key === 'Enter') key = 'ENTER';
      if (key === 'Backspace') key = 'DELETE';
      // Allow only letters, Enter, or Backspace
      if (/^[a-zA-Z]$/.test(key) || key === 'ENTER' || key === 'DELETE') {
        handleKeyPress(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, currentGuess]); // Re-bind when state changes to capture correct closures if not using refs, or better: use functional updates in handleKeyPress

  const updateUsedKeys = (guess: string) => {
    const updatedKeys = { ...usedKeys };
    guess.split('').forEach((letter, idx) => {
      if (word[idx] === letter) {
        updatedKeys[letter] = 'correct';
      } else if (word.includes(letter)) {
        if (updatedKeys[letter] !== 'correct') updatedKeys[letter] = 'present';
      } else {
        if (!updatedKeys[letter]) updatedKeys[letter] = 'absent';
      }
    });
    setUsedKeys(updatedKeys);
  };

  return (
    <main className="flex flex-col items-center min-h-screen p-8 bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Wordle Clone</h1>
      <Board word={word} guesses={guesses} currentGuess={currentGuess} />
      <Keyboard onKeyPress={handleKeyPress} usedKeys={usedKeys} />
      <Modal isOpen={gameOver} message={resultMessage} onClose={resetGame} />
    </main>
  );
}
