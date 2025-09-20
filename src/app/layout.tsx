import "./globals.css";

export const metadata = {
  title: "My Portfolio",
  description: "A clean portfolio site in Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/projects">Projects</a>
            <a href="/services">Services</a>
            <a href="/gallery">Gallery</a>
            <a href="/blog">Blog</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">© 2025 My Portfolio</footer>
      </body>
    </html>
  );
}
