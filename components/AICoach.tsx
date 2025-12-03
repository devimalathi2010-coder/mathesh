import React, { useState, useEffect, useRef } from 'react';
import { Message, UserProfile } from '../types';
import { initializeChat, sendMessageToAi } from '../services/geminiService';
import { Button } from './Button';
import { Send, Bot, User as UserIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AICoachProps {
  user: UserProfile;
}

export const AICoach: React.FC<AICoachProps> = ({ user }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Hi ${user.name}! I'm FitGenius. I see your goal is to **${user.goal}**. How can I help you today? Need a workout plan or nutrition advice?`,
      timestamp: Date.now(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initializeChat(user);
      initialized.current = true;
    }
  }, [user]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToAi(userMsg.text);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] md:h-[calc(100vh-4rem)] max-w-3xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center shrink-0
              ${msg.role === 'user' ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-800 text-emerald-500'}
            `}>
              {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
            </div>
            <div className={`
              max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm
              ${msg.role === 'user' 
                ? 'bg-emerald-500 text-zinc-950 rounded-tr-none' 
                : 'bg-zinc-800 text-zinc-100 rounded-tl-none border border-zinc-700'}
            `}>
               {/* Markdown Rendering for AI responses */}
               <ReactMarkdown 
                 components={{
                   strong: ({node, ...props}) => <span className="font-bold" {...props} />,
                   ul: ({node, ...props}) => <ul className="list-disc list-inside mt-2 space-y-1" {...props} />,
                   ol: ({node, ...props}) => <ol className="list-decimal list-inside mt-2 space-y-1" {...props} />,
                   li: ({node, ...props}) => <li className="ml-2" {...props} />,
                 }}
               >
                 {msg.text}
               </ReactMarkdown>
               <div className={`text-[10px] mt-2 opacity-50 ${msg.role === 'user' ? 'text-zinc-900' : 'text-zinc-400'}`}>
                 {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
               </div>
            </div>
          </div>
        ))}
        {isLoading && (
           <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
               <Bot size={16} className="text-emerald-500 animate-pulse" />
             </div>
             <div className="bg-zinc-800 p-4 rounded-2xl rounded-tl-none border border-zinc-700 flex items-center gap-2">
               <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
               <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
               <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-zinc-950/80 backdrop-blur-md border-t border-zinc-800">
        <div className="relative flex items-end gap-2 max-w-3xl mx-auto">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your coach anything..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl pl-4 pr-12 py-3.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 resize-none h-14 max-h-32 text-sm text-zinc-100 placeholder-zinc-500"
            style={{ minHeight: '56px' }}
          />
          <button 
            onClick={handleSend}
            disabled={!inputText.trim() || isLoading}
            className="absolute right-2 bottom-2 p-2 bg-emerald-500 text-zinc-950 rounded-xl hover:bg-emerald-400 disabled:opacity-0 disabled:pointer-events-none transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
