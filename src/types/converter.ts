export type NumberSystem = 'binary' | 'octal' | 'decimal' | 'hexadecimal';

export interface ConversionState {
  binary: string;
  octal: string;
  decimal: string;
  hexadecimal: string;
}

export interface NumberSystemConfig {
  id: NumberSystem;
  label: string;
  base: number;
  color: string;
  bgColor: string;
  borderColor: string;
  placeholder: string;
  example: string;
  description: string;
  validChars: RegExp;
}
