import React, { useState, useEffect, useRef } from 'react';
import RoomHeader from './RoomHeader';
import CodeEditor from './CodeEditor';
import RoomFooter from './RoomFooter';
import { useWebSocket } from '../hooks/useWebsocket';
import { useAutocomplete } from '../hooks/useAutocomplete';

function RoomView({ roomId, setView }) {
  const [code, setCode] = useState('# Start coding here...\n');
  const [suggestion, setSuggestion] = useState('');
  
  const { connected, userCount, sendCode } = useWebSocket(roomId, setCode);
  const { fetchAutocomplete } = useAutocomplete(setSuggestion);

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    sendCode(newCode);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <RoomHeader 
        roomId={roomId}
        connected={connected}
        userCount={userCount}
        setView={setView}
      />
      
      <CodeEditor 
        code={code}
        suggestion={suggestion}
        onCodeChange={handleCodeChange}
        onCursorMove={fetchAutocomplete}
      />
      
      <RoomFooter />
    </div>
  );
}

export default RoomView;