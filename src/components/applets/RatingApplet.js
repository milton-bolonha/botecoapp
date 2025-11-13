"use client";
import { Star } from "lucide-react";
import { useState } from "react";

export function RatingApplet({ onSubmit }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    onSubmit?.({ rating, comment });
  };

  return (
    <div className="space-y-3 animate-fade-in">
      <h3 className="text-lg font-semibold text-cyan-400 mb-2">
        Como foi sua experiência?
      </h3>
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} onClick={() => setRating(star)}>
            <Star
              className={`w-8 h-8 transition-colors ${
                rating >= star
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-600 hover:text-gray-500"
              }`}
            />
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Deixe um comentário (opcional)..."
        rows="2"
      />
      <button 
        onClick={handleSubmit}
        className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-cyan-500"
      >
        Enviar Avaliação
      </button>
    </div>
  );
}

