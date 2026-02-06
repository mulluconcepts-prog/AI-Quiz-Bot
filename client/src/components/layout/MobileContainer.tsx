import React from "react";
import { cn } from "@/lib/utils";

interface MobileContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const MobileContainer = ({ children, className, ...props }: MobileContainerProps) => {
  return (
    <div className="min-h-screen w-full bg-slate-100 flex justify-center">
      <div 
        className={cn(
          "w-full max-w-md bg-background min-h-screen relative shadow-2xl overflow-hidden flex flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  );
};
