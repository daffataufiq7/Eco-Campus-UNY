import { useEffect, useRef } from 'react';
import { WasteCategoryId } from '../config/siteConfig';

interface UseKeyboardControlsProps {
  isActive: boolean;
  availableCategories: WasteCategoryId[];
  onSelectCategory: (cat: WasteCategoryId) => void;
  onTogglePause: () => void;
}

export function useKeyboardControls({
  isActive,
  availableCategories,
  onSelectCategory,
  onTogglePause,
}: UseKeyboardControlsProps) {
  const keysPressed = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });

  useEffect(() => {
    if (!isActive) {
      keysPressed.current.left = false;
      keysPressed.current.right = false;
      return;
    }

    const isFormElementFocused = () => {
      const el = document.activeElement;
      if (!el) return false;
      const tag = el.tagName.toLowerCase();
      return tag === 'input' || tag === 'textarea' || tag === 'select';
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFormElementFocused()) return;

      const key = e.key.toLowerCase();

      if (key === 'arrowleft' || key === 'a') {
        if (key === 'arrowleft') e.preventDefault();
        keysPressed.current.left = true;
      } else if (key === 'arrowright' || key === 'd') {
        if (key === 'arrowright') e.preventDefault();
        keysPressed.current.right = true;
      } else if (key === '1' && availableCategories.includes('organic')) {
        onSelectCategory('organic');
      } else if (key === '2' && availableCategories.includes('recyclable')) {
        onSelectCategory('recyclable');
      } else if (key === '3' && availableCategories.includes('special')) {
        onSelectCategory('special');
      } else if (key === '4' && availableCategories.includes('residual')) {
        onSelectCategory('residual');
      } else if (key === 'escape' || key === 'p') {
        e.preventDefault();
        onTogglePause();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'arrowleft' || key === 'a') {
        keysPressed.current.left = false;
      } else if (key === 'arrowright' || key === 'd') {
        keysPressed.current.right = false;
      }
    };

    const handleBlur = () => {
      keysPressed.current.left = false;
      keysPressed.current.right = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [isActive, availableCategories, onSelectCategory, onTogglePause]);

  return keysPressed;
}
