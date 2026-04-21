import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JeskoJets Scroll Animation | Codegrid",
  description: "An aperture into stillness - scroll animation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
