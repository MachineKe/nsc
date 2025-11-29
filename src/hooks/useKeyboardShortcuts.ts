import { useEffect } from 'react';

interface UseKeyboardShortcutsProps {
  onClear: () => void;
  onToggleHelp: () => void;
}

export function useKeyboardShortcuts({ onClear, onToggleHelp }: UseKeyboardShortcutsProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClear();
      }

      if (e.key === '?' && !e.shiftKey) {
        e.preventDefault();
        onToggleHelp();
      }

      if (e.shiftKey && e.key === '?') {
        e.preventDefault();
        onToggleHelp();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClear, onToggleHelp]);
}
