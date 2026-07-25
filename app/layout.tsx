import { AppProvider } from "@/context/AppContext";
import "./globals.css";

export const metadata = {
  title: "CR Admin Center",
  description: "Plataforma de processos seletivos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-900 text-slate-100">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}