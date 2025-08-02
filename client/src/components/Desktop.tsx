import { useWindowManager } from '@/hooks/useWindowManager';
import Window from './Window';
import Taskbar from './Taskbar';
import BNSWindow from './windows/BNSWindow';
import WeatherWindow from './windows/WeatherWindow';
import PigeonMailWindow from './windows/PigeonMailWindow';
import SwarmWindow from './windows/SwarmWindow';
import FileBrowserWindow from './windows/FileBrowserWindow';
import VirusWindow from './windows/VirusWindow';
import { DesktopIcon } from '@/types';

const desktopIcons: DesktopIcon[] = [
  { id: 'bns', label: 'BNS Map', icon: '🗺️', windowComponent: 'BNSWindow' },
  { id: 'mail', label: 'PigeonMail', icon: '📧', windowComponent: 'PigeonMailWindow' },
  { id: 'weather', label: 'Weather', icon: '🌤️', windowComponent: 'WeatherWindow' },
  { id: 'swarm', label: 'Swarm', icon: '👥', windowComponent: 'SwarmWindow' },
];

const windowComponents = {
  BNSWindow,
  WeatherWindow,
  PigeonMailWindow,
  SwarmWindow,
  FileBrowserWindow,
  VirusWindow,
};

export default function Desktop() {
  const { 
    getVisibleWindows, 
    getTaskbarWindows, 
    focusWindow, 
    minimizeWindow, 
    closeWindow, 
    openWindow, 
    updateWindowPosition 
  } = useWindowManager();

  const visibleWindows = getVisibleWindows();
  const taskbarWindows = getTaskbarWindows();

  const handleIconDoubleClick = (windowComponent: string) => {
    openWindow(windowComponent);
  };

  return (
    <div className="desktop-bg h-screen w-screen overflow-hidden select-none">
      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 space-y-4 z-10">
        {desktopIcons.map((icon) => (
          <div
            key={icon.id}
            className="desktop-icon flex flex-col items-center w-16 text-white text-xs cursor-pointer p-1 rounded"
            onDoubleClick={() => handleIconDoubleClick(icon.windowComponent)}
          >
            <div className="text-2xl mb-1">{icon.icon}</div>
            <span className="text-center text-shadow">{icon.label}</span>
          </div>
        ))}
      </div>

      {/* Windows */}
      {visibleWindows.map((window) => {
        const WindowComponent = windowComponents[window.component as keyof typeof windowComponents];
        return (
          <Window
            key={window.id}
            id={window.id}
            title={window.title}
            position={window.position}
            size={window.size}
            isFocused={window.isFocused}
            zIndex={window.zIndex}
            onFocus={() => focusWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onClose={() => closeWindow(window.id)}
            onPositionChange={(position) => updateWindowPosition(window.id, position)}
          >
            <WindowComponent />
          </Window>
        );
      })}

      {/* Taskbar */}
      <Taskbar
        windows={taskbarWindows}
        onWindowClick={(id) => {
          const window = taskbarWindows.find(w => w.id === id);
          if (window?.isMinimized) {
            minimizeWindow(id);
          }
          focusWindow(id);
        }}
        onStartClick={() => {
          // Could implement start menu here
          console.log('Start menu clicked');
        }}
      />
    </div>
  );
}
