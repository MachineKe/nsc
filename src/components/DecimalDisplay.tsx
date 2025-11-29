import { TrendingUp } from 'lucide-react';

interface DecimalDisplayProps {
  value: string;
}

export function DecimalDisplay({ value }: DecimalDisplayProps) {
  if (!value) return null;

  const formatted = parseInt(value).toLocaleString();

  return (
    <div className="mt-8 p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-slate-200">
      <div className="flex items-center justify-center gap-3">
        <TrendingUp className="w-6 h-6 text-slate-600" />
        <div className="text-center">
          <p className="text-sm text-slate-600 font-medium mb-1">Decimal Value</p>
          <p className="text-3xl font-bold text-slate-800 font-mono">{formatted}</p>
        </div>
      </div>
    </div>
  );
}
