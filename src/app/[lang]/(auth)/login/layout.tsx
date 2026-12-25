import { lang } from "next/root-params";

export default async function AuthLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await lang()}>
      <body>{children}</body>
    </html>
  );
}
