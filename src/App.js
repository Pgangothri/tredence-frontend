// App.js
import React, { useState, useEffect } from 'react';
import HomeView from './components/HomeView';
import RoomView from './components/RoomView';
import './output.css';

function App() {
  const [view, setView] = useState('home');
  const [roomId, setRoomId] = useState('');

  // Check for room ID in URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room');
    if (roomParam) {
      setRoomId(roomParam);
      setView('room');
    }
  }, []);

  return (
    <>
      {view === 'home' ? (
        <HomeView 
          roomId={roomId}
          setRoomId={setRoomId}
          setView={setView}
        />
      ) : (
        <RoomView 
          roomId={roomId}
          setView={setView}
        />
      )}
    </>
  );
}

export default App;