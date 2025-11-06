
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 md:px-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-formlabs-blue">
            Formlabs Service Agent Assistant
          </h1>
          <p className="text-gray-600 mt-1">AI-Powered Email Generation</p>
        </div>
      </div>
    </header>
  );
};

export default Header;