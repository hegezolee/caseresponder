
import React, { useState, useEffect } from 'react';
import { CopyIcon } from './icons/CopyIcon';

interface OutputPanelProps {
  generatedEmail: string;
  isLoading: boolean;
  error: string | null;
}

/**
 * Processes a string to convert ***bold*** syntax and URLs into formatted React elements.
 * - Text wrapped in ***...*** becomes bold.
 * - URLs become clickable <a> tags.
 * - Only the first occurrence of each unique URL is linkified.
 * @param text The input string to format.
 * @returns A React node with the formatted text.
 */
const processFormattedText = (text: string): React.ReactNode => {
  const seenUrls = new Set<string>();

  const getCanonicalUrl = (url: string): string => {
    try {
      const fullUrl = url.startsWith('http') ? url : `https://` + url;
      const urlObj = new URL(fullUrl);
      
      const hostname = urlObj.hostname.toLowerCase().replace(/^www\./, '');
      const pathname = urlObj.pathname.replace(/\/$/, '');
      
      return hostname + pathname;
    } catch (e) {
      // Fallback for potentially malformed URLs that the regex might capture
      return url
        .toLowerCase()
        .replace(/^(https?:\/\/)?(www\.)?/, '')
        .replace(/[\?#].*$/, '') // Aggressively remove query params and hash
        .replace(/\/$/, '');
    }
  };

  /**
   * Finds URLs in a string, replacing the first occurrence of each unique URL with an <a> tag.
   * @param textToLinkify The text segment to process.
   * @param keyPrefix A prefix to ensure unique keys for React elements.
   * @returns An array of strings and JSX elements.
   */
  const linkify = (textToLinkify: string, keyPrefix: string): (string | React.ReactElement)[] => {
    const urlRegex = /(\b(?:https?:\/\/|www\.)[^\s]+)/g;
    const parts = textToLinkify.split(urlRegex);

    return parts.filter(Boolean).map((part, i) => {
      if (part.match(urlRegex)) {
        const originalText = part;
        // Strip trailing punctuation to get the canonical URL for tracking
        const url = originalText.replace(/[\.,\)\!\?]+$/, '');
        const trailingPunctuation = originalText.substring(url.length);
        const canonicalUrl = getCanonicalUrl(url);

        if (seenUrls.has(canonicalUrl)) {
          return originalText; // It's a duplicate, return as plain text
        }
        
        seenUrls.add(canonicalUrl);
        const href = url.startsWith('www.') ? `https://` + url : url;

        return (
          <React.Fragment key={`${keyPrefix}-${i}`}>
            <a 
              href={href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-formlabs-blue underline hover:text-blue-700"
            >
              {url}
            </a>
            {trailingPunctuation}
          </React.Fragment>
        );
      }
      return part;
    });
  };

  const boldRegex = /(\*\*\*.*?\*\*\*)/g;
  const parts = text.split(boldRegex);

  return parts.map((part, index) => {
    if (part.match(boldRegex)) {
      const boldText = part.slice(3, -3);
      return <strong key={`bold-${index}`}>{linkify(boldText, `bold-inner-${index}`)}</strong>;
    }
    // Return a Fragment to ensure stable keys for the linkified parts
    return <React.Fragment key={`text-${index}`}>{linkify(part, `text-outer-${index}`)}</React.Fragment>;
  });
};


const OutputPanel: React.FC<OutputPanelProps> = ({ generatedEmail, isLoading, error }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    if (copySuccess) {
      const timer = setTimeout(() => setCopySuccess(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copySuccess]);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(generatedEmail).then(() => {
      setCopySuccess(true);
    }, (err) => {
      console.error('Could not copy text: ', err);
    });
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
          <svg className="animate-spin h-10 w-10 text-formlabs-blue mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="font-semibold">Generating email...</p>
          <p className="text-sm">The AI is analyzing the request.</p>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-700">
          <h3 className="font-bold">Error</h3>
          <p>{error}</p>
        </div>
      );
    }
    
    if (generatedEmail) {
      return (
        <div className="whitespace-pre-wrap text-gray-800 bg-gray-50 p-4 rounded-md border border-gray-200">
          {processFormattedText(generatedEmail)}
        </div>
      );
    }

    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>Your generated email will appear here.</p>
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col h-full">
      <div className="flex justify-between items-center border-b pb-3 mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Generated Response</h2>
        {generatedEmail && !isLoading && (
          <button 
            onClick={handleCopy}
            className="flex items-center space-x-2 bg-gray-200 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-300 transition duration-150 text-sm"
          >
            <CopyIcon className="h-4 w-4" />
            <span>{copySuccess ? 'Copied!' : 'Copy'}</span>
          </button>
        )}
      </div>
      <div className="flex-grow min-h-[500px] overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default OutputPanel;
