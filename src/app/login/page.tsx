"use client";

import React from "react";
import { CustomInput } from "../components/shared/CustomInput";
import { Title } from "../components/shared/Title";
import { CustomButton } from "../components/shared/CustomButton";
import { ContentForm } from "../components/featured/form/ContentForm";
import { useFormLogin } from "../components/featured/form/hooks/useFormLogin";
import { CustomSwitch } from "../components/shared/CustomSwitch";
import { ForgotPasswordLink } from "../components/shared/ForgotPasswordLink";
import { FormTitle } from "../components/shared/FormTitle";
import { IconInput } from "../components/shared/IconInput";

import { TermsNotice } from "../components/shared/TermsNotice";
import { LoginContainer } from "../components/shared/LoginContainer";
import { FormActions } from "../components/shared/FormActions";

const LoginPage = () => {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    setErrorState,
    handleLogin,
    rememberMe,
    setRememberMe
  } = useFormLogin();

  // Conteúdo do lado esquerdo
  const leftContent = (
    <div className="relative w-full h-full" style={{
      backgroundImage: "url('/fundo_login.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      width: "100%",
      height: "100%"
    }}>
      <div className="absolute left-4 bottom-4 md:left-6 md:bottom-6">
        <Title text={"¡Hola\nde novo!"} className="text-white text-3xl md:text-4xl font-bold leading-tight" />
      </div>
    </div>
  );

  // Conteúdo do lado direito
  const rightContent = (
    <ContentForm onSubmit={handleLogin} className="w-full max-w-md md:max-w-3xl xl:max-w-4xl bg-transparent rounded-2xl p-6 md:p-8" errorMessage={error}>
      <FormTitle>
        <>Identifícate en<br /><span className="text-purple-600 font-bold">Playtopia</span></>
      </FormTitle>
      <IconInput
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={<svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 12A4 4 0 1 1 8 12a4 4 0 0 1 8 0Z"/><path d="M12 16c-4.418 0-8 1.79-8 4v2h16v-2c0-2.21-3.582-4-8-4Z"/></svg>}
        required
        className="w-full"
      />
      <IconInput
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        icon={<svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 17a5 5 0 0 0 5-5V7a5 5 0 0 0-10 0v5a5 5 0 0 0 5 5Z"/><path d="M17 17v2a5 5 0 0 1-10 0v-2"/></svg>}
        required
        className="w-full"
      />
      <CustomSwitch
        checked={rememberMe}
        onChange={(next) => typeof next === 'boolean' && setRememberMe(next)}
        label="Recordarme"
        id="remember"
        className="mb-4"
        persistKey="rememberMe"
      />
      <FormActions />
      <TermsNotice />
    </ContentForm>
  );

  return <LoginContainer left={leftContent} right={rightContent} />;
};

export default LoginPage;
