import { useEffect, useRef, useState } from 'react';

const WS_BASE = 'ws://localhost:8000';

export function useWebSocket(roomId, setCode) {
  const [connected, setConnected] = useState(false);
  const [userCount, setUserCount] = useState(0);
  const wsRef = useRef(null);
  const isRemoteUpdateRef = useRef(false);

  useEffect(() => {
    if (!roomId) return;

    const ws = new WebSocket(`${WS_BASE}/ws/${roomId}`);
    
    ws.onopen = () => {
      setConnected(true);
      console.log('WebSocket connected');
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'code_update') {
        isRemoteUpdateRef.current = true;
        setCode(data.code);
        setTimeout(() => {
          isRemoteUpdateRef.current = false;
        }, 100);
      } else if (data.type === 'user_count') {
        setUserCount(data.count);
      }
    };

    ws.onclose = () => {
      setConnected(false);
      console.log('WebSocket disconnected');
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setConnected(false);
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, [roomId, setCode]);

  const sendCode = (code) => {
    if (!isRemoteUpdateRef.current && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'code_update',
        code: code
      }));
    }
  };

  return { connected, userCount, sendCode };
}