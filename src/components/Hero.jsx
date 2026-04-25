import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '3.5rem 2.5rem 3rem', color: '#F0EDE8' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '6px', height: '100%', background: '#E85D26', zIndex: 10 }}></div>
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', zIndex: 10 }}
      >
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#E85D26', border: '1px solid #E85D26', padding: '4px 12px', display: 'inline-block' }}>Program Manager</span>
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.12em', color: '#888', textTransform: 'uppercase' }}>Bengaluru · 2026</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: '1.2rem', zIndex: 10 }}
      >
        Manjunath<br /><em style={{ color: '#E85D26', fontStyle: 'normal' }}>Rajendran</em>
      </motion.h1>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) auto', gap: '2rem', alignItems: 'end', marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', zIndex: 10 }}
      >
        <p style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: 1.7, maxWidth: '400px' }}>
          10+ years delivering enterprise IT programs — from technical support to strategic program leadership across Dell, IBM, and Kyndryl. Cloud-certified. ITIL-certified. Results-driven.
        </p>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {[
            { n: '10+', l: 'Years' },
            { n: '3', l: 'Cloud Certs' },
            { n: '4', l: 'Companies' }
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              style={{ textAlign: 'right' }}
              whileHover={{ scale: 1.1, color: '#fff' }}
            >
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.2rem', fontWeight: 800, color: '#E85D26', lineHeight: 1 }}>{stat.n}</div>
              <div style={{ fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginTop: '3px' }}>{stat.l}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Adjust responsive grid for hero-bottom using standard css or inline queries. We will just let flexWrap handle it above for simplicity. */}
    </div>
  );
}
