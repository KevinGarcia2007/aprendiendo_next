import Link from "next/link";
import "./styles/projects.css";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside className="sidebar">
        <h2>Proyectos</h2>
        <ul>
          <li>
            <Link href="/projects/1">Proyecto 1</Link>
          </li>
          <li>
            <Link href="/projects/2">Proyecto 2</Link>
          </li>
          <li>
            <Link href="/projects/3">Proyecto 3</Link>
          </li>
        </ul>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
