import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareerPath - Student Career Development Platform",
  description: "Revolutionize your career journey with job opportunities, personalized learning, and AI-powered guidance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
