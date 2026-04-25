import { motion } from 'framer-motion';

const certs = [
  { name: 'AWS Cloud Foundations', issuer: 'Amazon Web Services' },
  { name: 'Azure Fundamentals', issuer: 'Microsoft' },
  { name: 'Google Cloud Digital Leader', issuer: 'Google Cloud' },
  { name: 'ITIL V4 Foundation', issuer: 'Axelos / PeopleCert' },
];

export default function Certifications() {
  return (
    <section className="section container dark-bg">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="sec-header"
      >
        <span className="sec-num" style={{ color: 'var(--accent)' }}>03</span>
        <h2 className="sec-title">Certifications</h2>
        <div className="sec-line"></div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1px', background: 'var(--border-dark)', border: '1px solid var(--border-dark)' }}>
        {certs.map((cert, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ backgroundColor: '#252527', x: 5 }}
            style={{ 
              background: 'var(--bg-dark)', 
              padding: '1.6rem 2rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1.2rem',
              transition: 'background 0.3s'
            }}
          >
            <div style={{ width: '8px', height: '8px', background: 'var(--accent)', flexShrink: 0, borderRadius: '50%', boxShadow: '0 0 10px rgba(232, 93, 38, 0.5)' }}></div>
            <div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-light)', marginBottom: '4px' }}>{cert.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#888', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{cert.issuer}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
