import React, { useState, useRef } from 'react';
import ReCAPTCHA from "react-google-recaptcha";

export const ContactForm: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const captchaRef = useRef<ReCAPTCHA>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('submitting');

        const token = await captchaRef.current?.executeAsync();

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/.netlify/functions/send-email', {
                method: 'POST',
                body: JSON.stringify({ ...data, captchaToken: token }),
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                setStatus('success');
                (e.target as HTMLFormElement).reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };


    return (
        <section id="contact" style={{
            padding: '4rem 2rem',
            backgroundColor: 'var(--color-sand-200)',
            minHeight: '50vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <div style={{ width: '100%', maxWidth: '1200px' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-factory-text)' }}>Get in Touch</h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-factory-text)', opacity: 0.8 }}>Ready to start your next project? Let's talk.</p>
                </div>

                <div style={{
                    maxWidth: '600px',
                    margin: '0 auto',
                    backgroundColor: 'var(--color-factory-white)',
                    padding: '3rem',
                    borderRadius: '20px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                    border: '1px solid var(--color-factory-glass-border)'
                }}>
                    {status === 'success' ? (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                            <h3 style={{ color: 'var(--color-factory-text)', marginBottom: '1rem' }}>Message Sent!</h3>
                            <p style={{ color: 'var(--color-factory-text)', opacity: 0.8 }}>Thank you for reaching out. I'll get back to you shortly.</p>
                            <button onClick={() => setStatus('idle')} style={{
                                marginTop: '2rem',
                                padding: '1rem 2rem',
                                backgroundColor: 'var(--color-factory-accent)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '1rem'
                            }}>Send Another</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <ReCAPTCHA
                                ref={captchaRef}
                                size="invisible"
                                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                            />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="name" style={{ fontWeight: 'bold', color: 'var(--color-factory-text)' }}>Name</label>
                                <input type="text" id="name" name="name" required placeholder="Your Name" style={{
                                    padding: '1rem',
                                    borderRadius: '5px',
                                    border: '1px solid var(--color-factory-metal)',
                                    fontSize: '1rem',
                                    fontFamily: 'inherit'
                                }} />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="email" style={{ fontWeight: 'bold', color: 'var(--color-factory-text)' }}>Email</label>
                                <input type="email" id="email" name="email" required placeholder="your@email.com" style={{
                                    padding: '1rem',
                                    borderRadius: '5px',
                                    border: '1px solid var(--color-factory-metal)',
                                    fontSize: '1rem',
                                    fontFamily: 'inherit'
                                }} />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="message" style={{ fontWeight: 'bold', color: 'var(--color-factory-text)' }}>Message</label>
                                <textarea id="message" name="message" rows={5} required placeholder="Tell me about your project..." style={{
                                    padding: '1rem',
                                    borderRadius: '5px',
                                    border: '1px solid var(--color-factory-metal)',
                                    fontSize: '1rem',
                                    fontFamily: 'inherit',
                                    resize: 'vertical'
                                }}></textarea>
                            </div>

                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <button type="submit" disabled={status === 'submitting'} style={{
                                    padding: '1rem 3rem',
                                    backgroundColor: 'var(--color-factory-accent)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50px',
                                    cursor: 'pointer',
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    transition: 'background-color 0.2s',
                                    opacity: status === 'submitting' ? 0.7 : 1
                                }}>
                                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>

                            <p style={{ fontSize: '0.8rem', color: 'var(--color-factory-text)', opacity: 0.6, marginTop: '0.5rem', textAlign: 'center' }}>
                                This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Terms of Service</a> apply.
                            </p>

                            {status === 'error' && (
                                <p style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>Something went wrong. Please try again.</p>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};
