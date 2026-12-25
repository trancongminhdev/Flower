"use client";

import { useState } from "react";
import { LoginLayout } from "./LoginLayout";
import { RegisterLayout } from "./RegisterLayout";
import { ForgotLayout } from "./ForgotLayout";
import { AuthMode } from "@/shared/type/auth.type";

export function LoginForm() {
  const [mode, setMode] = useState<AuthMode>("login");

  return (
    <div className="w-full max-w-102.5 mx-auto">
      {mode === "login" ? (
        <LoginLayout onSwitchMode={setMode} />
      ) : mode === "register" ? (
        <RegisterLayout onSwitchMode={setMode} />
      ) : (
        <ForgotLayout onSwitchMode={setMode} />
      )}
    </div>
  );
}
