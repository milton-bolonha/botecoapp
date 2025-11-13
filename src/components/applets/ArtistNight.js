"use client";
import { Mic, Music, Heart } from "lucide-react";
import { formatRelativeDate } from "@/lib/utils";

export function ArtistNight({ artist, musicRequests = [], onRequestMusic, onTip }) {
  if (!artist) {
    return (
      <div className="text-gray-400 text-center py-4">
        Nenhum artista programado para hoje.
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <Mic className="w-8 h-8 text-purple-400" />
        <div>
          <h3 className="text-lg font-semibold text-cyan-400">{artist.name}</h3>
          <p className="text-sm text-gray-400">{artist.genre}</p>
        </div>
      </div>

      {artist.repertoire && artist.repertoire.length > 0 && (
        <div className="bg-slate-700 p-4 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Repertório</h4>
          <div className="flex flex-wrap gap-2">
            {artist.repertoire.map((song, idx) => (
              <button
                key={idx}
                onClick={() => onRequestMusic?.(song)}
                className="bg-slate-800 text-white px-3 py-1 rounded-full text-sm hover:bg-slate-600"
              >
                {song}
              </button>
            ))}
          </div>
        </div>
      )}

      {musicRequests.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Pedidos de Música</h4>
          <div className="space-y-2">
            {musicRequests.map((request) => (
              <div
                key={request.id}
                className="flex items-center justify-between bg-slate-700 p-3 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-purple-400" />
                  <span className="text-white">{request.song}</span>
                </div>
                <span className="text-xs text-gray-400">
                  Mesa {request.table}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

