import React from 'react';
import { Calendar, Briefcase, GraduationCap } from 'lucide-react';

export default function Experience() {
  const journey = [
    {
      id: 1,
      role: 'Bachelor of Computer Applications (BCA)',
      company: 'VBSP University, Uttar Pradesh | 6th Sem (Final Year)',
      period: 'Expected 2026',
      type: 'education',
      desc: 'Rigorous coursework in computational systems, structured database management (MySQL), advanced programming nodes, and technical analysis.',
      icon: <GraduationCap size={18} />,
      color: 'var(--accent-cyan)'
    },
    {
      id: 2,
      role: 'Intermediate (12th Grade)',
      company: 'UP Board, Uttar Pradesh | Score: 70%',
      period: 'Completed 2023',
      type: 'education',
      desc: 'Focused academic training with science majors, building strong mathematical capability and logical aptitude.',
      icon: <GraduationCap size={18} />,
      color: 'var(--accent-purple)'
    },
    {
      id: 3,
      role: 'High School (10th Grade)',
      company: 'UP Board, Uttar Pradesh | Score: 80%',
      period: 'Completed 2021',
      type: 'education',
      desc: 'Solid foundation in general sciences and core calculations with high discipline and academic excellence.',
      icon: <GraduationCap size={18} />,
      color: 'var(--accent-pink)'
    }
  ];


  return (
    <section 
      id="experience"
      style={{
        padding: '100px 24px',
        maxWidth: '1000px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '65px' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '10px' }}>
          My <span className="gradient-text">Journey</span>
        </h2>
        <div 
          style={{ 
            width: '60px', 
            height: '4px', 
            background: 'linear-gradient(90deg, var(--accent-pink), var(--accent-cyan))', 
            margin: '0 auto',
            borderRadius: '2px',
            boxShadow: '0 0 8px var(--accent-cyan)',
          }}
        />
      </div>

      {/* Timeline Wrapper */}
      <div 
        style={{
          position: 'relative',
          padding: '20px 0',
        }}
      >
        {/* Central Vertical Line */}
        <div 
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(180deg, var(--accent-cyan) 0%, var(--accent-purple) 50%, var(--accent-pink) 100%)',
            transform: 'translateX(-50%)',
            opacity: 0.3,
          }}
          className="timeline-center-line"
        />

        {/* Journey Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {journey.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div 
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  width: '100%',
                }}
                className={`timeline-item-container ${isLeft ? 'left-align' : 'right-align'}`}
              >
                {/* Timeline Card */}
                <div 
                  className="glass-panel timeline-card"
                  style={{
                    width: '44%',
                    padding: '30px',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    position: 'relative',
                    marginLeft: isLeft ? '0' : 'auto',
                    marginRight: isLeft ? 'auto' : '0',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {/* Period Calendar pill */}
                  <div 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px', 
                      color: item.color, 
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      marginBottom: '10px'
                    }}
                  >
                    <Calendar size={14} />
                    {item.period}
                  </div>

                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>
                    {item.role}
                  </h3>
                  
                  <h4 style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '15px', fontWeight: 500 }}>
                    {item.company}
                  </h4>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {item.desc}
                  </p>
                </div>

                {/* Timeline center node/dot */}
                <div 
                  className="timeline-node"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-secondary)',
                    border: `2px solid ${item.color}`,
                    boxShadow: `0 0 10px ${item.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.color,
                    zIndex: 2,
                    transition: 'all 0.3s ease',
                  }}
                >
                  {item.icon}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        /* Desktop alignments */
        @media (min-width: 769px) {
          .left-align .timeline-card {
            text-align: right;
            transform-origin: right center;
          }
          .right-align .timeline-card {
            text-align: left;
            transform-origin: left center;
          }
          .timeline-card:hover {
            transform: scale(1.02);
            border-color: rgba(255, 255, 255, 0.15) !important;
          }
        }

        /* Mobile Responsive details */
        @media (max-width: 768px) {
          .timeline-center-line {
            left: '20px' !important;
            transform: none !important;
          }
          .timeline-node {
            left: 20px !important;
            transform: translateX(-50%) !important;
            width: 32px !important;
            height: 32px !important;
          }
          .timeline-card {
            width: calc(100% - 50px) !important;
            margin-left: 50px !important;
            margin-right: 0 !important;
            text-align: left !important;
          }
          .timeline-item-container {
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}
