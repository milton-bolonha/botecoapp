"use client";
import { useBarContext } from "@/context/BarContext";
import { ArtistNight } from "@/components/applets/ArtistNight";

export function ArtistNightContainer() {
  const { artist, addMusicRequest } = useBarContext();
  
  const handleRequestMusic = (song) => {
    const request = {
      id: Date.now(),
      song,
      table: 4, // Será melhorado depois
      status: "pending",
    };
    addMusicRequest(request);
  };
  
  const handleTip = () => {
    // Lógica de gorjeta para artista
    console.log("Gorjeta para artista");
  };
  
  return (
    <ArtistNight
      artist={artist}
      musicRequests={artist?.musicRequests || []}
      onRequestMusic={handleRequestMusic}
      onTip={handleTip}
    />
  );
}

