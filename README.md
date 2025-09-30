# 📌 Projeto Tela de Login – Next.js + TailwindCSS

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Licença MIT, você pode copiar, alterar e usar esse código em seu projeto, inclusive comercialmente, contanto que mantenha os créditos do autor original.

Este projeto é um desafio utilizando **Next.js (App Router)** e **TailwindCSS**, implementando uma tela de **login** que consome um endpoint de autenticação e redireciona para a rota **home** em caso de sucesso.

---

## 🚀 Tecnologias utilizadas

- [Next.js 14+](https://nextjs.org/) – Framework React
- [TailwindCSS](https://tailwindcss.com/) – Estilização
- [TypeScript](https://www.typescriptlang.org/) – Tipagem estática

---

## 📂 Estrutura de pastas

```
/app
  /login
    page.tsx   → Tela de Login
  /home
    page.tsx   → Tela Home
  layout.tsx   → Layout global
  globals.css  → Estilos globais (Tailwind)
```

---

## 🔑 Autenticação

- **Endpoint usado:**
  ```
  POST https://playtopiax.com:6100/api/Auth/login
  ```
- **Credenciais de exemplo:**
  ```
  Username: robert@robert.com
  Password: ********
  ```

Se o login for válido → redireciona para `/home`.  
Caso contrário → mostra mensagem de erro.

---

## 🖼️ Layout

- Tela de **Login** dividida em 2 colunas:

  - Lado esquerdo → fundo com gradiente
  - Lado direito → formulário de login

- Tela **Home** com mensagem de boas-vindas.

---
