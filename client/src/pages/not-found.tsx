import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Link } from "wouter";
import { CyberButton } from "@/components/CyberButton";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 p-4">
      <Card className="w-full max-w-md bg-zinc-900 border-red-900/50">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-red-500 font-bold uppercase tracking-wider font-display">
            <AlertTriangle className="h-6 w-6" />
            System Error 404
          </div>
          
          <h1 className="text-2xl font-bold text-gray-100 mb-4 font-mono">
            Resource Not Found
          </h1>
          
          <p className="text-gray-400 mb-6 font-mono text-sm">
            The requested data segment is corrupted or missing from the memory bank.
          </p>

          <Link href="/">
            <CyberButton variant="secondary" className="w-full">
              Reboot System
            </CyberButton>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
