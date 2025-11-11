import { useEffect, useRef, useState, useCallback } from 'react';
import { PlayerMoveEvent } from '../types/player';

const WS_URL = 'ws://localhost:3000';
const RECONNECT_INTERVAL = 3000;

export const useWebSocket = () => {
  const wsRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const shouldReconnectRef = useRef(true);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN || wsRef.current?.readyState === WebSocket.CONNECTING) {
      console.log('WebSocket already connecting/connected, skipping');
      return;
    }

    try {
      const ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
        }
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);

        // Only set to null if this is the current WebSocket
        if (wsRef.current === ws) {
          wsRef.current = null;
        }

        // Only reconnect if we should (not if cleanup called close)
        if (shouldReconnectRef.current) {
          reconnectTimeoutRef.current = window.setTimeout(() => {
            console.log('Attempting to reconnect...');
            connect();
          }, RECONNECT_INTERVAL);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      wsRef.current = ws;
      console.log('WebSocket reference set:', !!wsRef.current);
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
    }
  }, []);

  useEffect(() => {
    shouldReconnectRef.current = true;
    connect();

    return () => {
      console.log('Cleanup: stopping reconnection');
      shouldReconnectRef.current = false;
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  const sendPlayerMove = useCallback((event: PlayerMoveEvent) => {
    const ws = wsRef.current;
    console.log('sendPlayerMove called:', {
      hasWs: !!ws,
      readyState: ws?.readyState,
      isOpen: ws?.readyState === WebSocket.OPEN
    });

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'PLAYER_MOVE',
        data: event
      }));
      console.log('Sent player move:', event);
    } else {
      console.warn('WebSocket is not connected. Cannot send player move.', {
        hasWs: !!ws,
        readyState: ws?.readyState,
        CONNECTING: WebSocket.CONNECTING,
        OPEN: WebSocket.OPEN,
        CLOSING: WebSocket.CLOSING,
        CLOSED: WebSocket.CLOSED
      });
    }
  }, []);

  return { isConnected, sendPlayerMove };
};
