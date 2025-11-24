import React from 'react';

export const Services: React.FC = () => {
    return (
        <section className="section" id="services">
            <div className="container">
                <div className="text-center mb-8">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Full Experience Engineering</h2>
                    <p className="text-light" style={{ maxWidth: '700px', margin: '0 auto' }}>
                        Frontend is no longer just about styling buttons. It's a complex system of state, data, security, and performance.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
                    <div style={{ padding: '2rem', border: 'var(--border-thin)', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.3)' }}>
                        <h3 className="mb-4" style={{ color: 'var(--color-text-dark)' }}>Complex State & Data</h3>
                        <p className="text-light">
                            Managing server/client hybrid state, caching strategies, and invalidation. We handle the complexity so your users get a seamless experience.
                        </p>
                    </div>

                    <div style={{ padding: '2rem', border: 'var(--border-thin)', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.3)' }}>
                        <h3 className="mb-4" style={{ color: 'var(--color-text-dark)' }}>Performance & Edge</h3>
                        <p className="text-light">
                            Server rendering, streaming, and edge execution. We deploy closer to your users for instant load times and better SEO.
                        </p>
                    </div>

                    <div style={{ padding: '2rem', border: 'var(--border-thin)', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.3)' }}>
                        <h3 className="mb-4" style={{ color: 'var(--color-text-dark)' }}>Security First</h3>
                        <p className="text-light">
                            From secure cookies to auth flows and CSP. We treat UI design as a security matter, ensuring your application is safe by default.
                        </p>
                    </div>
                </div>

                <div style={{ marginTop: '4rem', padding: '2rem', borderLeft: '4px solid var(--color-coral-light)', backgroundColor: 'var(--color-sand)' }}>
                    <h4 className="mb-4">Why "Front-end is over"</h4>
                    <p className="text-light" style={{ marginBottom: '1rem' }}>
                        The line between front and back is blurring. Tools like Next.js and Remix allow us to write server code right inside frontend files.
                        This means fewer round-trips, faster UX, and a more robust architecture.
                    </p>
                    <p className="text-light">
                        We don't just build interfaces; we build the <strong>Full Experience</strong>.
                    </p>
                </div>
            </div>
        </section>
    );
};
