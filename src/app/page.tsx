import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Página principal</h1>
      <Link href="/about">Ir a About</Link>
    </main>
  );
}
