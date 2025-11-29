import { useState } from 'react';
import { Copy, Check, Info } from 'lucide-react';
import type { NumberSystemConfig } from '../types/converter';

interface ConverterInputProps {
  config: NumberSystemConfig;
  value: string;
  onChange: (value: string) => void;
  error: string | null;
}

export function ConverterInput({ config, value, onChange, error }: ConverterInputProps) {
  const [copied, setCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleCopy = async () => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label className={`text-sm font-semibold ${config.color}`}>
            {config.label} (Base-{config.base})
          </label>
          <div className="relative">
            <button
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
              aria-label={`Info about ${config.label}`}
            >
              <Info className="w-4 h-4" />
            </button>
            {showTooltip && (
              <div className="absolute left-6 top-0 z-10 w-48 p-2 bg-slate-800 text-white text-xs rounded shadow-lg">
                {config.description}
                <div className="mt-1 text-slate-300">Example: {config.example}</div>
              </div>
            )}
          </div>
        </div>
        {value && (
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1 px-2 py-1 text-xs rounded transition-all ${
              copied
                ? 'bg-green-100 text-green-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
            aria-label="Copy to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy
              </>
            )}
          </button>
        )}
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={config.placeholder}
        className={`w-full px-4 py-3 text-lg font-mono rounded-lg border-2 transition-all outline-none ${
          error
            ? 'border-red-400 bg-red-50 focus:border-red-500'
            : `${config.bgColor} ${config.borderColor}`
        }`}
        spellCheck={false}
        autoComplete="off"
      />

      {error && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <span className="font-semibold">⚠</span> {error}
        </p>
      )}

      {!error && value && (
        <p className="text-xs text-slate-500">
          Valid {config.label.toLowerCase()} number
        </p>
      )}
    </div>
  );
}
