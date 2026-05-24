import React, { useState, useEffect } from 'react';
import { Terminal, Code, Sparkles, ChevronDown } from 'lucide-react';

export default function Hero() {
  const roles = [
    'BCA Scholar & Developer',
    'Database Management Specialist',
    'Technical Software Creator',
    'Financial Tech Explorer'
  ];


  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const currentFullRole = roles[roleIndex];

    if (!isDeleting) {
      // Typing
      timer = setTimeout(() => {
        setDisplayText(currentFullRole.slice(0, displayText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);

      if (displayText === currentFullRole) {
        // Pause at the end
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1500);
      }
    } else {
      // Deleting
      timer = setTimeout(() => {
        setDisplayText(currentFullRole.slice(0, displayText.length - 1));
        setTypingSpeed(50);
      }, typingSpeed);

      if (displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section 
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 60px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div 
        style={{
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '40px',
          alignItems: 'center',
        }}
        className="hero-grid"
      >
        {/* Left Content Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Cyber Badge */}
          <div 
            className="glass-panel"
            style={{
              padding: '6px 16px',
              borderRadius: '20px',
              width: 'fit-content',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(0, 240, 255, 0.05)',
              borderColor: 'rgba(0, 240, 255, 0.2)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'var(--accent-cyan)',
              boxShadow: '0 0 10px rgba(0, 240, 255, 0.1)',
            }}
          >
            <Sparkles size={14} />
            WELCOME TO MY SPACE
          </div>

          {/* Heading */}
          <div>
            <h1 
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                lineHeight: 1.1,
                marginBottom: '10px',
              }}
            >
              Hi, I'm <span className="gradient-text">Man Mishra</span>
            </h1>
            
            {/* Dynamic Typewriter text */}
            <h2 
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                minHeight: '2.5em',
                lineHeight: 1.2,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span style={{ color: 'var(--accent-cyan)', marginRight: '8px' }}>&gt;</span>
              {displayText}
              <span className="typewriter-cursor">|</span>
            </h2>
          </div>

          {/* Subtitle bio */}
          <p 
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              maxWidth: '540px',
            }}
          >
            I am a final-year BCA student building structural software systems and robust database models. Grounded in mathematical accuracy and high integrity, I create optimized solutions for real-world operations.
          </p>


          {/* Action CTAs */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="glow-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Explore Projects
            </a>
            <a href="#contact" className="outline-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Let's Connect
            </a>
          </div>
        </div>

        {/* Right Dashboard/Card Column */}
        <div 
          className="glass-panel right-hero-card"
          style={{
            padding: '30px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Neon Glow Overlay inside card */}
          <div 
            style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              background: 'var(--accent-purple)',
              filter: 'blur(60px)',
              opacity: 0.3,
            }}
          />

          {/* Card Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div 
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: '#ff5f56',
                  boxShadow: '0 0 8px #ff5f56',
                }}
              />
              <div 
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: '#ffbd2e',
                  boxShadow: '0 0 8px #ffbd2e',
                }}
              />
              <div 
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: '#27c93f',
                  boxShadow: '0 0 8px #27c93f',
                }}
              />
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
              system_online.sh
            </span>
          </div>

          {/* Interactive Shell Terminal */}
          <div 
            style={{
              backgroundColor: 'rgba(5, 5, 11, 0.8)',
              borderRadius: '12px',
              padding: '20px',
              fontFamily: 'monospace',
              fontSize: '0.9rem',
              lineHeight: 1.5,
              border: '1px solid rgba(255, 255, 255, 0.03)',
            }}
          >
            <div style={{ display: 'flex', gap: '8px', color: 'var(--accent-pink)', marginBottom: '8px' }}>
              <Terminal size={16} style={{ marginTop: '2px' }} />
              <span>man-mishra@vbspu:~$</span>
            </div>
            <p style={{ color: 'var(--text-primary)' }}>java BankManagementSystem</p>
            <p style={{ color: 'var(--accent-cyan)', marginTop: '8px' }}>✔ Connecting to VBSPU database...</p>
            <p style={{ color: 'var(--accent-purple)' }}>✔ Initialized transaction ledger</p>
            <p style={{ color: '#27c93f' }}>✔ Secure tunnel active</p>
          </div>


          {/* Cool statistics grid */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}
          >
            <div 
              className="glass-panel"
              style={{
                padding: '16px',
                borderRadius: '12px',
                textAlign: 'center',
                background: 'rgba(255, 255, 255, 0.02)',
              }}
            >
              <h3 style={{ fontSize: '1.8rem', color: 'var(--accent-cyan)', marginBottom: '4px' }}>15+</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Completed Projects
              </p>
            </div>
            <div 
              className="glass-panel"
              style={{
                padding: '16px',
                borderRadius: '12px',
                textAlign: 'center',
                background: 'rgba(255, 255, 255, 0.02)',
              }}
            >
              <h3 style={{ fontSize: '1.8rem', color: 'var(--accent-pink)', marginBottom: '4px' }}>99.9%</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Aesthetics Rating
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <a 
        href="#about"
        style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--text-secondary)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none',
          fontSize: '0.8rem',
          letterSpacing: '0.1em',
          transition: 'color 0.3s',
        }}
        onMouseEnter={(e) => e.target.style.color = 'var(--accent-cyan)'}
        onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
      >
        SCROLL DOWN
        <ChevronDown size={18} className="scroll-arrow" />
      </a>

      {/* Embedded Animations and Keyframes */}
      <style>{`
        .typewriter-cursor {
          animation: blink 1s step-end infinite;
          color: var(--accent-cyan);
        }
        @keyframes blink {
          from, to { color: transparent }
          50% { color: var(--accent-cyan) }
        }
        .scroll-arrow {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-8px);
          }
          60% {
            transform: translateY(-4px);
          }
        }
        
        /* Floating Dashboard animation */
        .right-hero-card {
          animation: cardFloat 6s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        @keyframes cardFloat {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-12px) rotate(1deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }

        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > div {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .right-hero-card {
            max-width: 100% !important;
            width: 100%;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
