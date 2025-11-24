import React, { useState } from 'react';
import { 
  Sparkles, 
  Mic, 
  ArrowUp, 
  Plus, 
  ChevronDown 
} from 'lucide-react';

interface PromptBarProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
}

const PromptBar: React.FC<PromptBarProps> = ({ onGenerate, isGenerating }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (inputValue.trim()) {
      onGenerate(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4 z-30">
        <div className="glass-panel rounded-2xl p-2 shadow-2xl shadow-gray-200/50 flex flex-col gap-2">
            
            {/* Input Area */}
            <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your 3D object or scene..." 
                className="w-full bg-transparent border-none text-gray-700 placeholder-gray-400 px-4 py-3 focus:outline-none text-sm font-medium"
                disabled={isGenerating}
            />

            {/* Controls Row */}
            <div className="flex justify-between items-center px-1">
                <div className="flex items-center gap-2">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
                        <Plus size={18} />
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 transition-colors border border-green-100">
                        <Sparkles size={14} />
                        <span className="text-xs font-semibold">Inspiration</span>
                        <ChevronDown size={12} />
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors">
                        Brainwave 2.5 <ChevronDown size={12} />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                        <Mic size={18} />
                    </button>
                    <button 
                        onClick={handleSubmit}
                        disabled={isGenerating || !inputValue.trim()}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isGenerating || !inputValue.trim() ? 'bg-gray-200 text-gray-400' : 'bg-black text-white hover:scale-105'}`}
                    >
                        {isGenerating ? (
                            <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <ArrowUp size={16} />
                        )}
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default PromptBar;