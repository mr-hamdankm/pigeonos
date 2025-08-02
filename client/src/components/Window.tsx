import { ReactNode } from 'react';
import { useDraggable } from '@/hooks/useDraggable';

interface WindowProps {
  id: string;
  title: string;
  children: ReactNode;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isFocused: boolean;
  zIndex: number;
  onFocus: () => void;
  onMinimize: () => void;
  onClose: () => void;
  onPositionChange: (position: { x: number; y: number }) => void;
}

export default function Window({
  id,
  title,
  children,
  position,
  size,
  isFocused,
  zIndex,
  onFocus,
  onMinimize,
  onClose,
  onPositionChange,
}: WindowProps) {
  const { dragProps, ref } = useDraggable({
    onDrag: onPositionChange,
  });

  const isVirusWindow = title.includes('Bird Flu.exe');

  return (
    <div
      className={`retro-window absolute ${isVirusWindow ? 'virus-spin' : ''} ${
        isFocused ? 'window-focused' : 'window-unfocused'
      }`}
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        zIndex,
      }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        ref={ref as any}
        className={`window-title px-2 py-1 flex justify-between items-center text-sm font-bold cursor-move ${
          !isFocused ? 'inactive' : ''
        } ${isVirusWindow ? 'bg-red-600' : ''}`}
        {...dragProps}
      >
        <span className="truncate">{title}</span>
        <div className="flex space-x-1 ml-2">
          <button
            className="retro-button px-1 text-xs hover:bg-gray-300"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
          >
            ─
          </button>
          {!title.includes('Weather') && (
            <button className="retro-button px-1 text-xs hover:bg-gray-300">
              □
            </button>
          )}
          <button
            className="retro-button px-1 text-xs hover:bg-gray-300"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="bg-gray-100 p-2 h-full overflow-hidden" style={{ height: 'calc(100% - 28px)' }}>
        {children}
      </div>
    </div>
  );
}
