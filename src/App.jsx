import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievement from "./components/Achievement";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div
      style={{
        backgroundColor:"#050816",
        color:"white",
        minHeight:"100vh"
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievement />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}

export default App