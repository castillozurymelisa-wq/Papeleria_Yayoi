import Header from "./components/Header";
import Imagen from "./components/Imagen";
import Navbar from "./components/Navbar";
import Inicio from "./components/Inicio";
import SobreNosotros from "./components/SobreNosotros";
import MisionVision from "./components/MisionVision";
import Productos from "./components/Productos";
import ImagenesProductos from "./components/ImagenesProductos";

function App() {
 return (
    <div>
      <Header />
      <Imagen />
      <Navbar />
      <Inicio />
      <SobreNosotros />
      <MisionVision/>
      <section id="productos">
        <Productos />
        <ImagenesProductos />
      </section>
    </div>
  );
}

export default App;
