import { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface AppIconProps {
  icon: LucideIcon;
  label: string;
  href: string;
  color?: string;
  notificationCount?: number;
}

export function AppIcon({ icon: Icon, label, href, color = "bg-zinc-800", notificationCount }: AppIconProps) {
  return (
    <Link href={href} className="flex flex-col items-center gap-2 group">
      <div className="relative">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`
            w-16 h-16 rounded-2xl ${color} 
            flex items-center justify-center 
            shadow-lg border border-white/5
            group-hover:shadow-primary/20 group-hover:border-primary/50
            transition-colors duration-300
          `}
        >
          <Icon className="w-8 h-8 text-white/90" />
        </motion.div>
        
        {notificationCount ? (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center text-[10px] font-bold text-white border border-black shadow-sm">
            {notificationCount}
          </div>
        ) : null}
      </div>
      <span className="text-xs font-medium text-white/80 tracking-wide">{label}</span>
    </Link>
  );
}
