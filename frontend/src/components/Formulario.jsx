function Formulario() {
  return (
    <section className="formulario" id="formulario">
      <h1>Formulario</h1>

      <form>
        <label>
          Nombre:
          <input type="text" placeholder="Opcional" />
        </label>

        <label>
          Edad:
          <input type="number" placeholder="Opcional" />
        </label>

        <p>Calidad del servicio:</p>
        <label>
          <input type="radio" name="calidad" /> Excelente
        </label>
        <label>
          <input type="radio" name="calidad" /> Bueno
        </label>
        <label>
          <input type="radio" name="calidad" /> Regular
        </label>
        <label>
          <input type="radio" name="calidad" /> Malo
        </label>

        <p>Productos de interés:</p>
        <label>
          <input type="checkbox" /> Cuadernos
        </label>
        <label>
          <input type="checkbox" /> Lápices
        </label>
        <label>
          <input type="checkbox" /> Colores
        </label>

        <label>
          Comentarios:
          <textarea rows="4"></textarea>
        </label>

        <div>
          <button type="submit">Enviar</button>
          <button type="reset">Limpiar</button>
        </div>
      </form>
    </section>
  );
}

export default Formulario;