interface CellProps {
    letter: string;
    status: 'correct' | 'present' | 'absent' | '';
  }
  
  export default function Cell({ letter, status }: CellProps) {
    const base = "w-12 h-12 flex items-center justify-center border text-2xl font-bold";
    const statusClasses = {
      correct: "bg-green-500 text-white",
      present: "bg-yellow-500 text-white",
      absent: "bg-gray-400 text-white",
      "": "bg-white text-black",
    };
  
    return (
      <div className={`${base} ${statusClasses[status]}`}>
        {letter}
      </div>
    );
  }
  