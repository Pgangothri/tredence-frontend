import React from 'react';

function RoomFooter() {
  return (
    <div className="bg-gray-800 border-t border-gray-700 px-6 py-3">
      <div className="flex items-center justify-between text-sm text-gray-400">
        <div>Python • Real-time collaboration</div>
        <div>FastAPI + WebSockets + React</div>
      </div>
    </div>
  );
}

export default RoomFooter;