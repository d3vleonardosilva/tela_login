import React from "react";

interface ForgotPasswordLinkProps {
  href?: string;
  className?: string;
}

export const ForgotPasswordLink: React.FC<ForgotPasswordLinkProps> = ({ href = "#", className = "" }) => (
  <a href={href} className={`text-sm text-gray-700 hover:underline ${className}`}>He olvidado mi contraseña</a>
);
