import React from "react";
import Stream from "stream";

// Aqui criamos uma interface TypeScript chamada CustomInputProps.
// Ela define quais propriedades (props) o componente CustomInput
// pode receber e quais tipos de dados cada uma deve ter.
interface CustomInputProps {
  type: string;
  placeholder: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  required?: boolean;
}

// Cria o componente funcional CustomInput e o exporta
// (para poder ser usado em outros arquivos).
// Dentro dos {} estão as props desestruturadas
// (em vez de props.type, usamos type direto).
export const CustomInput = ({
  type,
  placeholder,
  value,
  onChange,
  className,
  required = false,
}: CustomInputProps) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 ${className}`}
      required={required}
    />
  );
};
