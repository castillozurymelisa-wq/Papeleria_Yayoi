function RedesSociales() {
  return (
    <section className="redes" id="redes">
      <h1>Redes sociales y Contacto</h1>

      <div className="card">
        <p>
          En Papelería Yayoi nos interesa estar cerca de nuestros clientes.
          Por eso, ponemos a tu disposición nuestros medios de contacto
          para que puedas realizar preguntas sobre nuestros productos,
          consultar precios, conocer nuestras promociones y recibir
          información sobre nuestros servicios.
        </p>
        <p>
          También puedes encontrar fácilmente nuestra ubicación para
          visitarnos y conocer nuestra variedad de artículos escolares
          y de oficina.
        </p>
      </div>

      <h3>Contáctanos por WhatsApp</h3>
      <div className="card">
        <p>
          Escríbenos por WhatsApp para resolver tus dudas, consultar
          la disponibilidad de productos y recibir atención personalizada.
          ¡Será un gusto atenderte!
        </p>
      </div>

      <a
        href="https://wa.me/5610553636"
        target="_blank"
        rel="noreferrer"
      >
        <button>WhatsApp - Papelería Yayoi</button>
      </a>

      <h3>Encuéntranos en Google Maps</h3>
      <div className="card">
        <p>
          Visita nuestra ubicación en Google Maps para conocer cómo llegar
          a Papelería Yayoi. Te esperamos con una gran variedad de productos
          y una atención amable para ayudarte a encontrar lo que necesitas.
        </p>
        <p>
          <b>Valladolid 19, Tequexquinahuac, 56343 Chimalhuacán, Méx.</b>
        </p>
      </div>

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.6885515704985!2d-98.9599197!3d19.382633799999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1e25a84529acf%3A0xcae0f8d196bc4302!2sValladolid%2019%2C%20Tequexquinahuac%2C%2056343%20Chimalhuac%C3%A1n%2C%20M%C3%A9x.!5e0!3m2!1ses-419!2smx!4v1796862205363!5m2!1ses-419!2smx"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        title="Mapa Papelería Yayoi"
      ></iframe>

    </section>
  );
}

export default RedesSociales;