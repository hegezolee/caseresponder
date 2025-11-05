
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface InputPanelProps {
  conversationText: string;
  onConversationTextChange: (text: string) => void;
  onImageChange: (file: File | null) => void;
  imagePreviewUrl: string | null;
  onSubmit: () => void;
  isLoading: boolean;
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
}

const languages = [
  'English',
  'German',
  'Italian',
  'Japanese',
  'Korean',
  'Simplified Chinese',
  'Spanish',
  'Traditional Chinese'
].sort();

const InputPanel: React.FC<InputPanelProps> = ({
  conversationText,
  onConversationTextChange,
  onImageChange,
  imagePreviewUrl,
  onSubmit,
  isLoading,
  selectedLanguage,
  onLanguageChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files ? event.target.files[0] : null;
    onImageChange(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files ? event.dataTransfer.files[0] : null;
    onImageChange(file);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col space-y-6 h-full">
      <h2 className="text-xl font-semibold text-gray-800 border-b pb-3">Customer Inquiry</h2>
      
      <div className="flex-grow flex flex-col">
        <label htmlFor="conversation-text" className="block text-sm font-medium text-gray-700 mb-2">
          Paste full email chain / conversation text:
        </label>
        <textarea
          id="conversation-text"
          value={conversationText}
          onChange={(e) => onConversationTextChange(e.target.value)}
          placeholder="Enter customer conversation details here..."
          className="w-full flex-grow p-3 border border-gray-300 rounded-md shadow-sm focus:ring-formlabs-blue focus:border-formlabs-blue transition duration-150 ease-in-out min-h-[250px]"
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="language-select" className="block text-sm font-medium text-gray-700 mb-2">
          Response Language:
        </label>
        <select
          id="language-select"
          name="language"
          value={selectedLanguage}
          onChange={(e) => onLanguageChange(e.target.value)}
          disabled={isLoading}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-formlabs-blue focus:border-formlabs-blue sm:text-sm rounded-md shadow-sm"
        >
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label 
          className="block text-sm font-medium text-gray-700 mb-2"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          Upload Image (Optional):
        </label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
          <div className="space-y-1 text-center">
             <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
            <div className="flex text-sm text-gray-600">
              <label
                htmlFor="file-upload"
                className="relative cursor-pointer bg-white rounded-md font-medium text-formlabs-blue hover:text-blue-700 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-formlabs-blue"
              >
                <span>Upload a file</span>
                <input ref={fileInputRef} id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
              </label>
              <p className="pl-1">or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
        </div>
      </div>

      {imagePreviewUrl && (
        <div className="relative">
          <p className="text-sm font-medium text-gray-700 mb-2">Image Preview:</p>
          <img src={imagePreviewUrl} alt="Preview" className="max-h-40 rounded-md border" />
          <button
            onClick={() => {
              onImageChange(null);
              if (fileInputRef.current) fileInputRef.current.value = "";
            }}
            className="absolute top-0 right-0 mt-2 mr-2 bg-red-500 text-white rounded-full p-1 text-xs leading-none hover:bg-red-600"
            aria-label="Remove image"
          >
            &#x2715;
          </button>
        </div>
      )}

      <button
        onClick={onSubmit}
        disabled={isLoading || !conversationText.trim()}
        className="w-full bg-formlabs-blue text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-300 ease-in-out flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate Response'
        )}
      </button>
    </div>
  );
};

export default InputPanel;
