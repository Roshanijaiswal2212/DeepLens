import React, { useState } from 'react';
import { Bot, Search, Paperclip, ArrowUp } from 'lucide-react';
import axios from 'axios';

export default function Promt() {
  const [inputValue, setInputValue] = useState('');
  const [promptHistory, setPromptHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('authToken');

  const sendPrompt = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    if (!token) {
      setPromptHistory((prev) => [
        ...prev,
        { role: 'user', content: trimmed },
        { role: 'assistant', content: '⚠️ Missing authentication token. Please log in.' },
      ]);
      setInputValue('');
      return;
    }

    setInputValue('');
    setLoading(true);

    try {
      const { data } = await axios.post(
        'http://localhost:4002/api/v1/DeepLensAi/Promt',
        { content: trimmed },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      setPromptHistory((prev) => [
        ...prev,
        { role: 'user', content: trimmed },
        { role: 'assistant', content: data.reply || '🤖 No reply received.' },
      ]);
    } catch (error) {
      console.error('❌ API error:', error.message || error);
      setPromptHistory((prev) => [
        ...prev,
        { role: 'user', content: trimmed },
        { role: 'assistant', content: '❌ Something went wrong with the AI response.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = () => {
    sendPrompt();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Logo + Greeting */}
      <div className="flex flex-col items-center -mb-50 z-40">
        <img src="logo.png" alt="DeepLens Logo" className="h-12 mb-2" />
        <h1 className="text-3xl font-serif italic text-white">Hi, I'm DeepLens.</h1>
      </div>

      {/* Gray Section */}
      <div className="w-full pt-4 rounded-lg shadow-lg text-white space-y-2">
        <p className="text-md text-gray-400 text-center">💭 How can I help you today?</p>
      </div>

      {/* Chat Messages */}
      <div className="w-full max-w-4xl flex-1 overflow-y-auto mt-6 mb-4 space-y-4 max-h-[60vh] px-1">
        {promptHistory.map((msg, index) => (
          <div key={index} className={`w-full flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] rounded-xl px-4 py-3 ${
                msg.role === 'user' ? 'bg-black text-white' : 'bg-gray-800 text-blue-300'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      {/* Input & Buttons */}
      <div className="flex flex-col gap-4 w-full max-w-4xl px-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="💬 Message DeepLens"
          className="bg-gray-900 text-white placeholder-gray-400 border border-gray-600 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex flex-wrap gap-2 items-center">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">
            <Bot className="w-4 h-4" />
            DeepThink (PT)
          </button>

          <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 text-sm">
            <Search className="w-4 h-4" />
            Search
          </button>

          <div className="flex items-center gap-2 ml-auto">
            <button className="p-2 bg-gray-700 text-white rounded-full hover:bg-gray-600">
              <Paperclip className="w-4 h-4" />
            </button>
            <button
              onClick={handleSend}
              disabled={loading}
              className={`p-2 rounded-full ${
                loading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}