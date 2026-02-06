import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Upload, FileText, CheckCircle2, ChevronRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { Difficulty } from "@/lib/mock-data";

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("Easy");
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const startQuiz = () => {
    if (!file) return;
    // Pass difficulty via query param or store (using query param for simplicity)
    setLocation(`/processing?difficulty=${selectedDifficulty}&filename=${encodeURIComponent(file.name)}`);
  };

  return (
    <MobileContainer>
      <div className="flex-1 flex flex-col p-6 space-y-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2 mt-8"
        >
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Study Assistant
          </h1>
          <p className="text-slate-500 text-lg">
            Turn your notes into interactive quizzes instantly.
          </p>
        </motion.div>

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            1. Upload Material
          </h2>
          
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative group cursor-pointer border-2 border-dashed rounded-2xl p-8
              transition-all duration-300 ease-in-out
              ${file ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-primary/50 hover:bg-slate-50'}
            `}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".pdf"
              onChange={handleFileChange}
            />
            
            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <div className={`
                h-16 w-16 rounded-full flex items-center justify-center transition-colors
                ${file ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-white'}
              `}>
                {file ? <CheckCircle2 className="h-8 w-8" /> : <Upload className="h-8 w-8" />}
              </div>
              <div>
                {file ? (
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-900 line-clamp-1">{file.name}</p>
                    <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    <p className="text-xs text-primary font-medium mt-2">Tap to change</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-900">Tap to upload PDF</p>
                    <p className="text-sm text-slate-500">Supports Python lecture notes & docs</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Difficulty Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            2. Select Difficulty
          </h2>
          
          <RadioGroup 
            defaultValue="Easy" 
            value={selectedDifficulty}
            onValueChange={(val) => setSelectedDifficulty(val as Difficulty)}
            className="grid grid-cols-3 gap-3"
          >
            {(["Easy", "Medium", "Hard"] as const).map((level) => (
              <div key={level}>
                <RadioGroupItem value={level} id={level} className="peer sr-only" />
                <Label
                  htmlFor={level}
                  className="
                    flex flex-col items-center justify-center py-4 rounded-xl border-2 border-slate-200 
                    cursor-pointer bg-white transition-all
                    peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 peer-data-[state=checked]:text-primary
                    hover:bg-slate-50 font-medium
                  "
                >
                  {level}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </motion.div>
      </div>

      {/* Footer Action */}
      <div className="p-6 bg-white/80 backdrop-blur-md sticky bottom-0 border-t border-slate-100">
        <Button 
          size="lg" 
          className="w-full rounded-full h-14 text-lg font-medium shadow-lg shadow-primary/20"
          disabled={!file}
          onClick={startQuiz}
        >
          Generate Quiz
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </MobileContainer>
  );
}
