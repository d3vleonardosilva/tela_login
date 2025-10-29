import React from "react";

interface TitleProps {
  text: string;
  className?: string;
}

export const Title = ({ text, className }: TitleProps) => {
  const lines = text.split("\n");
  return (
    <h1 className={`text-4xl font-bold mb-4 ${className || ""}`}>
      {lines.map((line, idx) => (
        <React.Fragment key={idx}>
          {line}
          {idx < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </h1>
  );
};
