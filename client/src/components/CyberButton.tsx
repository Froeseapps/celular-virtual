import { ButtonHTMLAttributes, ReactNode, forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface CyberButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "destructive" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const CyberButton = forwardRef<HTMLButtonElement, CyberButtonProps>(({ 
  children, 
  className, 
  variant = "primary", 
  size = "md",
  isLoading,
  ...props 
}, ref) => {
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_-3px_rgba(236,72,153,0.5)] border-transparent",
    secondary: "bg-secondary/10 text-secondary hover:bg-secondary/20 border-secondary/50 shadow-[0_0_10px_-3px_rgba(6,182,212,0.3)]",
    destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 border-destructive/50",
    ghost: "bg-transparent hover:bg-white/5 text-white/70 hover:text-white border-transparent",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-6 text-base",
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative overflow-hidden font-display font-bold uppercase tracking-wider rounded-md border transition-all flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        isLoading && "opacity-70 cursor-not-allowed",
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      )}
      {children}
      
      {/* Glitch effect overlay on hover */}
      <div className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
    </motion.button>
  );
});

CyberButton.displayName = "CyberButton";
