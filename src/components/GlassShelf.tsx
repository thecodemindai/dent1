import { ReactNode } from 'react';
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface GlassShelfProps {
  children: ReactNode;
  className?: string;
}

export function GlassShelf({ children, className }: GlassShelfProps) {
  return (
    <div className={cn("relative py-8", className)}>
      {/* The Glass Bar Effect */}
      <div className="absolute top-1/2 left-0 right-0 h-16 -translate-y-1/2 bg-white/20 backdrop-blur-md border-y border-white/30 z-10 pointer-events-none" />
      
      {/* Scrollable Content */}
      <div className="flex overflow-x-auto gap-6 px-6 pb-4 pt-2 snap-x snap-mandatory scrollbar-hide relative z-20">
        {children}
      </div>
    </div>
  );
}

interface ShelfItemProps {
  image: string;
  title: string;
  subtitle: string;
  onClick?: () => void;
}

export function ShelfItem({ image, title, subtitle, onClick }: ShelfItemProps) {
  return (
    <motion.div 
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="flex-shrink-0 w-32 flex flex-col gap-3 snap-center cursor-pointer group"
    >
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg transition-transform duration-300 group-hover:-translate-y-2">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
      </div>
      <div className="text-center">
        <h3 className="font-serif font-semibold text-lg leading-tight">{title}</h3>
        <p className="text-xs text-gray-600 uppercase tracking-wider mt-1">{subtitle}</p>
      </div>
    </motion.div>
  );
}
