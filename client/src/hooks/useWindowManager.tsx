import { useState, useCallback } from 'react';
import { WindowState } from '@/types';

const initialWindows: Omit<WindowState, 'id'>[] = [
  {
    title: '🗺️ Breadcrumb Navigation System v2.3',
    component: 'BNSWindow',
    isOpen: true,
    isMinimized: false,
    isFocused: true,
    position: { x: 128, y: 64 },
    size: { width: 384, height: 320 },
    zIndex: 1000,
  },
  {
    title: '🌤️ Pigeon Weather Service',
    component: 'WeatherWindow',
    isOpen: true,
    isMinimized: false,
    isFocused: false,
    position: { x: 384, y: 96 },
    size: { width: 320, height: 192 },
    zIndex: 100,
  },
  {
    title: '📧 PigeonMail Pro - Encrypted Coo-Messages',
    component: 'PigeonMailWindow',
    isOpen: true,
    isMinimized: false,
    isFocused: false,
    position: { x: 192, y: 128 },
    size: { width: 384, height: 264 },
    zIndex: 100,
  },
  {
    title: '👥 Swarm Coordinator v1.7',
    component: 'SwarmWindow',
    isOpen: true,
    isMinimized: false,
    isFocused: false,
    position: { x: 700, y: 48 },
    size: { width: 288, height: 224 },
    zIndex: 100,
  },
  {
    title: '📁 My Computer',
    component: 'FileBrowserWindow',
    isOpen: true,
    isMinimized: false,
    isFocused: false,
    position: { x: 600, y: 176 },
    size: { width: 264, height: 192 },
    zIndex: 100,
  },
  {
    title: '⚠️ SYSTEM ALERT - Bird Flu.exe',
    component: 'VirusWindow',
    isOpen: true,
    isMinimized: false,
    isFocused: false,
    position: { x: 256, y: 288 },
    size: { width: 320, height: 128 },
    zIndex: 100,
  },
];

export function useWindowManager() {
  const [windows, setWindows] = useState<WindowState[]>(() =>
    initialWindows.map((window, index) => ({
      ...window,
      id: `window-${index}`,
    }))
  );

  const focusWindow = useCallback((id: string) => {
    setWindows(prevWindows =>
      prevWindows.map(window => ({
        ...window,
        isFocused: window.id === id,
        zIndex: window.id === id ? 1000 : window.zIndex < 1000 ? window.zIndex : 100,
      }))
    );
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prevWindows =>
      prevWindows.map(window =>
        window.id === id ? { ...window, isMinimized: !window.isMinimized } : window
      )
    );
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows(prevWindows =>
      prevWindows.map(window =>
        window.id === id ? { ...window, isOpen: false } : window
      )
    );
  }, []);

  const openWindow = useCallback((component: string) => {
    const existingWindow = windows.find(w => w.component === component);
    if (existingWindow) {
      setWindows(prevWindows =>
        prevWindows.map(window =>
          window.id === existingWindow.id
            ? { ...window, isOpen: true, isMinimized: false, isFocused: true, zIndex: 1000 }
            : { ...window, isFocused: false, zIndex: window.zIndex < 1000 ? window.zIndex : 100 }
        )
      );
    }
  }, [windows]);

  const updateWindowPosition = useCallback((id: string, position: { x: number; y: number }) => {
    setWindows(prevWindows =>
      prevWindows.map(window =>
        window.id === id ? { ...window, position } : window
      )
    );
  }, []);

  const getVisibleWindows = useCallback(() => {
    return windows.filter(window => window.isOpen && !window.isMinimized);
  }, [windows]);

  const getTaskbarWindows = useCallback(() => {
    return windows.filter(window => window.isOpen);
  }, [windows]);

  return {
    windows,
    focusWindow,
    minimizeWindow,
    closeWindow,
    openWindow,
    updateWindowPosition,
    getVisibleWindows,
    getTaskbarWindows,
  };
}
