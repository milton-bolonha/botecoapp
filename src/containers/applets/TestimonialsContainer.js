"use client";
import { useBarContext } from "@/context/BarContext";
import { Testimonials } from "@/components/applets/Testimonials";

export function TestimonialsContainer() {
  const { testimonials, addTestimonial } = useBarContext();
  
  const handleSubmit = (testimonialData) => {
    const newTestimonial = {
      id: Date.now(),
      ...testimonialData,
      date: new Date().toISOString(),
    };
    addTestimonial(newTestimonial);
  };
  
  return <Testimonials testimonials={testimonials} onSubmit={handleSubmit} />;
}

