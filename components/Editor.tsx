
import React from 'react';

interface EditorProps {
    value: string;
    onChange: (value: string) => void;
}

const Editor: React.FC<EditorProps> = ({ value, onChange }) => {
    return (
        <div className="flex flex-col bg-dark-800 rounded-lg shadow-inner h-full">
            <div className="flex-shrink-0 bg-dark-700 px-4 py-2 rounded-t-lg">
                <span className="font-mono text-sm text-gray-400">index.html</span>
            </div>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-full p-4 bg-transparent text-gray-200 font-mono text-sm resize-none focus:outline-none flex-grow"
                placeholder="Write your HTML, CSS, and JS here..."
                spellCheck="false"
            />
        </div>
    );
};

export default Editor;
