import { useState } from 'react';

export default function VirusWindow() {
  const [isInfected, setIsInfected] = useState(true);

  const handleCure = () => {
    setIsInfected(false);
    // Stop the spinning animation by removing the virus-spin class from parent window
    const virusWindow = document.querySelector('.virus-spin');
    if (virusWindow) {
      virusWindow.classList.remove('virus-spin');
    }
  };

  if (!isInfected) {
    return (
      <div className="h-full flex items-center justify-center text-center">
        <div>
          <div className="text-lg mb-2">✅</div>
          <div className="text-green-700 font-bold">System Cleaned!</div>
          <div className="text-xs mt-2">
            Antiviral Seed.exe has successfully removed Bird Flu.exe
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-red-100 h-full text-xs text-center flex items-center justify-center">
      <div>
        <div className="text-lg mb-2">🦠 BIRD FLU.EXE DETECTED</div>
        <div className="text-red-700 font-bold mb-2">Your system is now spinning in circles!</div>
        <div className="text-xs text-gray-600 mb-3">
          Don't worry, this is just a harmless pigeon virus.
          <br />
          It only makes you dizzy and crave breadcrumbs.
        </div>
        <button 
          className="retro-button px-3 py-1"
          onClick={handleCure}
        >
          Download Antiviral Seed.exe
        </button>
      </div>
    </div>
  );
}
