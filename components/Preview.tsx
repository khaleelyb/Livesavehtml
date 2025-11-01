
import React from 'react';

interface PreviewProps {
    htmlContent: string;
}

const Preview: React.FC<PreviewProps> = ({ htmlContent }) => {
    return (
        <div className="flex flex-col bg-white rounded-lg shadow-lg h-full overflow-hidden">
            <div className="flex-shrink-0 bg-gray-200 px-4 py-2 rounded-t-lg flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <iframe
                srcDoc={htmlContent}
                title="Live Preview"
                sandbox="allow-scripts"
                className="w-full h-full border-none flex-grow"
            />
        </div>
    );
};

export default Preview;
