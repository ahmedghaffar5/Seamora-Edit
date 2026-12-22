import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SEAMORA EDIT — Wear Your Own Story",
  description: "Contemporary Eastern, Western and Fusion modest fashion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
