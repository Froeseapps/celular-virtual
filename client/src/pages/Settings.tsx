import { motion } from "framer-motion";
import { CyberButton } from "@/components/CyberButton";
import { Bell, Shield, Cloud, Wifi, Battery, Smartphone } from "lucide-react";

export default function Settings() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="h-full bg-background flex flex-col"
    >
      <header className="p-6">
        <h2 className="text-2xl font-display text-white">System Config</h2>
        <p className="text-zinc-500 font-mono text-sm mt-1">v4.0.2 [BETA]</p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 space-y-6 pb-20">
        
        {/* Device Info Card */}
        <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-secondary" />
              <span className="font-mono text-sm text-white">Device ID</span>
            </div>
            <span className="font-mono text-xs text-zinc-400">NX-9000-ALPHA</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-3">
              <Battery className="w-5 h-5 text-emerald-400" />
              <span className="font-mono text-sm text-white">Power Core</span>
            </div>
            <span className="font-mono text-xs text-emerald-400">98% OPTIMAL</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-primary" />
              <span className="font-mono text-sm text-white">Network</span>
            </div>
            <span className="font-mono text-xs text-primary animate-pulse">CONNECTED</span>
          </div>
        </div>

        {/* Settings List */}
        <div className="space-y-2">
          <SettingItem icon={Bell} label="Notifications" value="On" />
          <SettingItem icon={Shield} label="Encryption" value="AES-256" />
          <SettingItem icon={Cloud} label="Cloud Sync" value="Paused" />
        </div>

        <CyberButton variant="destructive" className="w-full mt-8">
          Factory Reset
        </CyberButton>
        
        <p className="text-center text-[10px] text-zinc-700 font-mono mt-4">
          UNAUTHORIZED ACCESS IS PROHIBITED BY LAW
        </p>
      </div>
    </motion.div>
  );
}

function SettingItem({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-900/40 border border-white/5 hover:bg-zinc-900 hover:border-white/10 transition-all cursor-pointer group">
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
        <span className="font-sans text-sm text-zinc-300 group-hover:text-white transition-colors">{label}</span>
      </div>
      <span className="font-mono text-xs text-zinc-500">{value}</span>
    </div>
  );
}
