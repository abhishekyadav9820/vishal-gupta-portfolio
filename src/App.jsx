import StatusBar from './components/StatusBar';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Systems from './components/Systems';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <StatusBar />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Systems />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
