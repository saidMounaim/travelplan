import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Travel Planner",
  description:
    "Say where, how long, your budget and who is coming. Get a day-by-day itinerary with hotels.",
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      dynamic
      appearance={{
        variables: {
          colorPrimary: "#1730cf",
          fontFamily: "inherit",
          borderRadius: "0.75rem",
        },
      }}
    >
      <html lang="en">
        <body className={`${archivo.variable} font-sans antialiased`}>
          {children}
          <Toaster richColors />
        </body>
      </html>
    </ClerkProvider>
  );
}
