import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./client-layout";

export const metadata: Metadata = {
  title: process.env.STORE_NAME || "[STORE_NAME]",
  description: "Premium products, curated for those who appreciate exceptional quality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const accentColor = process.env.STORE_ACCENT_COLOR || "#00ff88";

  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `:root { --accent-color: ${accentColor}; --accent-hover: ${accentColor}cc; }`,
          }}
        />
      </head>
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
