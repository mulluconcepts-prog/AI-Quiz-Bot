import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { motion } from "framer-motion";
import { Loader2, FileText, BrainCircuit, Sparkles } from "lucide-react";

export default function Processing() {
  const [location, setLocation] = useLocation();
  const [step, setStep] = useState(0);

  // Parse query params
  const searchParams = new URLSearchParams(window.location.search);
  const difficulty = searchParams.get("difficulty") || "Easy";
  const filename = searchParams.get("filename") || "notes.pdf";

  const steps = [
    { icon: FileText, text: "Extracting text from PDF...", duration: 2000 },
    { icon: BrainCircuit, text: "Chunking content...", duration: 1500 },
    { icon: Sparkles, text: "AI Generating Questions...", duration: 2500 },
  ];

  useEffect(() => {
    let currentStep = 0;

    const runSteps = async () => {
      for (const s of steps) {
        setStep(currentStep);
        await new Promise(resolve => setTimeout(resolve, s.duration));
        currentStep++;
      }
      // Navigate to quiz
      setLocation(`/quiz?difficulty=${difficulty}`);
    };

    runSteps();
  }, [difficulty, setLocation]);

  const CurrentIcon = steps[Math.min(step, steps.length - 1)].icon;

  return (
    <MobileContainer className="items-center justify-center bg-slate-50">
      <div className="w-full max-w-xs text-center space-y-8 p-6">
        
        <motion.div
          key={step}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative mx-auto h-32 w-32 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full border-t-primary animate-spin" />
          <CurrentIcon className="h-12 w-12 text-primary relative z-10" />
        </motion.div>

        <div className="space-y-2">
          <motion.h2 
            key={`text-${step}`}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xl font-bold text-slate-900"
          >
            {steps[Math.min(step, steps.length - 1)].text}
          </motion.h2>
          <p className="text-slate-500 text-sm">
            analyzing {filename}
          </p>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center space-x-2">
          {steps.map((_, i) => (
            <motion.div
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ${
                i <= step ? "w-8 bg-primary" : "w-2 bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </MobileContainer>
  );
}
