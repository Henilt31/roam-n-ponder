import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Cursor from "@/components/Cursor";
import Bg from "@/components/Bg";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
export const metadata: Metadata = { title: "Roam-n-Ponder", description: "A personal digital garden for code, campus life and late-night thoughts." };
const init = `try{var t=localStorage.getItem("rnp-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>
        <ThemeProvider>
          <Bg />
          <Header />{children}<Cursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
