import Image from "next/image";

export default function About() {
  return (
    <section>
      <h1>Acerca de mí</h1>
      <Image
        src="/images/perfil.jpg"
        alt="Foto de perfil"
        width={200}
        height={200}
      />
      <p>Hola, soy Kevin y estoy aprendiendo Next.js 🚀</p>
    </section>
  );
}
