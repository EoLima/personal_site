import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucas Lima dos Anjos | Back-End Developer",
  description:
    "Professional website for Lucas Lima dos Anjos, back-end developer focused on TypeScript, NestJS, C#, .NET, Oracle, and enterprise systems.",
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
