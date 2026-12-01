import type { Metadata } from "next";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.role}`,
  description: PORTFOLIO_DATA.profile.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
