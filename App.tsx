
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import { generateSupportEmail } from './services/geminiService';

const App: React.FC = () => {
  const [conversationText, setConversationText] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [generatedEmail, setGeneratedEmail] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');

  const handleImageChange = (file: File | null) => {
    setUploadedImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreviewUrl(null);
    }
  };

  const handleSubmit = useCallback(async () => {
    if (!conversationText.trim()) {
      setError('Please provide the conversation text.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedEmail('');

    try {
      const email = await generateSupportEmail(conversationText, uploadedImage, selectedLanguage);
      setGeneratedEmail(email);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate email. Please check your API key and try again. Error: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [conversationText, uploadedImage, selectedLanguage]);

  return (
    <div className="min-h-screen bg-formlabs-gray font-sans text-brand-dark">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputPanel
            conversationText={conversationText}
            onConversationTextChange={setConversationText}
            onImageChange={handleImageChange}
            imagePreviewUrl={imagePreviewUrl}
            onSubmit={handleSubmit}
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
