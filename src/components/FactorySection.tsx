import React, { useRef, useEffect, useState } from 'react';

interface FactorySectionProps {
    title: string;
    description: string;
    factoryPart: string;
    align?: 'left' | 'right';
}

const FactorySection: React.FC<FactorySectionProps> = ({ title, description, factoryPart, align = 'left' }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const currentSectionRef = sectionRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (currentSectionRef) {
            observer.observe(currentSectionRef);
        }

        return () => {
            if (currentSectionRef) {
                observer.unobserve(currentSectionRef);
            }
        };
    }, []);

    const renderIcon = () => {
        switch (factoryPart) {
            case 'Architecture':
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ width: '60%', height: '60%', color: 'var(--color-factory-metal)' }}>
                        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
                        <path d="M2 20h20" strokeWidth="2" />
                        <path d="M12 10v6" />
                        <path d="M8 13h8" />
                    </svg>
                );
            case 'Design':
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ width: '60%', height: '60%', color: 'var(--color-factory-metal)' }}>
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="M12 8v4" />
                        <path d="M12 16h.01" strokeWidth="3" />
                    </svg>
                );
            case 'Optimization':
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ width: '60%', height: '60%', color: 'var(--color-factory-metal)' }}>
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                        <path d="M12 2v2" />
                        <path d="M12 20v2" />
                        <path d="M2 12h2" />
                        <path d="M20 12h2" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <section
            ref={sectionRef}
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: align === 'left' ? 'flex-start' : 'flex-end',
                padding: '4rem',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: 'var(--color-sand-100)'
            }}
        >
            {/* Factory Part Visual */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: align === 'left' ? '55%' : '-5%',
                width: '50%',
                height: '80%',
                background: 'var(--color-factory-white)',
                borderRadius: '4px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.05)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 1s cubic-bezier(0.2, 0.8, 0.2, 1)',
                transform: isVisible ? 'translateY(-50%) translateX(0)' : `translateY(-50%) translateX(${align === 'left' ? '100px' : '-100px'})`,
                zIndex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: '1px solid var(--color-factory-glass-border)'
            }}>
                {renderIcon()}
            </div>

            {/* Content */}
            <div style={{
                maxWidth: '600px',
                zIndex: 2,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s ease-out 0.2s',
                padding: '2rem',
                background: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(8px)',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.5)'
            }}>
                <div style={{
                    textTransform: 'uppercase',
                    letterSpacing: '3px',
                    color: 'var(--color-factory-accent)',
                    marginBottom: '1rem',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                }}>
                    {factoryPart}
                </div>
                <h2 style={{
                    fontSize: '3rem',
                    marginBottom: '1.5rem',
                    color: 'var(--color-factory-text)',
                    letterSpacing: '-1px'
                }}>
                    {title}
                </h2>
                <p style={{
                    fontSize: '1.15rem',
                    color: 'var(--color-factory-text)',
                    opacity: 0.8,
                    lineHeight: 1.8
                }}>
                    {description}
                </p>
            </div>
        </section>
    );
};

export default FactorySection;
