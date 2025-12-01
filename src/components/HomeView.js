import React from 'react';
import { Users } from 'lucide-react';

const API_BASE = 'http://localhost:8000';

function HomeView({ roomId, setRoomId, setView }) {
  const createRoom = async () => {
    try {
      const response = await fetch(`${API_BASE}/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      setRoomId(data.roomId);
      setView('room');
    } catch (error) {
      alert('Failed to create room. Make sure the backend is running.');
    }
  };

  const joinRoom = () => {
    if (roomId.trim()) {
      setView('room');
    }
  };

  return (
    <div className="min-h-screen bg-indigo-900 flex items-center justify-center p-4">
      <div className="bg-indigo-800 bg-opacity-60 rounded-2xl p-8 max-w-md w-full border border-indigo-600 shadow-2xl">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-indigo-700 bg-opacity-50 p-4 rounded-full">
            <Users className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Pair Programming
        </h1>
        <p className="text-indigo-200 text-center mb-8">
          Code together in real-time with AI-powered suggestions
        </p>

        <div className="space-y-4">
          <button
            onClick={createRoom}
            className="w-full bg-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:bg-purple-700 hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Create New Room
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-indigo-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-indigo-800 text-indigo-300">or</span>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Enter room ID"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && joinRoom()}
              className="w-full bg-indigo-900 bg-opacity-50 border border-indigo-600 text-white placeholder-indigo-400 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={joinRoom}
              disabled={!roomId.trim()}
              className="w-full bg-indigo-700 bg-opacity-50 border border-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              Join Room
            </button>
          </div>
        </div>

        <div className="mt-8 text-center text-indigo-300 text-sm">
          <p>No authentication required • WebSocket powered</p>
        </div>
      </div>
    </div>
  );
}

export default HomeView;