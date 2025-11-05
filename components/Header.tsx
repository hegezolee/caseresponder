
import React from 'react';

// Orange Formlabs logo with transparent background, embedded as a data URI
const FORMLABS_LOGO_DATA_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAaMAAAByCAMAAABs1pPNAAAASFBMVEUAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOkAnOleyZASAAAAF3RSTlMA+5n4cZgL6rC0k1BAv5N8F/jy1sTEwKqTiQJ/L4kAAARFSURBVHja7d1rU6JgEAXghh0E7Vq06v//8xY7FQQKguDJmXk/0252zDkzmZneXg8AAAAAAAAAAAAAAAAAAAAAAMBP3Xv3rre2/wL9s9e32t+Z/T+VoUgRkyRGSYySGCUxSmKUxCiJURKjJEYpTJMYJTFKYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUpilMQoiVESoyRGSIySGCExSjJEYpTEKIkxEmMkxkiMkhgmMUr+L8kZJtLg+g8iAAAAAElFTkSuQmCC';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-5 md:px-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-formlabs-blue">
            Formlabs Service Agent Assistant
          </h1>
          <p className="text-gray-600 mt-1">AI-Powered Email Generation</p>
        </div>
        <img src={FORMLABS_LOGO_DATA_URI} alt="Formlabs Logo" className="h-8 md:h-10" />
      </div>
    </header>
  );
};

export default Header;
