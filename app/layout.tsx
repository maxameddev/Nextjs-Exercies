import Link from "next/link";
import "./globals.css";
export const metadata = { title: "Next.js Practice" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>
          <header>
            <Link href="/">
              <b>Next.js</b> / Practice
            </Link>
            <nav>
              {[1, 2, 3, 4].map((n) => (
                <Link
                  key={n}
                  href={"/exercise-" + n}
                  aria-label={"Exercise " + n}
                >
                  0{n}
                </Link>
              ))}
            </nav>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
