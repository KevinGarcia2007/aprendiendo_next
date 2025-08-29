import Image from "next/image";

export default function Project1() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ color: "#2c3e50" }}>Proyecto 1: Sitio Web Personal</h1>
      <Image
        src="/images/proyecto1.jpg"
        alt="Proyecto 1"
        width={500}
        height={300}
        style={{ borderRadius: "10px", marginBottom: "10px" }}
      />
      <p>
        Este proyecto es un sitio web personal donde muestro mi portafolio, 
        habilidades y contacto. Fue creado usando Next.js y Tailwind CSS.
      </p>
    </div>
  );
}

