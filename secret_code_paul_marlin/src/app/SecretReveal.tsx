'use client'

import { useState } from 'react';
import { getSecretAction } from './actions';

export default function SecretReveal() {
    const [secret, setSecret] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleShowSecret = async () => {
        setLoading(true);
        const value = await getSecretAction();
        setSecret(value);
        setLoading(false);
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            padding: '2rem',
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            marginTop: '2rem'
        }}>
            <h3 style={{ margin: 0, fontWeight: 500, opacity: 0.8 }}>Zone de Sécurité</h3>

            {!secret ? (
                <button
                    onClick={handleShowSecret}
                    disabled={loading}
                    style={{
                        padding: '0.75rem 1.5rem',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #0070f3, #00dfd8)',
                        color: 'white',
                        border: 'none',
                        fontSize: '1rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'transform 0.2s, background 0.3s',
                        boxShadow: '0 4px 14px 0 rgba(0, 118, 243, 0.39)',
                        boxSizing: 'border-box'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    {loading ? 'Déchiffrement...' : 'Révéler MON_TEXT_SECRET'}
                </button>
            ) : (
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    animation: 'reveal 0.5s ease-out forwards'
                }}>
                    <span style={{ fontSize: '0.8rem', color: '#888' }}>VARIABLE: .env</span>
                    <p style={{
                        color: '#00dc82',
                        fontSize: '1.2rem',
                        fontWeight: 700,
                        margin: 0,
                        fontFamily: 'monospace',
                        backgroundColor: 'rgba(0, 220, 130, 0.1)',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(0, 220, 130, 0.2)'
                    }}>
                        {secret}
                    </p>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes reveal {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
        </div>
    );
}
