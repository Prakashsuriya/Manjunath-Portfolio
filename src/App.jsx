import { Suspense } from 'react';
import Scene from './components/Scene';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div style={{ position: 'relative', width: '100%', overflowX: 'hidden' }}>
      {/* 3D Static/Fixed Background layer for the Hero section */}
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        
        <div style={{ background: 'var(--bg-light)' }}>
          <Experience />
        </div>
        
        <Skills />
        
        <Certifications />
        
      </main>

      <Footer />
    </div>
  );
}

export default App;
