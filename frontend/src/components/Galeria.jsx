function Galeria() {
  const imagenes = [
    "imagen8.jpeg",
    "imagen9.jpeg",
    "imagen10.jpeg",
    "imagen11.jpeg",
    "imagen12.jpeg",
    "imagen13.jpeg",
    "imagen14.jpeg",
    "imagen15.jpeg",
    "imagen16.jpeg",
    "imagen17.jpeg",
    "imagen18.jpeg",
    "imagen19.jpeg",
    "imagen20.jpeg",
    "imagen21.jpeg",
    "imagen22.jpeg",
    "imagen23.jpeg",
    "imagen24.jpeg",
    "imagen25 (2).jpeg",
    "imagen25.jpeg",
    "imagen26.jpeg",
    "imagen27.jpeg",
  ];

  return (
    <div className="galeria" id="galeria">
      <h1>Galería</h1>
      <div className="imagenes">
        {imagenes.map((imagen) => (
          <img
            key={imagen}
            src={`/assets/Imagenes/${encodeURIComponent(imagen)}`}
            alt={imagen}
          />
        ))}
      </div>
      <video className="galeria-video" controls>
        <source src="/assets/video/video1.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
export default Galeria;