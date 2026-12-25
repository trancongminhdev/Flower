export type AuthMode = "login" | "register" | "forgot";

export type BannerType = "login" | "register" | "forgot" | "social";

export type LoginFormValues = {
  identifier: string;
  password: string;
  rememberMe?: boolean;
};

export type RegisterFormValues = {
  fullName?: string;
  identifier: string;
  password: string;
};

export type ForgotFormValues = {
  identifier: string;
};

export type OnSwitchMode = (mode: AuthMode) => void;
