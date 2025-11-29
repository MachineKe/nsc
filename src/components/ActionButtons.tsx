import { RotateCcw, Info } from 'lucide-react';

interface ActionButtonsProps {
  onClear: () => void;
  onShowHelp: () => void;
}

export function ActionButtons({ onClear, onShowHelp }: ActionButtonsProps) {
  return (
    <div className="flex gap-3 justify-center">
      <button
        onClick={onClear}
        className="flex items-center gap-2 px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-all shadow-md hover:shadow-lg"
        aria-label="Clear all fields"
      >
        <RotateCcw className="w-5 h-5" />
        Clear All
      </button>

      <button
        onClick={onShowHelp}
        className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-all shadow-md hover:shadow-lg"
        aria-label="Show help"
      >
        <Info className="w-5 h-5" />
        Help
      </button>
    </div>
  );
}
