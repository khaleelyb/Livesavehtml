
import React, { useState } from 'react';

interface HeaderProps {
    onPublish: () => void;
}

const Header: React.FC<HeaderProps> = ({ onPublish }) => {
    const [isPublishing, setIsPublishing] = useState(false);

    const handlePublishClick = () => {
        setIsPublishing(true);
        // Simulate a network request for a more "real" feel
        setTimeout(() => {
            onPublish();
            setIsPublishing(false);
        }, 1500);
    };

    return (
        <header className="flex items-center justify-between p-4 bg-dark-800 border-b border-dark-700 shadow-md flex-shrink-0">
            <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.512 5.73 6.512 5.73a3 3 0 014.976 0 3 3 0 014.976 0c.23.192.422.408.568.646A6.012 6.012 0 0115.668 8.027a6.012 6.012 0 01-1.912 2.706C13.488 10.27 13.488 10.27 13.488 10.27a3 3 0 01-4.976 0 3 3 0 01-4.976 0c-.23-.192-.422-.408-.568-.646A6.012 6.012 0 014.332 8.027z" clipRule="evenodd" />
                    <path d="M10 6a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <h1 className="text-xl font-bold text-gray-100 tracking-wider">TinyHost Clone</h1>
            </div>
            <button
                onClick={handlePublishClick}
                disabled={isPublishing}
                className="flex items-center justify-center px-5 py-2 w-32 bg-primary text-white font-semibold rounded-md shadow-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-200 ease-in-out transform hover:scale-105 disabled:bg-blue-700 disabled:scale-100 disabled:cursor-not-allowed"
            >
                {isPublishing ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Publishing...
                    </>
                ) : (
                    'Publish'
                )}
            </button>
        </header>
    );
};

export default Header;
