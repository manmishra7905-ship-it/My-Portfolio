import React, { useState } from 'react';
import { ExternalLink, Layers, X, Sparkles } from 'lucide-react';
import { Github } from './BrandIcons';


export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Database', 'Java', 'Web'];

  const projectsData = [
    {
      id: 1,
      title: 'VBSPU Bank Manager',
      category: 'Java',
      shortDesc: 'A BCA academic project modeling secure double-entry account ledger systems.',
      longDesc: 'Horizon Bank Manager is a highly structured database application designed for secure account ledger transactions. Developed as a major BCA academic project, it implements dynamic balance calculations, transaction ledgers, database constraint integrity, and encrypted user authentication.',
      tech: ['Java (Swing)', 'MySQL', 'JDBC Connection', 'Database Design'],
      github: '#',
      live: '#',
      glowColor: 'var(--accent-cyan)',
      stats: { accuracy: '100% Verified', queryTime: '<5ms' }
    },
    {
      id: 2,
      title: 'Quantum Ledger Web UI',
      category: 'Web',
      shortDesc: 'Modern responsive frontend dashboard for visualizing financial transactions.',
      longDesc: 'A modern web dashboard built with HTML, CSS, and JavaScript. Featuring clean glassmorphic statistics widgets, custom charts showing account deposits, dynamic calculations, and detailed query logging for high-accuracy retail operations.',
      tech: ['HTML5', 'CSS3 Variable Styling', 'JavaScript (ES6)', 'Vite'],
      github: '#',
      live: '#',
      glowColor: 'var(--accent-purple)',
      stats: { responseTime: '12ms', gridWidgets: '8' }
    },
    {
      id: 3,
      title: 'Genesis Library Portal',
      category: 'Database',
      shortDesc: 'Desktop-based cataloging database integration for academic textbook assets.',
      longDesc: 'Built to manage academic catalogs, Genesis is an asset allocation database system. It handles structured inventory registers, member checkout records, search indices, and automatic late-return penalty calculations using optimized schema rules.',
      tech: ['MySQL', 'MS Access', 'SQL Queries', 'Data Normalization'],
      github: '#',
      live: '#',
      glowColor: 'var(--accent-pink)',
      stats: { records: '10,000+', indexingSpeed: '0.02ms' }
    },
    {
      id: 4,
      title: 'Matrix Aptitude Engine',
      category: 'Java',
      shortDesc: 'Interactive quantitative arithmetic solver for solving mathematical models.',
      longDesc: 'Designed to solve quantitative mathematical formulas, Matrix Aptitude Engine is built entirely in Java. It models advanced algebraic progressions, interest calculations, interest ledgers, and provides detailed step-by-step logic outputs.',
      tech: ['Java Core', 'Object-Oriented Design', 'CLI Calculations'],
      github: '#',
      live: '#',
      glowColor: 'var(--accent-cyan)',
      stats: { formulaModes: '12', executionTime: '<1ms' }
    }
  ];


  const filteredProjects = activeFilter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section 
      id="projects"
      style={{
        padding: '100px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '10px' }}>
          Selected <span className="gradient-text">Projects</span>
        </h2>
        <div 
          style={{ 
            width: '60px', 
            height: '4px', 
            background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-pink))', 
            margin: '0 auto',
            borderRadius: '2px',
            boxShadow: '0 0 8px var(--accent-pink)',
          }}
        />
      </div>

      {/* Category Filters */}
      <div 
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '50px',
          flexWrap: 'wrap'
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className="glass-panel"
            style={{
              padding: '10px 24px',
              borderRadius: '25px',
              border: activeFilter === cat 
                ? '1px solid var(--accent-cyan)' 
                : '1px solid rgba(255, 255, 255, 0.05)',
              background: activeFilter === cat 
                ? 'rgba(0, 240, 255, 0.08)' 
                : 'var(--glass-bg)',
              color: activeFilter === cat ? 'var(--accent-cyan)' : 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.9rem',
              boxShadow: activeFilter === cat ? '0 0 15px rgba(0, 240, 255, 0.2)' : 'none',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '30px',
        }}
      >
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            className="glass-panel project-card"
            style={{
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              position: 'relative',
            }}
          >
            {/* Top color tag overlay */}
            <div 
              style={{
                height: '4px',
                width: '100%',
                background: project.glowColor,
                boxShadow: `0 2px 10px ${project.glowColor}`,
              }}
            />

            <div style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              {/* Category indicator & Icon */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span 
                  style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: 700, 
                    color: project.glowColor, 
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em' 
                  }}
                >
                  {project.category}
                </span>
                <Layers size={18} style={{ color: 'var(--text-secondary)' }} />
              </div>

              {/* Title & Short Desc */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {project.shortDesc}
                </p>
              </div>

              {/* Tech Tags */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto' }}>
                {project.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: '0.75rem',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', alignSelf: 'center' }}>
                    +{project.tech.length - 3} more
                  </span>
                )}
              </div>

              {/* Action row */}
              <div 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  marginTop: '10px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.03)',
                  paddingTop: '15px'
                }}
              >
                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    transition: 'color 0.3s',
                    padding: '4px 0',
                  }}
                  className="clickable hover-cyan"
                >
                  View Details →
                </button>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <a href={project.github} style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} className="hover-pink">
                    <Github size={20} />
                  </a>
                  <a href={project.live} style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} className="hover-cyan">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Details Modal overlay */}
      {selectedProject && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 10000,
            background: 'rgba(5, 5, 11, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          {/* Modal box */}
          <div 
            className="glass-panel"
            style={{
              maxWidth: '650px',
              width: '100%',
              borderRadius: '24px',
              border: `1px solid rgba(255, 255, 255, 0.08)`,
              background: 'var(--bg-secondary)',
              position: 'relative',
              boxShadow: `0 0 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(189, 0, 255, 0.05)`,
              animation: 'modalReveal 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Glow accent */}
            <div 
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '5px',
                background: `linear-gradient(90deg, ${selectedProject.glowColor}, var(--accent-purple))`,
              }}
            />

            {/* Modal header */}
            <div 
              style={{ 
                padding: '30px 40px 20px 40px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                borderBottom: '1px solid rgba(255, 255, 255, 0.03)'
              }}
            >
              <div>
                <span style={{ fontSize: '0.8rem', color: selectedProject.glowColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {selectedProject.category}
                </span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '2px' }}>{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  color: 'var(--text-primary)',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.3s',
                }}
                className="clickable hover-bg-red"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div style={{ padding: '30px 40px 40px 40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '8px', fontWeight: 600 }}>OVERVIEW</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1rem' }}>
                  {selectedProject.longDesc}
                </p>
              </div>

              {/* Mock system stats */}
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  backgroundColor: 'rgba(5, 5, 11, 0.5)',
                  padding: '16px 24px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                }}
              >
                {Object.entries(selectedProject.stats).map(([k, v]) => (
                  <div key={k}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {k}
                    </span>
                    <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
                      {v}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '12px', fontWeight: 600 }}>TECHNOLOGY MATRIX</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: '0.8rem',
                        padding: '6px 14px',
                        borderRadius: '20px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        color: 'var(--accent-cyan)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Sparkles size={12} />
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <a href={selectedProject.live} className="glow-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                  Launch Project <ExternalLink size={16} />
                </a>
                <a href={selectedProject.github} className="outline-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                  Github Repo <Github size={16} />
                </a>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Embedded Animations and Breakpoint modifiers */}
      <style>{`
        .hover-cyan:hover {
          color: var(--accent-cyan) !important;
        }
        .hover-pink:hover {
          color: var(--accent-pink) !important;
        }
        .hover-bg-red:hover {
          background-color: rgba(255, 95, 86, 0.15) !important;
          color: #ff5f56 !important;
        }
        
        @keyframes modalReveal {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
