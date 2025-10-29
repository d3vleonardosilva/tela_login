import React from "react";

interface IconInputProps {
  type: string;
  placeholder: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon: React.ReactNode;
  className?: string;
  required?: boolean;
}

export const IconInput: React.FC<IconInputProps> = ({ type, placeholder, value, onChange, icon, className = "", required = false }) => (
  <div className="relative mb-4">
    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500">
      {icon}
    </span>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`pl-10 w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 ${className}`}
      required={required}
    />
  </div>
);
