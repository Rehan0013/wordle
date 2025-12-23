import Row from "./Row";

interface BoardProps {
  word: string;
  guesses: string[];
  currentGuess: string;
}

export default function Board({ word, guesses, currentGuess }: BoardProps) {
  const empties = Math.max(0, 6 - 1 - guesses.length); // 6 total - submitted - current (1)

  return (
    <div className="flex flex-col gap-4 my-4">
      {guesses.map((g, idx) => (
        <Row key={idx} word={word} guess={g} isSubmitted={true} />
      ))}

      {guesses.length < 6 && (
        <Row word={word} guess={currentGuess} isSubmitted={false} />
      )}

      {Array.from({ length: empties }).map((_, idx) => (
        <Row key={`empty-${idx}`} word={word} guess="" isSubmitted={false} />
      ))}
    </div>
  );
}
