import React, { useState, useCallback } from 'react';

interface ShareModalProps {
    link: string;
    htmlContent: string;
    onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ link, htmlContent, onClose }) => {
    const [copyButtonText, setCopyButtonText] = useState('Copy');

    const handleCopy = useCallback(() => {
        navigator.clipboard.writeText(link).then(() => {
            setCopyButtonText('Copied!');
            setTimeout(() => {
                setCopyButtonText('Copy');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            setCopyButtonText('Failed!');
        });
    }, [link]);
    
    const handleDownload = useCallback(() => {
        // Create a blob from the HTML content
        const blob = new Blob([htmlContent], { type: 'text/html' });
        // Create a temporary URL for the blob
        const url = URL.createObjectURL(blob);
        // Create a temporary anchor element to trigger the download
        const a = document.createElement('a');
        a.href = url;
        a.download = 'index.html';
        document.body.appendChild(a);
        a.click();
        // Clean up by removing the element and revoking the URL
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [htmlContent]);

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity"
            onClick={onClose}
        >
            <div 
                className="bg-dark-800 rounded-lg shadow-2xl p-6 w-full max-w-lg mx-4 text-white transform transition-all scale-95 opacity-0 animate-fade-in-up"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-primary">Your Page is Live!</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <p className="text-gray-300 mb-4">Share this link with anyone to show them your creation, or download the source code.</p>
                <div className="flex items-center space-x-2 bg-dark-900 border border-dark-700 rounded-md p-2 mb-4">
                    <input
                        type="text"
                        value={link}
                        readOnly
                        className="flex-grow bg-transparent text-gray-200 focus:outline-none"
                    />
                     <button
                        onClick={handleCopy}
                        className={`w-24 px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 ease-in-out ${
                            copyButtonText === 'Copied!' 
                            ? 'bg-secondary text-white' 
                            : 'bg-primary text-white hover:bg-blue-600'
                        }`}
                    >
                        {copyButtonText}
                    </button>
                </div>
                <button
                    onClick={handleDownload}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-dark-700 text-gray-200 hover:bg-dark-600 transition-colors duration-200 ease-in-out"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Download HTML
                </button>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: scale(0.95) translateY(10px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default ShareModal;