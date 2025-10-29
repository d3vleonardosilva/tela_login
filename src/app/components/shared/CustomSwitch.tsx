import React from "react";

interface CustomSwitchProps {
  checked: boolean;
  onChange?: (next?: boolean) => void;
  label: string;
  id?: string;
  className?: string;
  persistKey?: string; // optional localStorage key to persist last position
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({ checked, onChange, label, id = "custom-switch", className = "", persistKey }) => {
  const knobTranslate = checked ? "20px" : "0px"; // 1.25rem ~= 20px

  const handleToggle = () => {
    const next = !checked;
    if (onChange) onChange(next);
    if (persistKey && typeof window !== "undefined") {
      try {
        localStorage.setItem(persistKey, next ? "true" : "false");
      } catch (e) {
        // ignore
      }
    }
  };

  return (
    <div className={`flex items-center ${className}`}>
      <label htmlFor={id} className="inline-flex items-center cursor-pointer select-none">
        {/* visually-hidden checkbox for accessibility, use peer to style the slider */}
        <input
          id={id}
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={handleToggle}
          aria-checked={checked}
        />

        {/* slider track */}
        <div className={`w-10 h-5 rounded-full peer-focus:ring-2 peer-focus:ring-purple-300 transition-colors relative overflow-hidden ${checked ? 'bg-purple-600' : 'bg-gray-200'}`}>
          {/* knob - inline style ensures movement in both directions */}
          <span
            className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow"
            style={{ transform: `translateX(${knobTranslate})`, transition: 'transform 180ms ease-in-out' }}
          />
        </div>

        <span className="ml-3 text-sm text-gray-700">{label}</span>
      </label>
    </div>
  );
};
