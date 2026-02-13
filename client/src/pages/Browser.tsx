import { motion } from "framer-motion";
import { Search, Lock } from "lucide-react";

export default function Browser() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="h-full bg-zinc-950 flex flex-col"
    >
      <div className="bg-zinc-900 p-2 flex items-center gap-2 border-b border-zinc-800">
        <div className="flex-1 bg-zinc-950 rounded-full h-8 flex items-center px-3 border border-zinc-800">
          <Lock className="w-3 h-3 text-emerald-500 mr-2" />
          <span className="text-xs font-mono text-zinc-400">darknet://market.onion</span>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <Search className="w-12 h-12 text-zinc-700" />
        <h3 className="text-xl font-display text-zinc-600">Access Denied</h3>
        <p className="text-xs font-mono text-zinc-700 max-w-[200px]">
          Tor connection requires elevated privileges. Contact your sysadmin.
        </p>
      </div>
    </motion.div>
  );
}
