import { X, Binary, Hash } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Binary className="w-6 h-6" />
            How to Use
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close help"
          >
            <X className="w-6 h-6 text-slate-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Hash className="w-5 h-5 text-blue-600" />
              Number Systems Explained
            </h3>
            <div className="space-y-3 text-slate-700">
              <div className="p-3 bg-blue-50 rounded-lg">
                <span className="font-semibold text-blue-700">Binary (Base-2):</span> Uses only 0 and 1.
                Example: 1010 = 10 in decimal
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <span className="font-semibold text-green-700">Octal (Base-8):</span> Uses digits 0-7.
                Example: 12 = 10 in decimal
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <span className="font-semibold text-amber-700">Decimal (Base-10):</span> Standard counting system using 0-9.
                Example: 10
              </div>
              <div className="p-3 bg-rose-50 rounded-lg">
                <span className="font-semibold text-rose-700">Hexadecimal (Base-16):</span> Uses 0-9 and A-F.
                Example: A = 10 in decimal
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Usage Instructions</h3>
            <ul className="space-y-2 text-slate-700">
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">1.</span>
                <span>Type a number in any input field</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">2.</span>
                <span>All other fields update automatically in real-time</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Click the Copy button to copy any result</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">4.</span>
                <span>Use Clear All to reset all fields</span>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Keyboard Shortcuts</h3>
            <div className="space-y-2 text-slate-700">
              <div className="flex justify-between p-2 bg-slate-50 rounded">
                <span>Clear all fields</span>
                <kbd className="px-2 py-1 bg-white border rounded text-sm font-mono">Esc</kbd>
              </div>
              <div className="flex justify-between p-2 bg-slate-50 rounded">
                <span>Show/hide help</span>
                <kbd className="px-2 py-1 bg-white border rounded text-sm font-mono">?</kbd>
              </div>
            </div>
          </section>

          <section className="bg-slate-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Tips</h3>
            <ul className="space-y-1 text-sm text-slate-700 list-disc list-inside">
              <li>Leading zeros are automatically removed</li>
              <li>Maximum safe value: 9,007,199,254,740,991</li>
              <li>Hexadecimal letters can be uppercase or lowercase</li>
              <li>Invalid characters are prevented from entry</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
