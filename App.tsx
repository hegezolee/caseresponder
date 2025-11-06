
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import { generateSupportEmail } from './services/geminiService';

const App: React.FC = () => {
  const [conversationText, setConversationText] = useState<string>('');
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [generatedEmail, setGeneratedEmail] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');

  const handleImageChange = (files: File[]) => {
    setUploadedImages(files);
    if (files.length > 0) {
      const filePromises = Array.from(files).map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.readAsDataURL(file);
        });
      });
      
      Promise.all(filePromises).then(urls => {
        setImagePreviewUrls(urls);
      });

    } else {
      setImagePreviewUrls([]);
    }
  };
  
  const handleClearForm = useCallback(() => {
    setConversationText('');
    setUploadedImages([]);
    setImagePreviewUrls([]);
    setGeneratedEmail('');
    setError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!conversationText.trim()) {
      setError('Please provide the conversation text.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedEmail('');

    try {
      const email = await generateSupportEmail(conversationText, uploadedImages, selectedLanguage);
      setGeneratedEmail(email);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate email. Error: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [conversationText, uploadedImages, selectedLanguage]);

  return (
    <div className="min-h-screen bg-formlabs-gray font-sans text-brand-dark">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputPanel
            conversationText={conversationText}
            onConversationTextChange={setConversationText}
            onImageChange={handleImageChange}
            uploadedImages={uploadedImages}
            imagePreviewUrls={imagePreviewUrls}
            onSubmit={handleSubmit}
            onClear={handleClearForm}
            isLoading={isLoading}
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
          <OutputPanel
            generatedEmail={generatedEmail}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>
    </div>
  );
};

export default App;