import Header from "../src/components/Header/Header";
import Hero from "../src/components/Hero/Hero";
import About from "../src/components/About/About";
import GraphicsGallery from "../src/components/GraphicsGallery/GraphicsGallery";
import AdsCarousel from "../src/components/AdsCarousel/AdsCarousel";
import Services from "../src/components/Services/Services";
import Contact from "../src/components/Contact/Contact";
import Footer from "../src/components/Footer/Footer";
import CheckoutBar from "../src/components/CheckoutBar/CheckoutBar";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const toggle = (name) => {
    setCart((c) =>
      c.includes(name) ? c.filter((n) => n !== name) : [...c, name],
    );
  };
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <GraphicsGallery />
        <Services cart={cart} toggle={toggle} />
        <Contact />
        <AdsCarousel />
      </main>
      <Footer />
      <CheckoutBar cart={cart} onClear={() => setCart([])} />
    </>
  );
}

export default App;
