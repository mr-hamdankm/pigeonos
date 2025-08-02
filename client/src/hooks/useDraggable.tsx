import { useState, useCallback, useRef, useEffect } from 'react';

interface DraggableOptions {
  onDrag?: (position: { x: number; y: number }) => void;
  onDragEnd?: () => void;
}

export function useDraggable({ onDrag, onDragEnd }: DraggableOptions = {}) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [elementStart, setElementStart] = useState({ x: 0, y: 0 });
  const elementRef = useRef<HTMLElement | null>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!elementRef.current) return;
    
    e.preventDefault();
    setIsDragging(true);
    
    const rect = elementRef.current.getBoundingClientRect();
    setDragStart({ x: e.clientX, y: e.clientY });
    setElementStart({ x: rect.left, y: rect.top });
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    
    const newPosition = {
      x: Math.max(0, elementStart.x + deltaX),
      y: Math.max(0, elementStart.y + deltaY),
    };

    // Ensure the window doesn't go off-screen
    const maxX = window.innerWidth - 200; // Minimum visible width
    const maxY = window.innerHeight - 100; // Minimum visible height
    
    newPosition.x = Math.min(newPosition.x, maxX);
    newPosition.y = Math.min(newPosition.y, maxY);

    onDrag?.(newPosition);
  }, [isDragging, dragStart, elementStart, onDrag]);

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      onDragEnd?.();
    }
  }, [isDragging, onDragEnd]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'move';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return {
    isDragging,
    dragProps: {
      onMouseDown: handleMouseDown,
    },
    ref: elementRef,
  };
}
