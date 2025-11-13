"use client";
import { Star, MessageSquare } from "lucide-react";
import { formatRelativeDate } from "@/lib/utils";

export function Testimonials({ testimonials = [], onSubmit }) {
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg font-semibold text-cyan-400">Depoimentos</h3>
      </div>

      {onSubmit && (
        <div className="bg-slate-700 p-4 rounded-lg mb-4">
          <textarea
            placeholder="Compartilhe sua experiência..."
            className="w-full bg-slate-800 rounded-lg px-4 py-2 text-white placeholder-gray-500 mb-3"
            rows="3"
          />
          <button
            onClick={() => onSubmit({ text: "Teste", rating: 5 })}
            className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-500"
          >
            Enviar Depoimento
          </button>
        </div>
      )}

      {testimonials.length > 0 && (
        <div className="space-y-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-700 p-4 rounded-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-white">{testimonial.author}</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-600"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-300 mb-2">{testimonial.text}</p>
              {testimonial.date && (
                <p className="text-xs text-gray-500">
                  {formatRelativeDate(testimonial.date)}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

