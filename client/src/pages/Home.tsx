import { motion } from "framer-motion";
import { AppIcon } from "@/components/AppIcon";
import { Smartphone, MessageSquareText, Settings, Globe } from "lucide-react";

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col p-6 bg-[url('https://pixabay.com/get/gdfc6cb95d1319103b8327f9fe7da5391b4d1696a5cb450d81b98f808090d362eeb6e738777543125c3d31866af381ccf3a798ebbd1be0f52768228ed54cfa61d_1280.jpg')] bg-cover bg-center relative"
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Date/Time Widget */}
        <div className="mt-8 mb-12 text-center">
          <h1 className="text-6xl font-display text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
            20:77
          </h1>
          <p className="text-secondary font-mono tracking-widest uppercase text-sm mt-2">
            Night City // Sector 4
          </p>
        </div>

        {/* App Grid */}
        <div className="grid grid-cols-4 gap-y-8 gap-x-4">
          <AppIcon 
            icon={Smartphone} 
            label="Sim Mgr" 
            href="/sims" 
            color="bg-gradient-to-br from-indigo-600 to-purple-700"
          />
          <AppIcon 
            icon={MessageSquareText} 
            label="Messages" 
            href="/messages" 
            color="bg-gradient-to-br from-green-600 to-teal-700"
            notificationCount={3}
          />
          <AppIcon 
            icon={Globe} 
            label="Net" 
            href="/browser" 
            color="bg-gradient-to-br from-blue-600 to-cyan-700"
          />
          <AppIcon 
            icon={Settings} 
            label="Config" 
            href="/settings" 
            color="bg-gradient-to-br from-zinc-600 to-zinc-800"
          />
        </div>
      </div>

      {/* Dock */}
      <div className="relative z-10 mt-auto">
        <div className="glass-panel rounded-3xl p-4 flex justify-around items-center backdrop-blur-xl bg-white/5 border-white/10">
          <AppIcon 
            icon={Smartphone} 
            label="" 
            href="/sims" 
            color="bg-transparent"
          />
          <AppIcon 
            icon={MessageSquareText} 
            label="" 
            href="/messages" 
            color="bg-transparent"
          />
          <AppIcon 
            icon={Globe} 
            label="" 
            href="/browser" 
            color="bg-transparent"
          />
          <AppIcon 
            icon={Settings} 
            label="" 
            href="/settings" 
            color="bg-transparent"
          />
        </div>
      </div>
    </motion.div>
  );
}
