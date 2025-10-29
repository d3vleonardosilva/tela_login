import React from "react";

interface FormTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const FormTitle: React.FC<FormTitleProps> = ({ children, className = "" }) => (
  <h2 className={`text-2xl font-semibold mb-6 ${className}`}>{children}</h2>
);
