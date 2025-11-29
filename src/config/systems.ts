import type { NumberSystemConfig } from '../types/converter';

export const numberSystems: NumberSystemConfig[] = [
  {
    id: 'binary',
    label: 'Binary',
    base: 2,
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300 focus:border-blue-500',
    placeholder: 'Enter binary number',
    example: '1010',
    description: 'Base-2: Uses digits 0-1',
    validChars: /[01]/
  },
  {
    id: 'octal',
    label: 'Octal',
    base: 8,
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300 focus:border-green-500',
    placeholder: 'Enter octal number',
    example: '12',
    description: 'Base-8: Uses digits 0-7',
    validChars: /[0-7]/
  },
  {
    id: 'decimal',
    label: 'Decimal',
    base: 10,
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300 focus:border-amber-500',
    placeholder: 'Enter decimal number',
    example: '10',
    description: 'Base-10: Uses digits 0-9',
    validChars: /[0-9]/
  },
  {
    id: 'hexadecimal',
    label: 'Hexadecimal',
    base: 16,
    color: 'text-rose-700',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-300 focus:border-rose-500',
    placeholder: 'Enter hexadecimal number',
    example: 'A',
    description: 'Base-16: Uses 0-9, A-F',
    validChars: /[0-9A-Fa-f]/
  }
];
