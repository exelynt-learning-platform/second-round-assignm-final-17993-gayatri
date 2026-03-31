import React from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { clearChat } from '../store/chatSlice';
import { Bot, RefreshCcw } from 'lucide-react';

const Header = () => {
  const dispatch = useDispatch();
  const { conversations, currentConversationId } = useSelector((state) => state.chat);
  const currentConv = conversations.find(c => c.id === currentConversationId);

  const handleClear = () => {
    if (window.confirm('Clear conversation history?')) {
      dispatch(clearChat());
    }
  };  

  return (
    <header className="flex items-center justify-between border-b border-white/5 bg-slate-900/40 px-8 py-5 backdrop-blur-3xl z-20">
      <div className="flex items-center gap-5">
        <motion.div 
          animate={{ 
            boxShadow: [
              "0 0 0px rgba(99, 102, 241, 0)",
              "0 0 15px rgba(99, 102, 241, 0.4)",
              "0 0 0px rgba(99, 102, 241, 0)"
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/30 shadow-inner group overflow-hidden"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Bot size={30} className="text-indigo-400 group-hover:text-indigo-300 transition-colors" />
          </motion.div>
        </motion.div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            {currentConv?.title || 'Nexus Intelligence'}
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Protocol v4.2 Active
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClear} 
          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 border border-white/5 transition-all hover:text-indigo-400" 
          title="Clear Chat"
        >
          <RefreshCcw size={20} />
        </motion.button>
      </div>
    </header>
  );
};

export default Header;
