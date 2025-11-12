import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Paperclip, Smile } from 'lucide-react';

const MessageInput = ({ onSendMessage, showEmojiPicker, onToggleEmojiPicker }) => {
  const [message, setMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const handleSendMessage = () => {
    if (message.trim() || selectedImage) {
      onSendMessage(message, selectedImage ? 'image' : 'text', selectedImage);
      setMessage('');
      setSelectedImage(null);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const emojis = ['😀', '😂', '😍', '🥰', '😎', '🤩', '🥳', '😭', '😡', '🤯', '🥶', '😱', '👻', '👍', '👎', '👏', '🙌', '👌', '🙏', '🤝'];

  return (
    <div className="p-4 border-t border-slate-700/50 bg-slate-800/30">
      {/* Selector de emojis */}
      {showEmojiPicker && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="mb-3 p-3 bg-slate-700 rounded-lg grid grid-cols-10 gap-1"
        >
          {emojis.map((emoji, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMessage(prev => prev + emoji)}
              className="text-lg hover:bg-slate-600 rounded p-1"
            >
              {emoji}
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Input de imagen */}
      {selectedImage && (
        <div className="mb-3 p-2 bg-slate-700 rounded-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={selectedImage} alt="Vista previa" className="w-12 h-12 rounded object-cover" />
            <span className="text-sm text-slate-300">Imagen seleccionada</span>
          </div>
          <button
            onClick={() => setSelectedImage(null)}
            className="text-red-400 hover:text-red-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div className="flex items-center space-x-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          onClick={() => document.getElementById('file-input').click()}
        >
          <Paperclip className="w-5 h-5" />
          <input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleEmojiPicker(!showEmojiPicker)}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
        >
          <Smile className="w-5 h-5" />
        </motion.button>
        
        <div className="flex-1 relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe un mensaje..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows="1"
            style={{ minHeight: '40px', maxHeight: '120px' }}
          />
        </div>
        
        <motion.button
          onClick={handleSendMessage}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!message.trim() && !selectedImage}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 text-white p-3 rounded-lg transition-colors"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default MessageInput;