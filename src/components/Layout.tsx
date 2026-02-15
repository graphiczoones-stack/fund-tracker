import React from 'react';
import { Toaster } from 'react-hot-toast';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="layout-container">
            {/* Background blobs */}
            <div className="blob blob-1" />
            <div className="blob blob-2" />

            <main className="main-content glass-panel">
                {children}
            </main>

            <Toaster
                position="top-center"
                toastOptions={{
                    style: {
                        background: '#1e293b',
                        color: '#fff',
                        border: '1px solid rgba(255,255,255,0.1)',
                        direction: 'rtl',
                        fontFamily: 'Cairo, sans-serif'
                    },
                }}
            />
        </div>
    );
};

export default Layout;
