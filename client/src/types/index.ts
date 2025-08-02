export interface WindowState {
  id: string;
  title: string;
  component: string;
  isOpen: boolean;
  isMinimized: boolean;
  isFocused: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

export interface DesktopIcon {
  id: string;
  label: string;
  icon: string;
  windowComponent: string;
}

export interface SystemStats {
  activeTrails: number;
  totalMessages: number;
  unreadMessages: number;
  breadcrumbLocations: number;
  currentZone: string;
}

export interface CurrentTime {
  time: string;
  fullTime: string;
}
