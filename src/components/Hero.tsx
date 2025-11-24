import React from 'react';

const Hero: React.FC = () => {
    return (
        <section style={{
            height: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'linear-gradient(to bottom, var(--color-sky-100) 0%, var(--color-sky-200) 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Sun */}
            <div style={{
                position: 'absolute',
                top: '10%',
                right: '10%',
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'var(--color-sand-300)',
                boxShadow: '0 0 40px var(--color-sand-200)',
                opacity: 0.8,
                zIndex: 1
            }} />

            {/* Background Elements (SVG Dunes) */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 2,
                pointerEvents: 'none'
            }}>
                <svg viewBox="0 0 1440 320" style={{ position: 'absolute', bottom: 0, width: '100%', height: 'auto' }}>
                    <path fill="var(--color-sand-200)" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
                <svg viewBox="0 0 1440 320" style={{ position: 'absolute', bottom: 0, width: '100%', height: 'auto', transform: 'scaleY(1.2) translateY(20px)', opacity: 0.8 }}>
                    <path fill="var(--color-sand-300)" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>

            {/* Factory Entrance Concept */}
            <div style={{
                position: 'relative',
                zIndex: 3,
                textAlign: 'center',
                padding: '3rem',
                background: 'var(--color-factory-glass)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--color-factory-glass-border)',
                borderRadius: '4px', // More industrial/factory shape
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
                maxWidth: '800px',
                marginTop: '-5%' // Visual balance
            }}>
                <div style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '60%',
                    height: '4px',
                    background: 'var(--color-factory-accent)',
                    borderRadius: '2px'
                }} />

                <h1 style={{
                    fontSize: '4.5rem',
                    marginBottom: '0.5rem',
                    color: 'var(--color-factory-text)',
                    letterSpacing: '-2px',
                    fontWeight: 800
                }}>
                    Webfabrik
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--color-factory-text)',
                    opacity: 0.7,
                    marginBottom: '2.5rem',
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase'
                }}>
                    Full Experience Engineering
                </p>

                <p style={{
                    fontSize: '1.2rem',
                    color: 'var(--color-factory-text)',
                    opacity: 0.8,
                    maxWidth: '600px',
                    margin: '0 auto 3rem auto',
                    lineHeight: 1.6
                }}>
                    Crafting premium digital infrastructures in the dunes of Noordwijk.
                </p>

                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '1rem 2rem',
                    background: 'var(--color-factory-text)',
                    color: 'var(--color-factory-white)',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                    fontWeight: 600
                }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    Start Production
                    <span style={{ fontSize: '1.2rem' }}>→</span>
                </div>
            </div>

            <div style={{
                position: 'absolute',
                bottom: '2rem',
                zIndex: 3,
                color: 'var(--color-factory-text)',
                opacity: 0.5,
                animation: 'bounce 2s infinite',
                fontSize: '2rem'
            }}>
                ↓
            </div>

            <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
          40% {transform: translateY(-10px);}
          60% {transform: translateY(-5px);}
        }
      `}</style>
        </section>
    );
};

export default Hero;
