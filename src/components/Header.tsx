import { Binary } from 'lucide-react';

export function Header() {
  return (
    <header className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Binary className="w-10 h-10 text-slate-700" strokeWidth={2} />
        <h1 className="text-4xl font-bold text-slate-800">
          Number Systems Converter
        </h1>
      </div>
      <p className="text-slate-600 text-lg max-w-2xl mx-auto">
        Convert numbers between binary, octal, decimal, and hexadecimal systems in real-time
      </p>
    </header>
  );
}
