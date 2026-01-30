
import React, { useState } from 'react';
import SectionLabel from '../components/SectionLabel';
import { GoogleGenAI } from '@google/genai';
import { MessageSquare, Image, Video, Mic, Loader2, Send, Activity } from 'lucide-react';

const AiHubPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'image' | 'video' | 'voice'>('chat');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model', text: string, sources?: any[] }[]>([]);

  const handleChat = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    const userMsg = prompt;
    setPrompt('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);

    try {
      // Corrected: Initializing GoogleGenAI with process.env.API_KEY directly as per guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'You are Gymix Elite AI, a high-performance fitness consultant. Provide powerful, science-backed, and direct advice on strength, nutrition, and recovery.',
          tools: [{ googleSearch: {} }]
        }
      });
      const text = response.text || "Energy sync failed. Try again.";
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      setChatHistory(prev => [...prev, { role: 'model', text, sources }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'model', text: 'Error connecting to the Gymix intelligence node.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <SectionLabel text="Gymix AI Hub" className="justify-center" />
          <h1 className="text-6xl font-black uppercase mb-6">Performance Intelligence</h1>
          <p className="text-xl text-gray-400">Leverage Gymix proprietary AI nodes to optimize your physical evolution.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Tab Interface */}
          <div className="flex flex-wrap gap-4 justify-center mb-10 p-2 bg-[#1A1A1A] rounded-3xl border border-white/5">
            {[
              { id: 'chat', label: 'Performance Advisor', icon: MessageSquare },
              { id: 'image', label: 'Metric Visualization', icon: Image },
              { id: 'video', label: 'Form Analysis', icon: Video },
              { id: 'voice', label: 'Live Training', icon: Mic },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all ${
                  activeTab === tab.id 
                    ? 'bg-[#F97316] text-black shadow-[0_0_20px_rgba(249,115,22,0.3)]' 
                    : 'text-white hover:bg-white/5'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-[#141414] border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl min-h-[600px] flex flex-col relative">
            <div className="flex-grow p-10 overflow-y-auto space-y-8 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
              {chatHistory.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 opacity-30">
                  <div className="w-24 h-24 rounded-full bg-[#F97316]/10 flex items-center justify-center mb-6">
                    <Activity size={40} className="text-[#F97316]" />
                  </div>
                  <p className="text-white font-black uppercase tracking-widest text-xs">Awaiting performance telemetry...</p>
                </div>
              )}
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-6 rounded-[2rem] ${
                    msg.role === 'user' 
                      ? 'bg-[#F97316] text-black font-black rounded-tr-none' 
                      : 'bg-[#1A1A1A] text-white border border-white/10 rounded-tl-none shadow-2xl'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                        {msg.sources.map((s, si) => (
                          <a key={si} href={s.web?.uri || '#'} target="_blank" className="text-[10px] font-black uppercase text-[#F97316] hover:underline">
                            {s.web?.title || 'Data Source'}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#1A1A1A] p-6 rounded-full border border-white/10 shadow-lg">
                    <Loader2 className="animate-spin text-[#F97316]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-8 bg-[#1A1A1A] border-t border-white/5">
              <div className="relative max-w-4xl mx-auto">
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                  placeholder="Request training data, macro splits, or workout logic..."
                  className="w-full bg-[#0D0D0D] border border-white/10 rounded-2xl py-6 px-10 pr-20 focus:border-[#F97316] outline-none transition-all font-bold text-white"
                />
                <button 
                  onClick={handleChat}
                  disabled={loading || !prompt.trim()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#F97316] text-black p-4 rounded-xl disabled:opacity-50 hover:scale-110 transition-all shadow-xl"
                >
                  <Send size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiHubPage;
