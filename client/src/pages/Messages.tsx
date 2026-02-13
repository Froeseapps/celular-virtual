import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSimCards } from "@/hooks/use-sim-cards";
import { useMessages, useSimulateMessage, useMarkMessageRead } from "@/hooks/use-messages";
import { CyberButton } from "@/components/CyberButton";
import { MessageCircle, Send, ArrowLeft, MoreVertical, Search, CheckCircle2, User } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Message, SimCard } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Messages() {
  const [selectedSimId, setSelectedSimId] = useState<number | null>(null);
  
  return (
    <AnimatePresence mode="wait">
      {selectedSimId ? (
        <InboxView 
          key="inbox" 
          simId={selectedSimId} 
          onBack={() => setSelectedSimId(null)} 
        />
      ) : (
        <SimListView 
          key="simList" 
          onSelect={setSelectedSimId} 
        />
      )}
    </AnimatePresence>
  );
}

function SimListView({ onSelect }: { onSelect: (id: number) => void }) {
  const { data: sims } = useSimCards();
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="h-full flex flex-col bg-background"
    >
      <header className="p-4 border-b border-white/10 bg-black/20 backdrop-blur-md">
        <h2 className="text-xl font-display text-white">Encrypted Comms</h2>
        <p className="text-xs text-zinc-500 font-mono">Select a secure line</p>
      </header>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {sims?.map((sim) => (
          <div 
            key={sim.id}
            onClick={() => onSelect(sim.id)}
            className="p-4 rounded-lg bg-zinc-900/50 border border-white/5 hover:border-primary/50 hover:bg-zinc-900 transition-all cursor-pointer flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-primary border border-white/10 group-hover:shadow-[0_0_10px_theme('colors.primary.DEFAULT')] transition-shadow">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-sm text-white">{sim.operator}</div>
                <div className="text-xs text-zinc-500">{sim.countryCode} {sim.phoneNumber}</div>
              </div>
            </div>
            <div className="text-xs text-zinc-600 font-mono group-hover:text-primary">&gt;</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function InboxView({ simId, onBack }: { simId: number, onBack: () => void }) {
  const { data: messages } = useMessages(simId);
  const { data: sim } = useSimCards(); // This fetches list, can be optimized to fetch single
  const currentSim = sim?.find(s => s.id === simId);
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="h-full flex flex-col bg-background"
    >
      <header className="p-3 border-b border-white/10 bg-black/20 backdrop-blur-md flex items-center gap-3">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h2 className="text-sm font-bold text-white font-mono">{currentSim?.phoneNumber}</h2>
          <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Secure Channel Active
          </div>
        </div>
        <SimulationDialog simId={simId} />
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600 gap-2">
            <div className="w-16 h-16 rounded-full border border-dashed border-zinc-700 flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <p className="font-mono text-xs">No intercepted packets</p>
          </div>
        ) : (
          messages?.map((msg) => (
            <MessageItem key={msg.id} message={msg} simId={simId} />
          ))
        )}
      </div>
    </motion.div>
  );
}

function MessageItem({ message, simId }: { message: Message, simId: number }) {
  const markRead = useMarkMessageRead();
  const isSender = false; // All are received in this simulation

  // Auto mark read on render/view
  if (!message.isRead && !markRead.isPending) {
    // Ideally use IntersectionObserver, but simple effect here ok
    markRead.mutate({ messageId: message.id, simCardId: simId });
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isSender ? 'justify-end' : 'justify-start'}`}
    >
      <div className="max-w-[85%] space-y-1">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center border border-white/10">
            <User className="w-3 h-3 text-zinc-400" />
          </div>
          <span className="text-xs font-mono text-primary">{message.sender}</span>
        </div>
        
        <div className={`
          p-3 rounded-lg text-sm font-sans leading-relaxed relative
          bg-zinc-900 border border-white/10 text-zinc-100 shadow-md
          ${!message.isRead ? 'border-l-2 border-l-primary neon-border' : ''}
        `}>
          {message.content}
        </div>
        
        <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono pl-1">
          {format(new Date(message.receivedAt || Date.now()), "HH:mm")}
          {message.isRead && <CheckCircle2 className="w-3 h-3 text-blue-500" />}
        </div>
      </div>
    </motion.div>
  );
}

function SimulationDialog({ simId }: { simId: number }) {
  const [open, setOpen] = useState(false);
  const simulate = useSimulateMessage();
  const { toast } = useToast();
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      await simulate.mutateAsync({
        simCardId: simId,
        sender: formData.get('sender') as string,
        content: formData.get('content') as string,
      });
      setOpen(false);
      toast({ title: "Signal Received", description: "Incoming packet intercepted." });
    } catch {
      toast({ title: "Error", description: "Signal lost.", variant: "destructive" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="p-2 hover:bg-white/10 rounded-full text-white">
          <MoreVertical className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="bg-zinc-900 border-zinc-800 text-white w-[90%] max-w-[320px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-mono text-sm uppercase text-primary">Simulate Traffic</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-400">Sender ID</label>
            <Input name="sender" placeholder="Google / +15550000" className="bg-black/50 border-zinc-700 font-mono text-sm" required />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-400">Payload</label>
            <Textarea name="content" placeholder="Your verification code is 8829" className="bg-black/50 border-zinc-700 font-sans text-sm resize-none" rows={3} required />
          </div>
          <CyberButton type="submit" isLoading={simulate.isPending} className="w-full">
            <Send className="w-3 h-3 mr-2" /> Inject Packet
          </CyberButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
