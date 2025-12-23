"use client";

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  usedKeys: { [key: string]: string };
}

const keys = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export default function Keyboard({ onKeyPress, usedKeys }: KeyboardProps) {
  const getKeyColor = (k: string) => {
    if (usedKeys[k] === 'correct') return 'bg-green-500 text-white';
    if (usedKeys[k] === 'present') return 'bg-yellow-500 text-white';
    if (usedKeys[k] === 'absent') return 'bg-gray-400 text-white';
    return 'bg-gray-200';
  };

  return (
    <div className="flex flex-col items-center gap-2 mt-4">
      {keys.map((row, i) => (
        <div key={i} className="flex gap-2">
          {row.split('').map((k) => (
            <button
              key={k}
              onClick={() => onKeyPress(k)}
              className={`w-10 h-14 rounded font-bold ${getKeyColor(k)}`}
            >
              {k}
            </button>
          ))}
          {i === 2 && (
            <>
              <button
                onClick={() => onKeyPress('ENTER')}
                className="w-16 h-14 bg-green-400 text-white rounded font-bold"
              >
                ENTER
              </button>
              <button
                onClick={() => onKeyPress('DELETE')}
                className="w-16 h-14 bg-red-400 text-white rounded font-bold"
              >
                DEL
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
