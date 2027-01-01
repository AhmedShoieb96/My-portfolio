import "../globals.css";
import { display, sans } from "../fonts";
import { meta } from "../seo";

export { viewport } from "../seo";
export const metadata = meta("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
