export default function Footer() {
  return (
    <footer style={{ background: 'var(--accent)', padding: '2.5rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', position: 'relative', zIndex: 10 }}>
      <div>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.2rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.01em', marginBottom: '4px' }}>
          Manjunath Rajendran
        </div>
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', letterSpacing: '0.1em' }}>
          Greater Bengaluru Area · IT Program Manager
        </div>
      </div>
      
      <a 
        href="https://www.linkedin.com/in/manjunathrajendran" 
        target="_blank" 
        rel="noreferrer"
        style={{ 
          fontSize: '0.75rem', 
          letterSpacing: '0.15em', 
          textTransform: 'uppercase', 
          color: '#fff', 
          textDecoration: 'none', 
          border: '1px solid rgba(255,255,255,0.5)', 
          padding: '10px 20px', 
          transition: 'all 0.3s ease',
          borderRadius: '4px'
        }}
        onMouseOver={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = 'var(--accent)'; }}
        onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#fff'; }}
      >
        LinkedIn Profile
      </a>
    </footer>
  );
}
