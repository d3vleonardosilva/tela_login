import React from 'react'
interface ContentFormProps {
  onSubmit: (e: React.FormEvent) => void;
  className?: string;
  errorMessage?: string;
  children: React.ReactNode;  
}

export const ContentForm = (
  { onSubmit, className, errorMessage, children }: ContentFormProps
) => {
  return (
    <form onSubmit={onSubmit} className={className}>
      {children}
      {errorMessage && <p className="text-red-500 mt-4 text-center">{errorMessage}</p>} {/* Exibe a mensagem de erro se existir */}
    </form>
  )
}

