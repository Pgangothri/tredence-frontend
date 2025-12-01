import React, { useRef } from 'react';
import { Zap } from 'lucide-react';

function CodeEditor({ code, suggestion, onCodeChange, onCursorMove }) {
  const editorRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const handleChange = (e) => {
    const newCode = e.target.value;
    onCodeChange(newCode);

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set new timeout for autocomplete
    typingTimeoutRef.current = setTimeout(() => {
      onCursorMove(newCode, e.target.selectionStart);
    }, 600);
  };

  return (
    <div className="flex-1 p-6">
      <div className="h-full bg-gray-800 rounded-xl border border-gray-700 overflow-hidden flex flex-col">
        {suggestion && (
          <div className="bg-yellow-900 bg-opacity-30 border-b border-yellow-700 px-4 py-2 flex items-center space-x-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm">AI Suggestion: {suggestion}</span>
          </div>
        )}
        
        <textarea
          ref={editorRef}
          value={code}
          onChange={handleChange}
          className="flex-1 w-full bg-transparent text-gray-100 font-mono text-sm p-6 focus:outline-none resize-none"
          placeholder="Start coding..."
          spellCheck="false"
        />
      </div>
    </div>
  );
}

export default CodeEditor;