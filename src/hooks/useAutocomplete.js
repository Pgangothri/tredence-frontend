const API_BASE = 'http://localhost:8000';

export function useAutocomplete(setSuggestion) {
  const fetchAutocomplete = async (currentCode, cursorPos) => {
    try {
      const response = await fetch(`${API_BASE}/autocomplete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: currentCode,
          cursorPosition: cursorPos,
          language: 'python'
        })
      });
      const data = await response.json();
      setSuggestion(data.suggestion);
      
      // Clear suggestion after 5 seconds
      setTimeout(() => setSuggestion(''), 5000);
    } catch (error) {
      console.error('Autocomplete error:', error);
    }
  };

  return { fetchAutocomplete };
}
