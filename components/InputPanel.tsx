
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface InputPanelProps {
  conversationText: string;
  onConversationTextChange: (text: string) => void;
  onImageChange: (files: File[]) => void;
  uploadedImages: File[];
  imagePreviewUrls: string[];
  onSubmit: () => void;
  onClear: () => void;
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
  uploadedImages,
  imagePreviewUrls,
  onSubmit,
  onClear,
  isLoading,
  selectedLanguage,
  onLanguageChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    onImageChange(files);
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const files = event.dataTransfer.files ? Array.from(event.dataTransfer.files) : [];
    onImageChange(files);
  };

  const handleRemoveImage = (index: number) => {
    const newImages = [...uploadedImages];
    newImages.splice(index, 1);
    onImageChange(newImages);
    if (fileInputRef.current) {
        fileInputRef.current.value = ""; 
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col space-y-6 h-full">
      <div className="flex justify-between items-center border-b pb-3">
        <h2 className="text-xl font-semibold text-gray-800">Customer Inquiry</h2>
        <button
          onClick={onClear}
          disabled={isLoading}
          className="text-sm font-medium text-gray-600 hover:text-formlabs-blue disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          Clear Form
        </button>
      </div>
      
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
          Upload Images (Optional):
        </label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
          <div className="space-y-1 text-center">
             <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
            <div className="flex text-sm text-gray-600">
              <label
                htmlFor="file-upload"
                className="relative cursor-pointer bg-white rounded-md font-medium text-formlabs-blue hover:text-blue-700 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-formlabs-blue"
              >
                <span>Upload files</span>
                <input ref={fileInputRef} id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" multiple />
              </label>
              <p className="pl-1">or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
        </div>
      </div>

      {imagePreviewUrls.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Image Previews:</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {imagePreviewUrls.map((url, index) => (
              <div key={url} className="relative group">
                <img src={url} alt={`Preview ${index + 1}`} className="h-24 w-24 object-cover rounded-md border" />
                <button
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 leading-none hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Remove image ${index + 1}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={onSubmit}
        disabled={isLoading || !conversationText.trim()}
        className="w-full bg-formlabs-blue text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-300 ease-in-out flex items-center justify-center mt-auto"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : 'Generate Response'}
      </button>
    </div>
  );
};

export default InputPanel;
