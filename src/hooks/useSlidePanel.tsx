import React, { useState } from "react";
import { SlidePanelState } from "@/types/dashboard";

export const useSlidePanel = () => {
  const [slidePanel, setSlidePanel] = useState<SlidePanelState>({
    isOpen: false,
    type: '',
    title: '',
    description: '',
    icon: null,
    preFilledData: undefined
  });

  const openSlidePanel = (type: string, title: string, description: string, icon: React.ReactNode, preFilledData?: any) => {
    setSlidePanel({
      isOpen: true,
      type,
      title,
      description,
      icon,
      preFilledData
    });
  };

  const closeSlidePanel = () => {
    setSlidePanel(prev => ({ ...prev, isOpen: false }));
  };

  return {
    // State
    slidePanel,
    
    // Actions
    openSlidePanel,
    closeSlidePanel,
  };
}; 