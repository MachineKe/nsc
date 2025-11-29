import { useState, useCallback, useEffect } from 'react';
import type { NumberSystem, ConversionState } from '../types/converter';
import { convertAll, isValidInput, removeLeadingZeros } from '../utils/converter';

export function useConverter() {
  const [values, setValues] = useState<ConversionState>({
    binary: '',
    octal: '',
    decimal: '',
    hexadecimal: ''
  });

  const [errors, setErrors] = useState<Partial<Record<NumberSystem, string>>>({});
  const [activeField, setActiveField] = useState<NumberSystem | null>(null);

  const handleChange = useCallback((system: NumberSystem, value: string) => {
    setActiveField(system);

    if (!isValidInput(value, system)) {
      setErrors({ [system]: `Invalid ${system} number. Please check your input.` });
      setValues(prev => ({ ...prev, [system]: value }));
      return;
    }

    setErrors({});

    const cleanValue = value ? removeLeadingZeros(value) : '';
    const converted = convertAll(cleanValue, system);

    if (converted === null && cleanValue !== '') {
      setErrors({ [system]: 'Number too large. Maximum safe value exceeded.' });
      setValues(prev => ({ ...prev, [system]: value }));
      return;
    }

    if (converted) {
      setValues(converted);
    }
  }, []);

  const clearAll = useCallback(() => {
    setValues({
      binary: '',
      octal: '',
      decimal: '',
      hexadecimal: ''
    });
    setErrors({});
    setActiveField(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        clearAll();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [clearAll]);

  return {
    values,
    errors,
    handleChange,
    clearAll
  };
}
