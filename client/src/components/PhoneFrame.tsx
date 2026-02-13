import { ReactNode, useState, useEffect } from "react";
import { Battery, Signal, Wifi } from "lucide-react";
import { format } from "date-fns";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  const [time, setTime] = useState(new Date());
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Home indicator handler
  const goHome = () => setLocation("/");

  return (
    <div className="flex items-center justify-center min-h-screen p-4 md:p-8">
      {/* Outer Casing */}
      <div className="relative w-full max-w-[380px] h-[800px] bg-zinc-900 rounded-[3rem] shadow-2xl border-[6px] border-zinc-800 ring-1 ring-white/10 overflow-hidden z-10">
        
        {/* Screen */}
        <div className="absolute inset-0 bg-background overflow-hidden flex flex-col scanlines">
          
          {/* Status Bar */}
          <div className="h-8 px-5 flex items-center justify-between bg-black/40 backdrop-blur-sm z-50 text-xs font-mono text-primary/80 shrink-0">
            <span className="font-bold tracking-widest">{format(time, "HH:mm")}</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3 h-3" />
            </div>
          </div>

          {/* Dynamic Content Area */}
          <div className="flex-1 relative overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              {children}
            </AnimatePresence>
          </div>

          {/* Home Indicator Area */}
          <div className="h-8 flex items-center justify-center shrink-0 bg-gradient-to-t from-black/80 to-transparent z-50 cursor-pointer" onClick={goHome}>
            <motion.div 
              whileTap={{ scale: 0.9, backgroundColor: "rgba(255, 0, 255, 0.8)" }}
              className="w-32 h-1 bg-white/30 rounded-full" 
            />
          </div>
        </div>

        {/* Glossy Reflection overlay */}
        <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none bg-gradient-to-br from-white/5 to-transparent opacity-50 z-20"></div>
      </div>

      {/* Ambient Glow behind phone */}
      <div className="absolute w-[400px] h-[800px] bg-primary/20 blur-[100px] -z-10 rounded-full opacity-50 pointer-events-none animate-pulse"></div>
    </div>
  );
}
