import { motion } from 'framer-motion';
import { Target, Cloud, Users, Activity, Settings, Briefcase } from 'lucide-react';
import { useState } from 'react';

const skills = [
  { icon: Target, title: 'Program Management', desc: 'End-to-end program oversight, deadline management, and stakeholder alignment at enterprise scale.', level: 95 },
  { icon: Cloud, title: 'Cloud Computing', desc: 'Certified across AWS, Azure, and GCP. Hands-on cloud management and digital transformation delivery.', level: 88 },
  { icon: Users, title: 'Client Relations', desc: 'Trusted escalation point for enterprise clients. Long-term partnership management and expectation setting.', level: 97 },
  { icon: Activity, title: 'SLA & KPI Management', desc: '100% compliance posture. Consistent achievement of contractual service level targets across accounts.', level: 99 },
  { icon: Settings, title: 'ITIL V4 & Process', desc: 'ITIL V4 Foundation certified. Service management frameworks, process adherence, and audit readiness.', level: 93 },
  { icon: Briefcase, title: 'Team Leadership', desc: 'Developing individuals through coaching, barrier removal, and knowledge transfer for peak team performance.', level: 91 },
];

export default function Skills() {
  return (
    <section className="section container" style={{ background: 'var(--bg-gray)' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="sec-header"
      >
        <span className="sec-num">02</span>
        <h2 className="sec-title">Core Skills</h2>
        <div className="sec-line" style={{ background: 'var(--grid-gap)' }}></div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1px', background: 'var(--grid-gap)', border: '1px solid var(--grid-gap)' }}>
        {skills.map((sk, index) => (
           <SkillCard key={index} skill={sk} index={index} />
        ))}
      </div>
    </section>
  );
}

function SkillCard({ skill, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = skill.icon;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ 
        background: isHovered ? 'var(--bg-dark)' : 'var(--bg-light)', 
        padding: '2rem 1.8rem', 
        transition: 'background 0.3s ease, transform 0.2s ease',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div style={{ 
        width: '36px', height: '36px', 
        background: 'var(--accent)', 
        marginBottom: '1.2rem', 
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: '8px'
      }}>
        <Icon size={18} color="#fff" />
      </div>
      <h3 style={{ 
        fontFamily: 'Syne, sans-serif', 
        fontSize: '1rem', 
        fontWeight: 700, 
        color: isHovered ? 'var(--text-light)' : 'var(--text-dark)', 
        marginBottom: '0.5rem', 
        transition: 'color 0.3s' 
      }}>
        {skill.title}
      </h3>
      <p style={{ 
        fontSize: '0.8rem', 
        color: isHovered ? '#aaa' : '#666', 
        lineHeight: 1.6, 
        transition: 'color 0.3s',
        flex: 1
      }}>
        {skill.desc}
      </p>
      
      <div style={{ height: '3px', background: isHovered ? '#333' : 'var(--border-color)', marginTop: '1.5rem', borderRadius: '2px', overflow: 'hidden' }}>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
          style={{ height: '100%', background: isHovered ? 'var(--accent)' : 'var(--bg-dark)' }}
        ></motion.div>
      </div>
    </motion.div>
  );
}
