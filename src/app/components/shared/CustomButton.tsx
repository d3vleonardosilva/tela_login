import React from "react"

// Aqui é criado uma interface TypeScript chamada CustomButtonProps.
// Ela define quais propriedades (props) o componente CustomButton
// pode receber e quais tipos de dados cada uma deve ter.
interface CustomButtonProps {
  type?: "button" | "submit" | "reset";
  text: string;
  className?: string;
  onClick?: () => void;
}

// Cria o componente funcional CustomInput e o exporta
// (para poder ser usado em outros arquivos).
// Dentro dos {} estão as props desestruturadas
// (em vez de props.type, usamos type direto).
export const CustomButton = ({type = "button", text, className, onClick}: CustomButtonProps) => {
  return (
    <button type={type} className={className} onClick={onClick}>
      {text}
    </button>
  )
}
