import React, { useState } from 'react';
import { Mail, Send, Sparkles, CheckCircle, Phone, MapPin } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';



export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // Reset success status after 5s
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1500);
  };

  return (
    <section 
      id="contact"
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
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <div 
          style={{ 
            width: '60px', 
            height: '4px', 
            background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-pink))', 
            margin: '0 auto',
            borderRadius: '2px',
            boxShadow: '0 0 8px var(--accent-cyan)',
          }}
        />
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '50px',
          alignItems: 'start',
        }}
        className="contact-grid"
      >
        {/* Left Side: Contact Information Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          <div 
            className="glass-panel"
            style={{
              padding: '35px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <h3 style={{ fontSize: '1.4rem' }}>Let's Create Something Great</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.98rem' }}>
              Whether you have a specific project in mind, want to inquire about collaboration, or just want to chat about aesthetic frontend architectures, feel free to drop a message!
            </p>

            {/* Availability Badge */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'rgba(39, 201, 63, 0.05)',
                border: '1px solid rgba(39, 201, 63, 0.2)',
                padding: '10px 16px',
                borderRadius: '12px',
                width: 'fit-content',
              }}
            >
              <div 
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#27c93f',
                  boxShadow: '0 0 8px #27c93f',
                  animation: 'pulse 2s infinite',
                }}
              />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#27c93f' }}>
                Open for interesting collaborations
              </span>
            </div>
          </div>

          {/* Social cards list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <a 
              href="mailto:manmishra7905@gmail.com"
              className="glass-panel social-item"
              style={{
                padding: '20px 25px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div style={{ color: 'var(--accent-cyan)' }}><Mail size={22} /></div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Me</span>
                <p style={{ fontSize: '1rem', fontWeight: 600 }}>manmishra7905@gmail.com</p>
              </div>
            </a>

            <a 
              href="tel:+917905886696"
              className="glass-panel social-item"
              style={{
                padding: '20px 25px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div style={{ color: 'var(--accent-pink)' }}><Phone size={22} /></div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Call Me</span>
                <p style={{ fontSize: '1rem', fontWeight: 600 }}>+91 79058 86696</p>
              </div>
            </a>

            <div 
              className="glass-panel"
              style={{
                padding: '20px 25px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                color: 'var(--text-primary)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div style={{ color: 'var(--accent-purple)' }}><MapPin size={22} /></div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Address</span>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.4 }}>
                  Narkar Home, Pipeline Rd, Sai Nath Nagar, Louis Wadi, Thane West, Thane, Maharashtra 400604
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <a 
                href="#"
                className="glass-panel social-item"
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                <Github size={18} style={{ color: 'var(--accent-cyan)' }} /> GitHub
              </a>

              <a 
                href="#"
                className="glass-panel social-item"
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                <Linkedin size={18} style={{ color: 'var(--accent-purple)' }} /> LinkedIn
              </a>
            </div>
          </div>

        </div>

        {/* Right Side: Interactive glass form card */}
        <div 
          className="glass-panel"
          style={{
            padding: '40px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            
            {/* Input Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="name" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.05em' }}>
                YOUR NAME
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="John Doe"
                style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: 'rgba(5, 5, 11, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
                className="form-input"
              />
            </div>

            {/* Input Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="email" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.05em' }}>
                YOUR EMAIL
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="john@example.com"
                style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: 'rgba(5, 5, 11, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
                className="form-input"
              />
            </div>

            {/* Message Body */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="message" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.05em' }}>
                YOUR MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                placeholder="Write your creative idea here..."
                style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: 'rgba(5, 5, 11, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  resize: 'none',
                  transition: 'all 0.3s ease',
                }}
                className="form-input"
              />
            </div>

            {/* Submit button with loader */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="glow-btn"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '16px',
                marginTop: '10px',
                opacity: isSubmitting ? 0.8 : 1,
              }}
            >
              {isSubmitting ? (
                <>
                  <div className="btn-spinner" />
                  TRANSCEIVING DATA...
                </>
              ) : (
                <>
                  TRANSMIT SIGNAL <Send size={16} />
                </>
              )}
            </button>

            {/* Success notification popup */}
            {submitStatus === 'success' && (
              <div 
                className="glass-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: 'rgba(39, 201, 63, 0.08)',
                  borderColor: 'rgba(39, 201, 63, 0.3)',
                  boxShadow: '0 0 15px rgba(39, 201, 63, 0.1)',
                  animation: 'slideUp 0.3s ease-out',
                }}
              >
                <CheckCircle size={20} style={{ color: '#27c93f' }} />
                <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 500 }}>
                  Signal fully received. I will respond to your channel shortly!
                </span>
              </div>
            )}

          </form>
        </div>
      </div>

      <style>{`
        .form-input:focus {
          border-color: var(--accent-cyan) !important;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
        }

        .social-item {
          transition: all 0.3s ease;
        }
        .social-item:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.12) !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.15); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .btn-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
