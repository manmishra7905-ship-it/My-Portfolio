import React from 'react';
import { User, Cpu, Award, BookOpen, MapPin, Calendar, Languages } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'C, C++ & Java Programming', level: 88, color: 'var(--accent-cyan)' },
    { name: 'HTML, CSS & JavaScript', level: 82, color: 'var(--accent-cyan)' },
    { name: 'MySQL & Database Management', level: 85, color: 'var(--accent-purple)' },
    { name: 'Software Aptitude (MS Office, Tally)', level: 90, color: 'var(--accent-pink)' },
    { name: 'Operating Systems (Windows & Linux)', level: 80, color: 'var(--accent-purple)' },
    { name: 'Quantitative & Banking Aptitude', level: 92, color: 'var(--accent-pink)' },
  ];

  const personalInfo = [
    { label: "Father's Name", value: "Vijay Mishra" },
    { label: "Date of Birth", value: "04 March 2006" },
    { label: "Gender", value: "Male" },
    { label: "Category", value: "General" },
    { label: "Nationality", value: "Indian" },
    { label: "Languages", value: "Hindi, English" },
    { label: "Address", value: "Mariahu, Jaunpur, UP" },
  ];

  return (
    <section 
      id="about"
      style={{
        padding: '100px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '10px' }}>
          About <span className="gradient-text">Me</span>
        </h2>
        <div 
          style={{ 
            width: '60px', 
            height: '4px', 
            background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))', 
            margin: '0 auto',
            borderRadius: '2px',
            boxShadow: '0 0 8px var(--accent-cyan)',
          }}
        />
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          alignItems: 'start',
        }}
        className="about-grid"
      >
        {/* Left Side: Bio & Personal Info Glass Card */}
        <div 
          className="glass-panel"
          style={{
            padding: '40px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            height: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div 
              style={{
                width: '45px',
                height: '45px',
                borderRadius: '12px',
                backgroundColor: 'rgba(0, 240, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)',
              }}
            >
              <User size={22} />
            </div>
            <h3 style={{ fontSize: '1.4rem' }}>Professional Summary</h3>
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1.02rem' }}>
            I am a final-year **Bachelor of Computer Applications (BCA)** student at **VBSP University, Uttar Pradesh**. Driven by strong mathematical aptitude and a disciplined approach, I specialize in application logic, structured database management (MySQL), and modern web interfaces.
          </p>

          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1.02rem' }}>
            My foundation bridges core programming languages like Java and C++ with key technical skills required for advanced banking systems, data accuracy, and transaction accounting. I pride myself on being highly disciplined, punctual, and detail-oriented.
          </p>

          {/* Personal Details Table */}
          <div style={{ marginTop: '10px' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '15px', color: 'var(--accent-cyan)' }}>Personal Profile</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {personalInfo.map((info) => (
                <div 
                  key={info.label} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    fontSize: '0.95rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
                    paddingBottom: '8px'
                  }}
                >
                  <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{info.label}:</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600, textAlign: 'right' }}>{info.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Skills meters */}
        <div 
          className="glass-panel"
          style={{
            padding: '40px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            flexDirection: 'column',
            gap: '25px',
            height: '100%',
          }}
        >
          <h3 style={{ fontSize: '1.4rem', marginBottom: '5px' }}>Technical & Core Skills</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {skills.map((skill) => (
              <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{skill.name}</span>
                  <span style={{ fontWeight: 600, color: skill.color }}>{skill.level}%</span>
                </div>
                
                {/* Meter container */}
                <div 
                  style={{
                    height: '8px',
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <div 
                    className="skill-progress-bar"
                    style={{
                      height: '100%',
                      width: `${skill.level}%`,
                      background: `linear-gradient(90deg, ${skill.color}, var(--accent-purple))`,
                      borderRadius: '4px',
                      boxShadow: `0 0 10px ${skill.color}`,
                      transition: 'width 1.5s ease-in-out',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Additional visual highlights */}
          <div 
            style={{ 
              display: 'flex', 
              gap: '15px', 
              marginTop: '15px',
              flexWrap: 'wrap',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              padding: '15px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.03)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={14} style={{ color: 'var(--accent-pink)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Tally & Financial Accounting</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={14} style={{ color: 'var(--accent-cyan)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Data Entry & Accuracy</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={14} style={{ color: 'var(--accent-purple)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Banking Software Literacy</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
        
        .skill-progress-bar {
          position: relative;
        }
        .skill-progress-bar::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.4),
            transparent
          );
          animation: shine 2s infinite;
        }
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
