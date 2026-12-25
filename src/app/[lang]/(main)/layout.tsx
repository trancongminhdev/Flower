export default function MainLayout({ children }: LayoutProps<"/[lang]">) {
  return <div className="flex flex-col flex-1">{children}</div>;
}
