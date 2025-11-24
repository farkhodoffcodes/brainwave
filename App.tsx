import React, { useState } from 'react';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import Canvas from './components/Canvas';
import { SceneItem, AppState } from './types';
import { generate3DImage } from './services/geminiService';

// Mock Data
const INITIAL_ITEMS: SceneItem[] = [
  { id: 'cam1', name: 'Main Camera', type: 'camera', isVisible: true, isLocked: false },
  { id: 'dl1', name: 'Sun Light', type: 'light', isVisible: true, isLocked: false },
  { id: 'kl1', name: 'Rim Light', type: 'light', isVisible: true, isLocked: false },
  { id: 'char1', name: 'Hero_Mesh_v2', type: 'object', isVisible: true, isLocked: true, hasVariations: true },
  { id: 'bg2', name: 'Studio_Backdrop', type: 'background', isVisible: true, isLocked: false },
  { id: 'grp1', name: 'Props_Group', type: 'group', isVisible: true, isLocked: false },
];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    // High quality 3D cartoon character (Game Ready Style)
    generatedImage: 'https://img.freepik.com/free-photo/fun-3d-cartoon-illustration-indian-boy-hoodie-wearing-vr-headset_183364-118228.jpg', 
    isGenerating: false,
    prompt: '',
    selectedItemId: 'char1',
    activeTabLeft: 'assets',
    activeTabRight: 'animation'
  });

  const handleGenerate = async (prompt: string) => {
    setState(prev => ({ ...prev, isGenerating: true, prompt }));
    try {
      const imageUrl = await generate3DImage(prompt);
      if (imageUrl) {
        setState(prev => ({ ...prev, generatedImage: imageUrl }));
      }
    } catch (error) {
      console.error("Failed to generate", error);
    } finally {
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const handleSelectItem = (id: string) => {
    setState(prev => ({ ...prev, selectedItemId: id }));
  };

  return (
    <div className="flex h-screen w-screen bg-[#f3f4f6] overflow-hidden text-gray-900 font-sans selection:bg-black selection:text-white">
      <LeftSidebar 
        items={INITIAL_ITEMS} 
        selectedId={state.selectedItemId} 
        onSelect={handleSelectItem}
        activeTab={state.activeTabLeft}
        onTabChange={(t) => setState(prev => ({...prev, activeTabLeft: t}))}
      />
      
      <Canvas 
        imageUrl={state.generatedImage}
        isGenerating={state.isGenerating}
        onGenerate={handleGenerate}
      />
      
      <RightSidebar 
        activeTab={state.activeTabRight}
        onTabChange={(t) => setState(prev => ({...prev, activeTabRight: t}))}
      />
    </div>
  );
};

export default App;