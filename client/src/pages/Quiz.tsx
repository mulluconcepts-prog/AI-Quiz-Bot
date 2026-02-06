import { useState } from "react";
import { useLocation } from "wouter";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, X, AlertCircle } from "lucide-react";
import { MOCK_QUESTIONS, Difficulty } from "@/lib/mock-data";

export default function Quiz() {
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const difficulty = (searchParams.get("difficulty") as Difficulty) || "Easy";
  
  const questions = MOCK_QUESTIONS[difficulty];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{questionId: number, isCorrect: boolean}[]>([]);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const correct = selectedOption === currentQuestion.correctAnswer;
    setIsAnswered(true);
    
    if (correct) {
      setScore(prev => prev + 1);
    }

    setAnswers(prev => [...prev, {
      questionId: currentQuestion.id,
      isCorrect: correct
    }]);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Finish quiz
      setLocation(`/results?score=${score}&total=${questions.length}&difficulty=${difficulty}`);
    }
  };

  return (
    <MobileContainer className="bg-slate-50">
      {/* Top Bar */}
      <div className="bg-white px-6 pt-6 pb-4 shadow-sm z-10 sticky top-0">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
            {difficulty} Quiz
          </span>
          <span className="text-sm font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full">
            {currentIndex + 1}/{questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2 bg-slate-100" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Question Card */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 leading-snug">
                {currentQuestion.text}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                let stateClass = "border-slate-200 bg-white hover:bg-slate-50";
                
                if (isAnswered) {
                  if (idx === currentQuestion.correctAnswer) {
                    stateClass = "border-green-500 bg-green-50 text-green-900";
                  } else if (idx === selectedOption) {
                    stateClass = "border-red-500 bg-red-50 text-red-900";
                  } else {
                    stateClass = "border-slate-100 opacity-50";
                  }
                } else if (selectedOption === idx) {
                  stateClass = "border-primary bg-primary/5 ring-1 ring-primary";
                }

                return (
                  <motion.button
                    key={idx}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOptionSelect(idx)}
                    className={`
                      w-full text-left p-4 rounded-xl border-2 font-medium transition-all
                      flex items-center justify-between
                      ${stateClass}
                    `}
                  >
                    <span>{option}</span>
                    {isAnswered && idx === currentQuestion.correctAnswer && (
                      <Check className="h-5 w-5 text-green-600" />
                    )}
                    {isAnswered && idx === selectedOption && idx !== currentQuestion.correctAnswer && (
                      <X className="h-5 w-5 text-red-600" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Explanation Box */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3"
              >
                <AlertCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <span className="font-semibold block mb-1">Explanation</span>
                  {currentQuestion.explanation}
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Action Area */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-100">
        {!isAnswered ? (
          <Button 
            size="lg" 
            className="w-full rounded-full h-14 text-lg"
            onClick={handleSubmit}
            disabled={selectedOption === null}
          >
            Check Answer
          </Button>
        ) : (
          <Button 
            size="lg" 
            className="w-full rounded-full h-14 text-lg" // Primary color by default
            onClick={handleNext}
          >
            {currentIndex < questions.length - 1 ? "Next Question" : "See Results"}
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        )}
      </div>
    </MobileContainer>
  );
}
