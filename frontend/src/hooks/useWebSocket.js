import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const BACKEND_WS_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"; // Replace with your Flask machine's IP during network hardware testing

export const useWebSocket = () => {
  const [liveData, setLiveData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // 1. Establish background link with our Flask-SocketIO instance
    const socket = io(BACKEND_WS_URL, {
      transports: ['websocket', 'polling']
    });

    socket.on('connect', () => {
      console.log('Successfully connected to Vayu.AI real-time telemetry stream.');
      setIsConnected(true);
    });

    // 2. Intercept incoming streams routed from your ESP32 via backend/app/routes/sensors.py
    socket.on('live_emission_update', (payload) => {
      setLiveData(payload);
    });

    socket.on('disconnect', () => {
      console.log('Real-time telemetry stream link lost.');
      setIsConnected(false);
    });

    // 3. Clean up the socket connection when the user leaves the Live Dashboard view
    return () => {
      socket.disconnect();
    };
  }, []);

  return { liveData, isConnected };
};