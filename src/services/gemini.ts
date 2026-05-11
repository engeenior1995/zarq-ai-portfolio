// This service now communicates with the backend API instead of calling Gemini directly
// The backend handles all Gemini API calls securely

const API_BASE_URL = import.meta.env.VITE_API_URL || (
  typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? 'http://localhost:5000'
    : ''
);

export async function askResumeAgent(userMessage: string, history: any[] = []) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: userMessage,
        history: history,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return error.error || "I'm experiencing a neural sync interruption. Please try again.";
    }

    const data = await response.json();
    return data.response || "I was unable to generate a coherent response. Neural link unstable.";
  } catch (error) {
    console.error("Chat API Error:", error);
    return "I'm experiencing a connection issue. Please check that the backend server is running.";
  }
}
