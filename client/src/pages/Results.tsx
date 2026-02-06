import { useLocation } from "wouter";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { RefreshCw, Home, Trophy, Share2 } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function Results() {
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const score = parseInt(searchParams.get("score") || "0");
  const total = parseInt(searchParams.get("total") || "5");
  const difficulty = searchParams.get("difficulty") || "Easy";
  
  const percentage = Math.round((score / total) * 100);
  
  let grade = "Keep Studying";
  let color = "text-slate-600";
  
  if (percentage === 100) {
    grade = "Perfect Score!";
    color = "text-green-600";
  } else if (percentage >= 80) {
    grade = "Excellent!";
    color = "text-primary";
  } else if (percentage >= 60) {
    grade = "Good Job";
    color = "text-blue-600";
  }

  useEffect(() => {
    if (percentage >= 60) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [percentage]);

  return (
    <MobileContainer className="bg-white">
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-8">
        
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-yellow-100 rounded-full blur-2xl opacity-50" />
          <Trophy className={`h-32 w-32 ${percentage >= 60 ? "text-yellow-500" : "text-slate-300"} relative z-10`} />
        </motion.div>

        <div className="space-y-2">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-2xl font-bold ${color}`}
          >
            {grade}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-6xl font-black text-slate-900 tracking-tight"
          >
            {percentage}%
          </motion.h1>
          <p className="text-slate-500 font-medium">
            You answered {score} out of {total} correctly on {difficulty} mode.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full pt-8">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Accuracy</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{percentage}%</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Time</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">2m 14s</p>
          </div>
        </div>

      </div>

      <div className="p-6 space-y-3">
        <Button 
          variant="outline" 
          className="w-full h-14 rounded-full text-lg border-2 hover:bg-slate-50"
          onClick={() => setLocation("/")}
        >
          <RefreshCw className="mr-2 h-5 w-5" />
          Try Another PDF
        </Button>
        
        <Button 
          className="w-full h-14 rounded-full text-lg"
          onClick={() => {}}
        >
          <Share2 className="mr-2 h-5 w-5" />
          Share Result
        </Button>
      </div>
    </MobileContainer>
  );
}
