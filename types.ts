export interface SceneItem {
  id: string;
  name: string;
  type: 'camera' | 'light' | 'object' | 'group' | 'background';
  icon?: string;
  isVisible: boolean;
  isLocked: boolean;
  hasVariations?: boolean;
}

export interface AppState {
  generatedImage: string;
  isGenerating: boolean;
  prompt: string;
  selectedItemId: string;
  activeTabLeft: 'scene' | 'assets';
  activeTabRight: 'design' | 'animation';
}

export enum GeminiModel {
  FLASH_IMAGE = 'gemini-2.5-flash-image',
}