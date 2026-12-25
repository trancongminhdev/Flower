import type viMessages from "./messages/vi.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: "vi" | "en";
    Messages: typeof viMessages;
  }
}
