import React from 'react';
import CustomCursor from './components/CustomCursor';
import BackgroundBlobs from './components/BackgroundBlobs';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <CustomCursor />
      <BackgroundBlobs />
      <Header />
      <main style={{ maxWidth: '100%', overflowX: 'hidden' }}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer 
        style={{
          textAlign: 'center',
          padding: '40px 24px',
          color: 'var(--text-secondary)',
          fontSize: '0.85rem',
          letterSpacing: '0.05em',
          borderTop: '1px solid rgba(255, 255, 255, 0.03)',
          background: 'rgba(5, 5, 11, 0.5)',
          position: 'relative',
          zIndex: 1
        }}
      >
        <p>© {new Date().getFullYear()} Man Mishra. Designed & Engineered with Visual Excellence.</p>
      </footer>
    </>
  );
}

export default App;
