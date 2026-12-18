import { cn } from '../../utils/cn';

type InputProps = {
  label?: string;
  error?: string;
  touched?: boolean;
  type?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  name?: string;
  id?: string;
  className?: string;
  autoComplete?: string;
  required?: boolean;
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  touched,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  name,
  id,
  className,
  autoComplete,
  required,
}) => {
  const hasError = touched && error;
  const isValid = touched && !error && value;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id || name} className="block text-xs font-medium tracking-wider uppercase text-stone-600">
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={id || name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          className={cn(
            'w-full px-4 py-3 bg-white border text-sm text-stone-900 placeholder-stone-400 transition-all duration-200 focus:outline-none',
            hasError
              ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-300'
              : isValid
              ? 'border-stone-400 focus:border-stone-700 focus:ring-1 focus:ring-stone-200'
              : 'border-stone-200 focus:border-stone-700 focus:ring-1 focus:ring-stone-200',
            className
          )}
        />
        {isValid && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 text-sm">✓</span>
        )}
      </div>
      {hasError && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
};

type TextareaProps = {
  label?: string;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  name?: string;
  id?: string;
  rows?: number;
  className?: string;
  required?: boolean;
};

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  touched,
  placeholder,
  value,
  onChange,
  onBlur,
  name,
  id,
  rows = 4,
  className,
  required,
}) => {
  const hasError = touched && error;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id || name} className="block text-xs font-medium tracking-wider uppercase text-stone-600">
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <textarea
        id={id || name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
        className={cn(
          'w-full px-4 py-3 bg-white border text-sm text-stone-900 placeholder-stone-400 transition-all duration-200 focus:outline-none resize-none',
          hasError
            ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-300'
            : 'border-stone-200 focus:border-stone-700 focus:ring-1 focus:ring-stone-200',
          className
        )}
      />
      {hasError && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
};
