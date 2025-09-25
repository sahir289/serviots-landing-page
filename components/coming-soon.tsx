import { useState } from "react";

export default function ComingSoonButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-xl p-10 flex flex-col items-center gap-4 shadow-lg">
        <h2 className="text-3xl md:text-5xl font-semibold text-white text-center">
          Coming Soon
        </h2>
        <button
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}
