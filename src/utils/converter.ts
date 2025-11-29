import type { NumberSystem, ConversionState } from '../types/converter';

export const isValidInput = (value: string, system: NumberSystem): boolean => {
  if (value === '') return true;

  const patterns = {
    binary: /^[01]+$/,
    octal: /^[0-7]+$/,
    decimal: /^\d+$/,
    hexadecimal: /^[0-9A-Fa-f]+$/
  };

  return patterns[system].test(value);
};

export const convertToDecimal = (value: string, system: NumberSystem): number | null => {
  if (!value || !isValidInput(value, system)) return null;

  const bases = {
    binary: 2,
    octal: 8,
    decimal: 10,
    hexadecimal: 16
  };

  try {
    const decimal = parseInt(value, bases[system]);
    return isNaN(decimal) ? null : decimal;
  } catch {
    return null;
  }
};

export const convertFromDecimal = (decimal: number, system: NumberSystem): string => {
  if (decimal < 0 || !Number.isFinite(decimal)) return '';

  const bases = {
    binary: 2,
    octal: 8,
    decimal: 10,
    hexadecimal: 16
  };

  return decimal.toString(bases[system]).toUpperCase();
};

export const convertAll = (value: string, sourceSystem: NumberSystem): ConversionState | null => {
  if (!isValidInput(value, sourceSystem)) return null;
  if (value === '') {
    return {
      binary: '',
      octal: '',
      decimal: '',
      hexadecimal: ''
    };
  }

  const decimal = convertToDecimal(value, sourceSystem);
  if (decimal === null) return null;

  if (decimal > Number.MAX_SAFE_INTEGER) {
    return null;
  }

  return {
    binary: convertFromDecimal(decimal, 'binary'),
    octal: convertFromDecimal(decimal, 'octal'),
    decimal: convertFromDecimal(decimal, 'decimal'),
    hexadecimal: convertFromDecimal(decimal, 'hexadecimal')
  };
};

export const removeLeadingZeros = (value: string): string => {
  if (!value || value === '0') return value;
  return value.replace(/^0+/, '') || '0';
};
