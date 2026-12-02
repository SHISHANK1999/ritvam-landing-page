import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ritvam | Enterprise AI Governance & Infrastructure",
  description: "Govern, observe and operate AI with confidence through enterprise governance, observability, context and inference.",
  openGraph: {
    title: "Ritvam | Enterprise AI Governance & Infrastructure",
    description: "The control plane for enterprise AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
