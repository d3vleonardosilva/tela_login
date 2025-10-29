import React from "react";

interface TermsNoticeProps {
  className?: string;
}

export const TermsNotice: React.FC<TermsNoticeProps> = ({ className = "" }) => (
  <p className={`text-xs text-gray-500 mt-6 text-center md:whitespace-nowrap ${className}`}>
    Al iniciar sesión aceptas nossos <a href="#" className="text-purple-600 hover:underline">términos de servicio</a> e <a href="#" className="text-purple-600 hover:underline">política de privacidad</a>
  </p>
);
