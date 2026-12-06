import type { Metadata } from "next";

import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { ThemeProvider } from "./provider";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  title: "JustAGuy, designer and frontend developer in Tanzania",
  description: "Always designs and builds websites and apps. Based in Tanzania.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("color-mode")!=="off")document.documentElement.classList.add("color")}catch(e){document.documentElement.classList.add("color")}`,
          }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
