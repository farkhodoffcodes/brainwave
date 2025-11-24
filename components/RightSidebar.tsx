import React, { useState } from 'react';
import { 
  Share2, 
  ChevronRight, 
  Play, 
  Clock, 
  MoreHorizontal,
  Eye,
  Minimize2,
  RefreshCw,
  Zap,
  LayoutTemplate,
  Palette,
  Droplet,
  Move,
  Layers,
  Activity,
  Wind,
  Aperture,
  Users,
  Swords,
  Sparkles
} from 'lucide-react';

interface RightSidebarProps {
  activeTab: 'design' | 'animation';
  onTabChange: (tab: 'design' | 'animation') => void;
}

const RightSidebar: React.FC<RightSidebarProps> = ({ activeTab, onTabChange }) => {
  const [motionBlur, setMotionBlur] = useState(true);
  const [selectedColor, setSelectedColor] = useState('#10B981'); // Emerald green for the character
  const [selectedAnimation, setSelectedAnimation] = useState('Idle');

  return (
    <div className="w-80 bg-white h-full flex flex-col border-l border-gray-200 shadow-sm z-20 transition-all duration-300">
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b border-gray-100">
        <div className="flex -space-x-2">
            <img src="https://img.freepik.com/free-psd/3d-illustration-person-with-sunglasses_23-2149436188.jpg" alt="User 1" className="w-8 h-8 rounded-full border-2 border-white ring-1 ring-gray-100 object-cover" />
            <img src="https://img.freepik.com/free-psd/3d-illustration-person-with-pink-hair_23-2149436186.jpg" alt="User 2" className="w-8 h-8 rounded-full border-2 border-white ring-1 ring-gray-100 object-cover" />
            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500 ring-1 ring-gray-100">+2</div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-black/20 hover:scale-105 active:scale-95">
            Share <Share2 size={12} />
        </button>
      </div>

      {/* Tabs */}
      <div className="p-4 pb-0">
        <div className="bg-gray-100 p-1 rounded-xl flex mb-6">
          <button 
            onClick={() => onTabChange('design')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${activeTab === 'design' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Design
          </button>
          <button 
            onClick={() => onTabChange('animation')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${activeTab === 'animation' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Animation
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pt-0 space-y-6 scrollbar-hide">
        {activeTab === 'design' ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                 {/* Color Palette */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-gray-900 flex items-center gap-2"><Palette size={14} /> Base Color</span>
                        <div className="w-6 h-6 rounded-full border border-gray-200 shadow-sm" style={{backgroundColor: selectedColor}}></div>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                        {['#EF4444', '#F97316', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#6366F1', '#14B8A6', '#84CC16', '#000000', '#FFFFFF'].map((color) => (
                            <button 
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${selectedColor === color ? 'border-gray-900 scale-110' : 'border-transparent'}`}
                                style={{backgroundColor: color, boxShadow: '0 2px 5px rgba(0,0,0,0.05)'}}
                            />
                        ))}
                    </div>
                </div>

                {/* Materials */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-gray-900 flex items-center gap-2"><Layers size={14} /> Material Type</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 cursor-pointer hover:border-gray-900 transition-colors group">
                            <div className="w-full h-20 rounded-lg bg-gradient-to-br from-[#7fa15f] to-[#5a7d3a] mb-2 relative overflow-hidden">
                                <div className="absolute inset-0 bg-white/20 skew-x-12 group-hover:skew-x-0 transition-transform"></div>
                            </div>
                            <span className="text-xs font-semibold text-gray-700 block text-center">Matte</span>
                        </div>
                         <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 cursor-pointer hover:border-gray-900 transition-colors group">
                            <div className="w-full h-20 rounded-lg bg-gradient-to-br from-gray-700 to-gray-900 mb-2 relative overflow-hidden shadow-inner">
                                <div className="absolute top-0 right-0 w-10 h-10 bg-white/30 blur-xl rounded-full"></div>
                                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent"></div>
                            </div>
                            <span className="text-xs font-semibold text-gray-700 block text-center">Metallic</span>
                        </div>
                    </div>
                </div>

                {/* Transform */}
                <div>
                     <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-gray-900 flex items-center gap-2"><Move size={14} /> Properties</span>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500">Scale</span>
                            <div className="flex items-center gap-3">
                                <input type="range" className="w-24 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black" />
                                <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-700 w-10 text-center">1.0</span>
                            </div>
                        </div>
                         <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500">Rotation</span>
                            <div className="flex items-center gap-3">
                                <input type="range" className="w-24 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black" defaultValue={60} />
                                <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-700 w-10 text-center">60°</span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500">Metallic</span>
                            <div className="flex items-center gap-3">
                                <input type="range" className="w-24 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black" defaultValue={20} />
                                <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-700 w-10 text-center">0.2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                {/* State Machine */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-gray-900 flex items-center gap-2"><Activity size={14} /> Character State</span>
                        <div className="flex gap-1">
                             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                             <span className="text-[10px] text-green-600 font-bold uppercase">Live</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        {['Idle', 'Walk', 'Run', 'Attack', 'Jump', 'Die'].map((action) => (
                            <button 
                                key={action} 
                                onClick={() => setSelectedAnimation(action)}
                                className={`flex items-center gap-2 px-3 py-3 rounded-xl border transition-all ${selectedAnimation === action ? 'bg-black text-white border-black shadow-lg shadow-black/20' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
                            >
                                <div className={`w-2 h-2 rounded-full ${selectedAnimation === action ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                                <span className="text-xs font-bold">{action}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Animation Settings */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <span className="text-xs font-bold text-gray-900 flex items-center gap-2"><Wind size={14} /> Motion Blur</span>
                        <button 
                            onClick={() => setMotionBlur(!motionBlur)}
                            className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${motionBlur ? 'bg-black' : 'bg-gray-200'}`}
                        >
                            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${motionBlur ? 'translate-x-4' : 'translate-x-0'}`}></div>
                        </button>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-900 flex items-center gap-2"><Clock size={14} /> Playback Speed</span>
                            <span className="text-xs font-bold text-gray-500">1.0x</span>
                        </div>
                        <input type="range" min="0.5" max="2" step="0.1" defaultValue="1" className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black" />
                    </div>
                </div>

                {/* VFX */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-gray-900 flex items-center gap-2"><Sparkles size={14} /> Particle VFX</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {['Fire', 'Frost', 'Shock', 'Heal', 'Dark', 'Light'].map((vfx, idx) => (
                            <div key={vfx} className="aspect-square bg-white rounded-xl border border-gray-200 hover:border-black transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group hover:shadow-md">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                     {idx % 2 === 0 ? <Zap size={14} className="text-yellow-500" /> : <Droplet size={14} className="text-blue-500" />}
                                </div>
                                <span className="text-[10px] font-bold text-gray-400 group-hover:text-gray-900">{vfx}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default RightSidebar;