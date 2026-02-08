import { useState, useCallback } from 'react';

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const playSound = useCallback((soundType: 'flip' | 'match' | 'complete') => {
    if (!soundEnabled) return;
    
    // Placeholder for sound implementation
    // In a real implementation, you would play actual sound files here
    console.log(`Playing sound: ${soundType}`);
  }, [soundEnabled]);

  return {
    soundEnabled,
    toggleSound,
    playSound,
  };
}
