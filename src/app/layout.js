
import "./globals.css";

export const metadata = {
  title: "Luxury Wedding Invitation",
  description: "A Beautiful Digital Wedding Invitation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
