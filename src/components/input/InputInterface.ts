export type InputModelValue = string | number | null;

export interface InputInterface {
  disabled?: boolean;
  label?: string;
  max?: number;
  min?: number;
  maxLength?: number;
  minLength?: number;
  modelValue?: InputModelValue;
  placeholder?: string;
  required?: boolean;
  type?: 'number' | 'text';
}
