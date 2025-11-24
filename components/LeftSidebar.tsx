import React from 'react';
import { 
  Box, 
  Camera, 
  Eye, 
  EyeOff, 
  Globe, 
  Grid, 
  Layers, 
  Lightbulb, 
  Lock, 
  Search, 
  MoreHorizontal,
  Shapes,
  Image as ImageIcon,
  User,
  Shirt,
  Smile,
  Component,
  Gamepad2,
  Backpack,
  Glasses
} from 'lucide-react';
import { SceneItem } from '../types';

interface LeftSidebarProps {
  items: SceneItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  activeTab: 'scene' | 'assets';
  onTabChange: (tab: 'scene' | 'assets') => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({ 
  items, 
  selectedId, 
  onSelect,
  activeTab,
  onTabChange
}) => {
  
  const getIcon = (type: SceneItem['type']) => {
    switch (type) {
      case 'camera': return <Camera size={16} />;
      case 'light': return <Lightbulb size={16} />;
      case 'background': return <Globe size={16} />;
      case 'object': return <Box size={16} />;
      default: return <Grid size={16} />;
    }
  };

  return (
    <div className="w-80 bg-white h-full flex flex-col border-r border-gray-200 shadow-sm z-20 transition-all duration-300">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-black/20">
                <Gamepad2 size={20} />
            </div>
            <div>
                <h1 className="text-sm font-bold text-gray-900">Hero Character</h1>
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Game Asset Gen 2</p>
            </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-50 rounded-lg">
            <Layers size={18} />
        </button>
      </div>

      {/* Tabs */}
      <div className="p-3">
        <div className="bg-gray-100 p-1 rounded-xl flex">
          <button 
            onClick={() => onTabChange('scene')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${activeTab === 'scene' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Scene Tree
          </button>
          <button 
            onClick={() => onTabChange('assets')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${activeTab === 'assets' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Assets Library
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto relative scrollbar-hide">
        {activeTab === 'scene' ? (
            <div className="px-2 py-2 space-y-0.5">
                {items.map((item) => (
                <div key={item.id} className="relative group">
                    <div 
                        onClick={() => onSelect(item.id)}
                        className={`flex items-center justify-between px-3 py-3 rounded-lg cursor-pointer transition-all border border-transparent ${selectedId === item.id ? 'bg-gray-50 border-gray-200 shadow-sm' : 'hover:bg-gray-50'}`}
                    >
                        <div className="flex items-center gap-3">
                            <span className={`${selectedId === item.id ? 'text-black' : 'text-gray-400'}`}>{getIcon(item.type)}</span>
                            <span className={`text-sm font-medium ${selectedId === item.id ? 'text-gray-900' : 'text-gray-500'}`}>{item.name}</span>
                        </div>
                        <div className={`flex items-center gap-2 ${selectedId === item.id || item.isLocked ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}>
                            {item.isLocked && <Lock size={14} className="text-gray-300" />}
                            {!item.isLocked && (item.isVisible ? <Eye size={14} className="text-gray-400 hover:text-gray-900" /> : <EyeOff size={14} className="text-gray-400 hover:text-gray-900" />)}
                            {selectedId === item.id && <MoreHorizontal size={14} className="text-gray-400 hover:text-gray-900" />}
                        </div>
                    </div>

                    {/* Variations Popover Simulation */}
                    {item.hasVariations && selectedId === item.id && (
                        <div className="absolute left-full top-0 ml-4 w-64 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-white/50 z-50 animate-in fade-in slide-in-from-left-4 duration-300">
                            <div className="flex justify-between items-center mb-3 px-1">
                                <span className="text-xs font-bold text-gray-800">Skin Variations</span>
                                <span className="text-[10px] text-gray-500 font-bold bg-gray-100 px-2 py-1 rounded-full">2/4</span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="aspect-square bg-gray-50 rounded-xl p-1 border border-gray-100 cursor-pointer hover:border-gray-900 transition-colors group/var shadow-sm">
                                    <img src="https://img.freepik.com/free-psd/3d-render-avatar-character_23-2150611765.jpg" alt="Var 1" className="w-full h-full object-cover rounded-lg group-hover/var:scale-105 transition-transform" />
                                </div>
                                <div className="aspect-square bg-gray-50 rounded-xl p-1 border-2 border-black cursor-pointer ring-2 ring-black/10 shadow-md">
                                    <img src="https://img.freepik.com/free-psd/3d-render-avatar-character_23-2150611734.jpg" alt="Var 2" className="w-full h-full object-cover rounded-lg" />
                                </div>
                                <div className="aspect-square bg-gray-50 rounded-xl p-1 border border-gray-100 cursor-pointer hover:border-gray-900 transition-colors group/var shadow-sm">
                                    <img src="https://img.freepik.com/free-psd/3d-render-avatar-character_23-2150611707.jpg" alt="Var 3" className="w-full h-full object-cover rounded-lg group-hover/var:scale-105 transition-transform" />
                                </div>
                                <div className="aspect-square bg-gray-50 rounded-xl p-1 border border-gray-100 cursor-pointer hover:border-gray-900 transition-colors group/var shadow-sm">
                                    <img src="https://img.freepik.com/free-psd/3d-render-avatar-character_23-2150611746.jpg" alt="Var 4" className="w-full h-full object-cover rounded-lg group-hover/var:scale-105 transition-transform" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                ))}
            </div>
        ) : (
            <div className="px-4 py-2 space-y-6 animate-in fade-in duration-300">
                {/* Character Parts */}
                <div>
                    <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Smile size={14} className="text-gray-900" /> Face Shape
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                        {['Head 1', 'Head 2', 'Head 3', 'Head 4', 'Head 5', 'Head 6'].map((shape, i) => (
                            <div key={i} className="aspect-square bg-white rounded-xl border border-gray-200 hover:border-black hover:shadow-md transition-all cursor-pointer flex items-center justify-center overflow-hidden group">
                                <div className="w-full h-full bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                                    <img src={`https://picsum.photos/seed/face${i}/100/100`} className="w-full h-full object-cover opacity-90 mix-blend-multiply hover:opacity-100 hover:scale-110 transition-all duration-300" alt={shape} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Shirt size={14} className="text-gray-900" /> Wearables
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                         {['Cyber', 'Mage', 'Casual', 'Armor'].map((prop, i) => (
                            <div key={prop} className="aspect-[4/3] bg-white rounded-xl border border-gray-200 hover:border-black hover:shadow-md transition-all cursor-pointer overflow-hidden relative group">
                                <img src={`https://picsum.photos/seed/outfit${i}/100/80`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={prop} />
                                <div className="absolute bottom-1 left-2 text-[10px] font-bold text-white bg-black/40 backdrop-blur-md px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {prop}
                                </div>
                            </div>
                         ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Backpack size={14} className="text-gray-900" /> Inventory
                    </h3>
                    <div className="grid grid-cols-4 gap-2">
                         {[1,2,3,4,5,6,7,8].map((item) => (
                             <div key={item} className="aspect-square bg-gray-50 rounded-xl border border-gray-200 hover:border-black transition-all flex items-center justify-center cursor-pointer hover:bg-white hover:shadow-sm">
                                 <div className="w-5 h-5 rounded-md bg-gray-200 border border-gray-300"></div>
                             </div>
                         ))}
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* Footer Search */}
      <div className="p-4 border-t border-gray-100 bg-white">
        <div className="relative group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-gray-900 transition-colors" size={16} />
            <input 
                type="text" 
                placeholder="Search assets..." 
                className="w-full pl-9 pr-12 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black/5 focus:bg-white focus:border-gray-300 transition-all placeholder:text-gray-400"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1 opacity-50">
                <span className="bg-white text-gray-500 px-1.5 py-0.5 rounded text-[10px] border border-gray-200 font-bold shadow-sm">⌘K</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;