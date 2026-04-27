'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function useSocket() {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!socket) {
      socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000', {
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      });

      socket.on('connect', () => {
        console.log('[v0] Socket connected:', socket?.id);
        setIsConnected(true);
      });

      socket.on('disconnect', () => {
        console.log('[v0] Socket disconnected');
        setIsConnected(false);
      });
    }

    return () => {
      // Keep connection alive across component unmounts
    };
  }, []);

  return { socket, isConnected };
}

export function useSocketEvent(event: string, callback: (data: any) => void) {
  const { socket, isConnected } = useSocket();

  useEffect(() => {
    if (socket && isConnected) {
      socket.on(event, callback);

      return () => {
        socket.off(event, callback);
      };
    }
  }, [socket, isConnected, event, callback]);
}

export function useSocketEmit() {
  const { socket, isConnected } = useSocket();

  return {
    emit: (event: string, data: any) => {
      if (socket && isConnected) {
        socket.emit(event, data);
      }
    },
    isConnected,
  };
}
