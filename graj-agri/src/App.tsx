import "./App.css";
import { Navbar, Hero, About, Products, Services, Testimonials, ContactForm, ContactLocation } from "./sections";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Services />
        <Testimonials />
        <ContactForm />
        <ContactLocation />
      </main>
    </>
  );
}

export default App;
