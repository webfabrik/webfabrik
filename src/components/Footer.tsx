import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer style={{ padding: '2rem 0', borderTop: 'var(--border-thin)', backgroundColor: 'var(--color-sand)' }}>
            <div className="container text-center">
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Webfabrik.nl. All rights reserved.
                </p>
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                    Noordwijk, The Netherlands
                </p>
            </div>
        </footer>
    );
};
