import { useQuery } from '@tanstack/react-query';
import { WindowState, CurrentTime } from '@/types';
import { useEffect, useState } from 'react';

interface TaskbarProps {
  windows: WindowState[];
  onWindowClick: (id: string) => void;
  onStartClick: () => void;
}

export default function Taskbar({ windows, onWindowClick, onStartClick }: TaskbarProps) {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getWindowIcon = (title: string) => {
    if (title.includes('BNS')) return '🗺️';
    if (title.includes('Weather')) return '🌤️';
    if (title.includes('PigeonMail')) return '📧';
    if (title.includes('Swarm')) return '👥';
    if (title.includes('My Computer')) return '📁';
    if (title.includes('Bird Flu')) return '⚠️';
    return '🐦';
  };

  const getShortTitle = (title: string) => {
    if (title.includes('BNS')) return 'BNS';
    if (title.includes('Weather')) return 'Weather';
    if (title.includes('PigeonMail')) return 'Mail';
    if (title.includes('Swarm')) return 'Swarm';
    if (title.includes('My Computer')) return 'Files';
    if (title.includes('Bird Flu')) return 'Virus';
    return 'Window';
  };

  return (
    <div className="taskbar absolute bottom-0 left-0 right-0 h-8 flex items-center justify-between px-1">
      {/* Start Button */}
      <button
        className="retro-button px-2 py-1 text-xs font-bold flex items-center space-x-1 hover:bg-gray-300"
        onClick={onStartClick}
      >
        <span>🐦</span>
        <span>Start</span>
      </button>

      {/* Running Programs */}
      <div className="flex space-x-1 flex-1 ml-2">
        {windows.map((window) => (
          <button
            key={window.id}
            className={`retro-button px-2 py-1 text-xs flex items-center space-x-1 ${
              window.isFocused ? 'bg-blue-200' : ''
            } ${window.title.includes('Bird Flu') ? 'bg-red-200' : ''}`}
            onClick={() => onWindowClick(window.id)}
          >
            <span>{getWindowIcon(window.title)}</span>
            <span>{getShortTitle(window.title)}</span>
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center space-x-2 text-xs">
        <div className="flex items-center space-x-1">
          <span>🔊</span>
          <span>📶</span>
          <span>🐦</span>
        </div>
        <div className="border-l border-gray-400 pl-2">
          <span>{currentTime}</span>
        </div>
      </div>
    </div>
  );
}
