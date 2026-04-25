import { motion } from 'framer-motion';

const experiences = [
  { co: 'Kyndryl', yr: '2024–2025', role: 'Program Manager', desc: 'First point of contact for all client requests and escalations. Maintained 100% compliance posture, managed account-level SLAs and KPIs per contractual agreements. Led cloud computing and management initiatives across the delivery lifecycle.', pills: ['Cloud Mgmt', 'SLA/KPI', 'IPC', 'People Mgmt'] },
  { co: 'Kyndryl', yr: '2021–2024', role: 'Service Delivery Manager', desc: 'Managed delivery partner relationships, ensured process adherence across all support scope, and kept the account audit-ready at all times. Proactively communicated with stakeholders to meet all project deadlines.', pills: ['Delivery Mgmt', 'Audit Readiness', 'Stakeholders'] },
  { co: 'IBM', yr: '2020–2021', role: 'Service Delivery Manager', desc: 'Drove SLA and KPI performance for key IBM client accounts. Handled escalations and compliance, coordinating between delivery teams and client stakeholders for seamless outcomes.', pills: ['Account Mgmt', 'Compliance', 'Escalations'] },
  { co: 'IBM', yr: '2017–2020', role: 'Team Lead', desc: 'Transitioned from IC to leadership. Spearheaded knowledge transfer for new account onboarding, trained team members on SLA metrics, and streamlined processes to consistently hit delivery targets.', pills: ['Team Leadership', 'KT', 'Process Improvement'] },
  { co: 'IBM', yr: '2014–2017', role: 'Sr. Technical Support Associate', desc: 'Acted as SME during account transitions, travelling to client sites to gather knowledge and delivering reverse KT to enable the desk team. Provided application-level support for enterprise clients.', pills: ['App Support', 'SME', 'Client Onsite'] },
  { co: 'Dell', yr: '2010–2014', role: 'Technical Support Engineer', desc: 'Launched career providing hardware and software troubleshooting for Dell laptops and desktops. Built a strong foundation in end-user support, diagnostics, and customer communication.', pills: ['Hardware', 'Software', 'End User Support'] },
];

export default function Experience() {
  return (
    <section className="section container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="sec-header"
      >
        <span className="sec-num">01</span>
        <h2 className="sec-title">Experience</h2>
        <div className="sec-line"></div>
      </motion.div>

      <div style={{ display: 'grid', gap: '1px', background: 'var(--grid-gap)', border: '1px solid var(--grid-gap)' }}>
        {experiences.map((xp, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ backgroundColor: 'var(--bg-gray)' }}
            style={{ 
              background: 'var(--bg-light)', 
              padding: '1.6rem 2rem', 
              display: 'grid', 
              gridTemplateColumns: 'minmax(90px, auto) 1fr', 
              gap: '1.5rem', 
              alignItems: 'start',
              transition: 'background 0.3s ease'
            }}
          >
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, marginBottom: '3px' }}>{xp.co}</div>
              <div style={{ fontSize: '0.75rem', color: '#888' }}>{xp.yr}</div>
            </div>
            
            <div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '0.5rem' }}>{xp.role}</h3>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.75, color: '#555', marginBottom: '1rem' }}>{xp.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {xp.pills.map((pill, i) => (
                  <span key={i} className="pill">{pill}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
