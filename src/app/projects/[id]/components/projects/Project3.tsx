import Image from "next/image";

export default function Project3() {
  const gallery = ["/images/p3-1.jpg", "/images/p3-2.jpg", "/images/p3-3.jpg"];

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      <h1 style={{ color: "#e67e22" }}>Proyecto 3: Galería Fotográfica</h1>
      <div style={{ display: "flex", gap: "10px" }}>
        {gallery.map((src, i) => (
          <Image key={i} src={src} alt={`Imagen ${i+1}`} width={200} height={150} style={{ borderRadius: "5px" }} />
        ))}
      </div>
      <p>
        Proyecto que muestra una pequeña galería de fotos, utilizando Next.js Image Optimization.
      </p>
    </div>
  );
}
