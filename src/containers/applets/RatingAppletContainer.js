"use client";
import { RatingApplet } from "@/components/applets/RatingApplet";

export function RatingAppletContainer() {
  const handleSubmit = (ratingData) => {
    console.log("Avaliação enviada:", ratingData);
  };
  
  return <RatingApplet onSubmit={handleSubmit} />;
}

