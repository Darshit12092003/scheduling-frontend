import React, { useState } from 'react';

interface CopyButtonProps {
  text: string;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ text, className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`
        px-3 py-1 text-sm font-medium rounded-md
        transition-colors duration-200
        ${copied 
          ? 'bg-green-100 text-green-700 border border-green-300' 
          : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
        }
        ${className}
      `}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
};