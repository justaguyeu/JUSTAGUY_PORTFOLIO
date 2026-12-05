import type { Metadata } from "next";

import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "JustAGuy, designer and frontend developer in Tanzania",
  description: "Always designs and builds websites and apps. Based in Tanzania.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/jsm-logo.png" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
