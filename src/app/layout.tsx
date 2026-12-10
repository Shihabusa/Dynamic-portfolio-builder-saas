import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: {
    default: "Vitae — Turn your CV into a live portfolio",
    template: "%s · Vitae",
  },
  description:
    "Vitae turns your CV into a live portfolio website in minutes. Fill a structured dashboard, preview it in real time and go live with one click.",
  applicationName: "Vitae",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
