import React from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCw,
  MousePointer, 
  MessageSquare, 
  Crop, 
  Play, 
  Undo,
  Redo,
  Download,
  Share
} from 'lucide-react';
import PromptBar from './PromptBar';

interface CanvasProps {
  imageUrl: string;
  isGenerating: boolean;
  onGenerate: (prompt: string) => void;
}

const Canvas: React.FC<CanvasProps> = ({ imageUrl, isGenerating, onGenerate }) => {
  return (
    <div className="flex-1 relative bg-[#f8f9fa] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>

      {/* Top Floating Toolbar */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex items-center gap-1.5 bg-white p-1.5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 z-30">
        <div className="flex items-center gap-1 px-1 border-r border-gray-100 pr-2">
            {[
                { icon: <MousePointer size={16} />, active: true },
                { icon: <RotateCw size={16} />, active: false },
                { icon: <MessageSquare size={16} />, active: false },
                { icon: <Crop size={16} />, active: false },
            ].map((tool, i) => (
                <button key={i} className={`p-2.5 rounded-xl transition-all ${tool.active ? 'bg-black text-white shadow-md' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'}`}>
                    {tool.icon}
                </button>
            ))}
        </div>
        
        <div className="flex items-center gap-2 px-2">
            <button className="flex items-center gap-1.5 text-xs font-bold text-gray-700 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                100% <span className="text-gray-400 text-[10px]">▼</span>
            </button>
        </div>

        <div className="flex items-center gap-1 px-2 border-l border-gray-100 pl-2">
            <button className="p-2.5 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-xl transition-colors">
                <Undo size={16} />
            </button>
            <button className="p-2.5 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-xl transition-colors">
                <Redo size={16} />
            </button>
        </div>

        <button className="bg-gray-900 hover:bg-black text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all ml-2 flex items-center gap-2 shadow-lg shadow-gray-200">
            Export <Download size={12} />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="w-full h-full flex items-center justify-center p-12 pb-32">
         {/* The 3D Object / Image */}
         <div className="relative w-full max-w-lg aspect-[4/5] transition-all duration-500 animate-float">
            {isGenerating ? (
               <div className="w-full h-full rounded-[32px] bg-white/50 backdrop-blur-sm border border-white shadow-2xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent animate-pulse"></div>
                    <div className="flex flex-col items-center gap-6 z-10">
                        <div className="relative">
                            <div className="w-16 h-16 border-4 border-gray-100 border-t-black rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-8 h-8 bg-gray-100 rounded-full animate-ping opacity-20"></div>
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="text-gray-900 font-bold text-lg">Creating Magic...</p>
                            <p className="text-gray-400 text-sm mt-1">Generating 3D assets</p>
                        </div>
                    </div>
               </div>
            ) : (
                <div className="relative group w-full h-full perspective-1000">
                    {/* Shadow simulation */}
                    <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-48 h-12 bg-black/10 blur-2xl rounded-[100%] transition-all duration-700 group-hover:w-56 group-hover:bg-black/15"></div>
                    
                    <img 
                        src={imageUrl} 
                        alt="3D Character" 
                        className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-[1.03]" 
                        style={{ 
                            filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.15))',
                            maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)'
                        }}
                    />
                    
                    {/* Interactive overlay hints */}
                    <div className="absolute top-1/2 right-0 transform translate-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <div className="bg-white/80 backdrop-blur p-2 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform">
                            <RotateCw size={20} className="text-gray-700" />
                        </div>
                    </div>
                </div>
            )}
         </div>
      </div>

      <PromptBar onGenerate={onGenerate} isGenerating={isGenerating} />
    </div>
  );
};

export default Canvas;