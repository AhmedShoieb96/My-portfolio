import "../globals.css";
import { display, sans } from "../fonts";
import { meta } from "../seo";

export { viewport } from "../seo";
export const metadata = meta("ar");

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
