import React, { useEffect, useRef } from 'react';
import { GoogleIcon } from './icons/GoogleIcon';

// Fix: Add type declaration for the global `google` object to resolve TypeScript errors.
declare const google: any;

interface LoginProps {
  onLoginSuccess: (credentialResponse: any) => void;
}

// IMPORTANT: Replace with your actual Google Cloud Client ID
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const googleButtonDiv = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (typeof google === 'undefined') {
      console.error("Google Identity Services script not loaded.");
      return;
    }

    if (!googleButtonDiv.current) {
        return;
    }

    try {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: onLoginSuccess,
            hd: 'formlabs.com' // This prompts the user to select a formlabs account
        });

        google.accounts.id.renderButton(
            googleButtonDiv.current,
            { theme: "outline", size: "large", type: "standard", text: "signin_with" }
        );

        google.accounts.id.prompt(); // Display the One Tap prompt
    } catch (error) {
        console.error("Error initializing Google Sign-In", error);
    }

  }, [onLoginSuccess]);

  return (
    <div className="min-h-screen bg-formlabs-gray flex items-center justify-center">
      <div className="bg-white p-10 rounded-lg shadow-xl text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-formlabs-blue mb-2">
          Service Agent Assistant
        </h1>
        <p className="text-gray-600 mb-6">Access restricted to Formlabs employees.</p>
        <div className="flex justify-center">
            {/* This div is where the Google button will be rendered */}
            <div ref={googleButtonDiv}></div>
        </div>
         <p className="text-xs text-gray-400 mt-8">
            Please replace <code className="bg-gray-200 p-1 rounded">YOUR_GOOGLE_CLIENT_ID</code> in <code className="bg-gray-200 p-1 rounded">components/Login.tsx</code> before use.
        </p>
      </div>
    </div>
  );
};

export default Login;