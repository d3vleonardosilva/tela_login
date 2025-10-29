import React from "react";

interface LoginContainerProps {
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
}

export const LoginContainer: React.FC<LoginContainerProps> = ({ left, right, className = "" }) => (
  // Stack vertically on small screens, side-by-side on md+
  <div className={`flex flex-col md:flex-row h-screen ${className}`}>
    <div className="w-full md:w-1/2 h-56 md:h-auto flex items-center justify-center text-white">
      {left}
    </div>
    <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-8">
      {right}
    </div>
  </div>
);
