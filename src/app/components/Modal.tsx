"use client";

interface ModalProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
}

export default function Modal({ isOpen, message, onClose }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold">{message}</h2>
        <button
          onClick={onClose}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
