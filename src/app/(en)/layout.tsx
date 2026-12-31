import "../globals.css";
import { pixel, sans } from "../fonts";
import { meta } from "../seo";

export { viewport } from "../seo";
export const metadata = meta("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${sans.variable} ${pixel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
