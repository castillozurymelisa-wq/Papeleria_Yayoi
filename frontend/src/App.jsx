import Header from "./components/Header";
import Imagen from "./components/Imagen";
import Navbar from "./components/Navbar";
import Inicio from "./components/Inicio";
import SobreNosotros from "./components/SobreNosotros";
import MisionVision from "./components/MisionVision";
import Productos from "./components/Productos";
import ImagenesProductos from "./components/ImagenesProductos";
import Clientes from "./components/Clientes";
import Galeria from "./components/Galeria";
import Testimonios from "./components/Testimonios";
import Formulario from "./components/Formulario";
import RedesSociales from "./components/RedesSociales";
import AvisoDePrivacidad from "./components/AvisoDePrivacidad";
import footer from "./components/Footer";
import Footer from "./components/Footer";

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
      <Clientes />
      <Galeria />
      <Testimonios />
      <Formulario />
      <RedesSociales />
      <AvisoDePrivacidad />
      <Footer />
    </div>
  );
}

export default App;
