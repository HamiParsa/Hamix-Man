
import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HAMIX | استایل مردانه",
    template: "%s | HAMIX",
  },
  description:
    "HAMIX؛ تجربه‌ای متفاوت از استایل مردانه، انتخاب‌های خاص و پوشش مدرن.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
