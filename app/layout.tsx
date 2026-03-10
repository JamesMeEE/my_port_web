import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio | Web Developer & Spreadsheet Expert",
  description:
    "Professional portfolio showcasing web development, Google Sheets automation, and Excel solutions.",
  openGraph: {
    title: "Portfolio | Web Developer & Spreadsheet Expert",
    description:
      "Professional portfolio showcasing web development, Google Sheets automation, and Excel solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
