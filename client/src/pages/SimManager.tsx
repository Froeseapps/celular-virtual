import { useState } from "react";
import { motion } from "framer-motion";
import { useSimCards, useCreateSimCard, useDeleteSimCard } from "@/hooks/use-sim-cards";
import { CyberButton } from "@/components/CyberButton";
import { Plus, Trash2, Smartphone, Signal, Globe, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { SimCard } from "@shared/schema";

export default function SimManager() {
  const { data: sims, isLoading } = useSimCards();
  const createSim = useCreateSimCard();
  const deleteSim = useDeleteSimCard();
  const { toast } = useToast();
  const [selectedCountry, setSelectedCountry] = useState<string>("US");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleCreate = async () => {
    try {
      await createSim.mutateAsync({ country: selectedCountry });
      setIsCreateOpen(false);
      toast({ title: "SIM Activated", description: "New virtual number acquired successfully." });
    } catch (e) {
      toast({ title: "Activation Failed", description: "Could not provision new number.", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Deactivate this SIM permanently?")) {
      await deleteSim.mutateAsync(id);
      toast({ title: "SIM Deactivated", description: "Number released back to pool." });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="h-full flex flex-col bg-background"
    >
      <header className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20 backdrop-blur-md sticky top-0 z-10">
        <h2 className="text-xl font-display text-white">SIM Deck</h2>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <CyberButton size="sm" variant="secondary">
              <Plus className="w-4 h-4 mr-1" /> New
            </CyberButton>
          </DialogTrigger>
          <DialogContent className="bg-zinc-900 border-zinc-800 text-white font-mono">
            <DialogHeader>
              <DialogTitle className="font-display text-primary">Provision New SIM</DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <label className="text-sm text-zinc-400">Select Region</label>
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger className="bg-zinc-950 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                  <SelectItem value="US">🇺🇸 United States (+1)</SelectItem>
                  <SelectItem value="UK">🇬🇧 United Kingdom (+44)</SelectItem>
                  <SelectItem value="JP">🇯🇵 Japan (+81)</SelectItem>
                  <SelectItem value="BR">🇧🇷 Brazil (+55)</SelectItem>
                  <SelectItem value="DE">🇩🇪 Germany (+49)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <CyberButton 
              onClick={handleCreate} 
              isLoading={createSim.isPending}
              className="w-full"
            >
              Initialize Chip
            </CyberButton>
          </DialogContent>
        </Dialog>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : sims?.length === 0 ? (
          <div className="text-center py-20 opacity-50 space-y-4">
            <Smartphone className="w-16 h-16 mx-auto text-zinc-600" />
            <p className="font-mono text-sm">No Active SIMs Detected</p>
          </div>
        ) : (
          sims?.map((sim) => (
            <SimCardItem 
              key={sim.id} 
              sim={sim} 
              onDelete={() => handleDelete(sim.id)} 
            />
          ))
        )}
      </div>
    </motion.div>
  );
}

function SimCardItem({ sim, onDelete }: { sim: SimCard, onDelete: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden group"
    >
      <div className={`absolute top-0 left-0 w-1 h-full bg-${sim.color}-500 shadow-[0_0_10px_theme('colors.${sim.color}.500')]`} />
      
      <div className="flex justify-between items-start pl-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{getFlag(sim.country)}</span>
            <span className="font-display font-bold text-lg tracking-wide text-white">{sim.operator}</span>
          </div>
          <div className="font-mono text-xl text-primary font-bold tracking-wider">
            {sim.countryCode} {formatPhoneNumber(sim.phoneNumber)}
          </div>
          <div className="flex items-center gap-3 mt-3 text-xs font-mono text-zinc-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <Signal className="w-3 h-3" /> Online
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" /> {sim.country}
            </span>
          </div>
        </div>
        
        <button 
          onClick={onDelete}
          className="p-2 hover:bg-red-500/20 rounded-full text-zinc-500 hover:text-red-500 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Decorative circuitry background */}
      <div className="absolute right-[-20px] bottom-[-20px] opacity-5 pointer-events-none">
        <Smartphone className="w-32 h-32" />
      </div>
    </motion.div>
  );
}

function getFlag(countryCode: string) {
  const flags: Record<string, string> = {
    US: "🇺🇸", UK: "🇬🇧", JP: "🇯🇵", BR: "🇧🇷", DE: "🇩🇪"
  };
  return flags[countryCode] || "🌐";
}

function formatPhoneNumber(num: string) {
  // Simple visual formatter, assumes num is generated cleanly
  return num.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
}
