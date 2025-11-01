import React, { useState, useEffect, useCallback } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import Header from './components/Header';
import ShareModal from './components/ShareModal';
import { useDebounce } from './hooks/useDebounce';
import { encode, decode } from './utils/encoding';

const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Awesome Page</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(45deg, #1e3a8a, #be185d);
            color: white;
            text-align: center;
        }
        .container {
            background: rgba(0, 0, 0, 0.3);
            padding: 2rem 4rem;
            border-radius: 1rem;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
        h1 {
            font-size: 3rem;
            margin-bottom: 0.5rem;
        }
        p {
            font-size: 1.25rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to TinyHost!</h1>
        <p>Edit the HTML on the left to see your changes live.</p>
    </div>
</body>
</html>
`;

const App: React.FC = () => {
    const [htmlContent, setHtmlContent] = useState<string>('');
    const debouncedHtmlContent = useDebounce(htmlContent, 500);
    const [shareableLink, setShareableLink] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    useEffect(() => {
        try {
            const hash = window.location.hash.slice(1);
            if (hash) {
                const decodedHtml = decode(hash);
                setHtmlContent(decodedHtml);
            } else {
                setHtmlContent(DEFAULT_HTML);
            }
        } catch (error) {
            console.error("Failed to decode HTML from hash:", error);
            setHtmlContent(DEFAULT_HTML);
        }
    }, []);
    
    const handlePublish = useCallback(() => {
        if (!htmlContent) return;
        const encodedHtml = encode(htmlContent);
        const newUrl = `${window.location.origin}${window.location.pathname}#${encodedHtml}`;
        setShareableLink(newUrl);
        setIsModalOpen(true);
        // Also update the current URL hash so refreshing keeps the content
        window.location.hash = encodedHtml;
    }, [htmlContent]);

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setShareableLink(null);
    };

    return (
        <div className="flex flex-col h-screen bg-dark-900 font-sans">
            <Header onPublish={handlePublish} />
            <main className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4 p-4 overflow-hidden">
                <Editor value={htmlContent} onChange={setHtmlContent} />
                <Preview htmlContent={debouncedHtmlContent} />
            </main>
            {isModalOpen && shareableLink && (
                <ShareModal 
                    link={shareableLink} 
                    htmlContent={htmlContent}
                    onClose={handleCloseModal} 
                />
            )}
        </div>
    );
};

export default App;