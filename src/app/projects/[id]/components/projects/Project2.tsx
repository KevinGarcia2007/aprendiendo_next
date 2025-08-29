export default function Project2() {
  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      <h1 style={{ color: "#16a085" }}>Proyecto 2: Animación Interactiva</h1>
      <video
        width="600"
        height="340"
        controls
        style={{ borderRadius: "10px", marginBottom: "10px" }}
      >
        <source src="/videos/demo.mp4" type="video/mp4" />
        Tu navegador no soporta video.
      </video>
      <p>
        Este proyecto consiste en una animación interactiva creada con React y Framer Motion.
      </p>
    </div>
  );
}
