import Cell from "./Cell";

interface RowProps {
  word: string;
  guess: string;
  isSubmitted?: boolean;
}

export default function Row({ word, guess, isSubmitted = false }: RowProps) {
  const splitWord = word.split('');
  const splitGuess = guess.split('');

  const getStatus = (letter: string, index: number) => {
    if (!isSubmitted || !letter) return '';
    if (letter === splitWord[index]) return 'correct';
    if (splitWord.includes(letter)) return 'present';
    return 'absent';
  };

  return (
    <div className="flex gap-2">
      {Array.from({ length: 5 }).map((_, idx) => (
        <Cell key={idx} letter={splitGuess[idx] || ''} status={getStatus(splitGuess[idx], idx)} />
      ))}
    </div>
  );
}
