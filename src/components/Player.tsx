import { useRef, useEffect, useCallback } from 'react';
import { Box } from '@mui/material';
import { Player as PlayerType } from '../types/player';

interface PlayerProps {
  player: PlayerType;
  onMove: (id: string, x: number, y: number) => void;
}

const PLAYER_SIZE = 40; // pixels

export const Player = ({ player, onMove }: PlayerProps) => {
  const isDraggingRef = useRef(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current) return;

    const fieldElement = document.getElementById('soccer-field');
    if (!fieldElement) return;

    const rect = fieldElement.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));

    onMove(player.id, clampedX, clampedY);
  }, [player.id, onMove]);

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;
  };

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDraggingRef.current) return;

    const touch = e.touches[0];
    const fieldElement = document.getElementById('soccer-field');
    if (!fieldElement) return;

    const rect = fieldElement.getBoundingClientRect();
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;

    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));

    onMove(player.id, clampedX, clampedY);
  }, [player.id, onMove]);

  const handleTouchEnd = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd])

  return (
    <Box
      sx={{
        position: 'absolute',
        left: `${player.x}%`,
        top: `${player.y}%`,
        transform: 'translate(-50%, -50%)',
        width: PLAYER_SIZE,
        height: PLAYER_SIZE,
        borderRadius: '50%',
        backgroundColor: player.team === 'red' ? '#f44336' : '#2196f3',
        border: '3px solid white',
        cursor: 'grab',
        touchAction: 'none',
        userSelect: 'none',
        zIndex: 10,
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        '&:active': {
          cursor: 'grabbing',
          transform: 'translate(-50%, -50%) scale(1.1)',
        },
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    />
  );
};
