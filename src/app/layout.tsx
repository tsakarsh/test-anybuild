import type { Metadata } from "next";
import { ThemeProvider } from "./context/ThemeContext";

export const metadata: Metadata = {
  title: "Hello World",
  description: "A simple Hello World app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
