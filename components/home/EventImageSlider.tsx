"use client";

import Image from "next/image";
import { EVENTS } from "@/lib/data";

export default function EventImageSlider() {
  // Duplicate events to ensure continuous seamless scrolling
  const scrollItems = [...EVENTS, ...EVENTS, ...EVENTS];

  return (
    <div className="w-full overflow-hidden py-10 bg-background border-y border-border relative">
      {/* Edge Gradients for smooth fade in/out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      
      <div className="flex w-max animate-marquee space-x-6 items-center">
        {scrollItems.map((event, idx) => (
          <div 
            key={`${event.id}-${idx}`} 
            className="relative w-[300px] h-[200px] md:w-[400px] md:h-[260px] rounded-xl overflow-hidden shrink-0 group border border-white/5"
          >
            <Image
              src={event.image}
              alt={event.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 300px, 400px"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Content */}
            <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <span 
                className="text-xs font-bold px-2 py-1 rounded-md mb-2 inline-block"
                style={{ backgroundColor: `${event.color}40`, color: event.color }}
              >
                {event.category}
              </span>
              <h3 className="text-white font-bold text-lg leading-tight" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                {event.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
