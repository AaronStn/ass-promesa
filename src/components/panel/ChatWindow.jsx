import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Image } from 'lucide-react';

const ChatWindow = ({ messages, selectedChat }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedChat]);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderMessageContent = (message) => {
    if (message.type === 'image' && message.image) {
      return (
        <div className="space-y-2">
          <img
            src={message.image}
            alt="Mensaje adjunto"
            className="max-w-xs max-h-48 rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => {
              // Abrir imagen en modal si se desea
              const newWindow = window.open();
              newWindow.document.write(`<img src="${message.image}" style="width:100%;height:100%;" />`);
            }}
          />
          {message.text && <p className="text-sm">{message.text}</p>}
        </div>
      );
    }
    return <p>{message.text}</p>;
  };

  if (!selectedChat) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Image className="w-16 h-16 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">Selecciona un chat para ver la conversación</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/20">
      <AnimatePresence>
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl relative ${
              message.sender === 'user' 
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                : 'bg-slate-700 text-white'
            }`}>
              {renderMessageContent(message)}
              <div className="flex items-center justify-end space-x-1 mt-1">
                <span className="text-xs opacity-75">{message.timestamp}</span>
                {message.sender === 'user' && (
                  <CheckCircle className={`w-3 h-3 ${message.read ? 'text-green-300' : 'text-slate-300'}`} />
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatWindow;