import { useState } from 'react';
import { Header } from './components/Header';
import { ConverterInput } from './components/ConverterInput';
import { ActionButtons } from './components/ActionButtons';
import { DecimalDisplay } from './components/DecimalDisplay';
import { HelpModal } from './components/HelpModal';
import { useConverter } from './hooks/useConverter';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { numberSystems } from './config/systems';

function App() {
  const { values, errors, handleChange, clearAll } = useConverter();
  const [showHelp, setShowHelp] = useState(false);

  useKeyboardShortcuts({
    onClear: clearAll,
    onToggleHelp: () => setShowHelp(prev => !prev)
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />

        <main className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {numberSystems.map((system) => (
            <ConverterInput
              key={system.id}
              config={system}
              value={values[system.id]}
              onChange={(value) => handleChange(system.id, value)}
              error={errors[system.id] || null}
            />
          ))}

          <DecimalDisplay value={values.decimal} />

          <div className="pt-4">
            <ActionButtons
              onClear={clearAll}
              onShowHelp={() => setShowHelp(true)}
            />
          </div>
        </main>

        <footer className="mt-8 text-center text-slate-600 text-sm">
          <p>Press <kbd className="px-2 py-1 bg-white rounded border text-xs font-mono">Esc</kbd> to clear all fields</p>
          <p className="mt-1">Press <kbd className="px-2 py-1 bg-white rounded border text-xs font-mono">?</kbd> for help</p>
        </footer>
      </div>

      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  );
}

export default App;
