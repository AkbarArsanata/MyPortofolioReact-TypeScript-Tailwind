// src/App.tsx
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Certificates from './components/Certificates'; // Pastikan file ini sudah dibuat
import Experience from './components/Experience'; // Pastikan file ini sudah dibuat
import Contact from './components/Contact'; // Pastikan file ini sudah dibuat
import Footer from './components/Footer'; // Pastikan file ini sudah dibuat

function App() {
  return (
    <>
      <Header />
      <main>
        <About />
        <Projects />
        <Certificates />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;