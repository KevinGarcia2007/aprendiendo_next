import "bootstrap/dist/css/bootstrap.min.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="d-flex flex-column min-vh-100">
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
          <Link href="/" className="navbar-brand">
            KevinApp
          </Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link href="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/about" className="nav-link">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/projects" className="nav-link">
                  Projects
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/contact" className="nav-link">
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/login" className="nav-link">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/register" className="nav-link">
                  Register
                </Link>
              </li>
               <li className="nav-item">
                <Link href="/post" className="nav-link">
                  Post
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Contenido principal */}
        <main className="container my-4 flex-grow-1">{children}</main>

        {/* Footer pegado abajo */}
        <footer className="bg-light text-center py-3 border-top mt-auto">
          <p className="mb-0">© 2025 Kevin</p>
        </footer>
      </body>
    </html>
  );
}
