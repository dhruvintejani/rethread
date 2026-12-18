import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'text';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  fullWidth?: boolean;
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled,
  loading,
  className,
  fullWidth,
}) => {
  const base = 'inline-flex items-center justify-center font-medium tracking-wider transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary: 'bg-stone-900 text-white hover:bg-stone-700 focus-visible:ring-stone-900',
    secondary: 'bg-stone-100 text-stone-900 hover:bg-stone-200 focus-visible:ring-stone-400',
    outline: 'border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white focus-visible:ring-stone-900',
    ghost: 'text-stone-700 hover:text-stone-900 hover:bg-stone-100 focus-visible:ring-stone-400',
    text: 'text-stone-900 underline-offset-4 hover:underline focus-visible:ring-stone-400 p-0',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs uppercase',
    md: 'px-6 py-3 text-xs uppercase',
    lg: 'px-8 py-4 text-xs uppercase',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileTap={{ scale: 0.97 }}
      className={cn(
        base,
        variants[variant],
        variant !== 'text' && sizes[size],
        fullWidth && 'w-full',
        className
      )}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Loading...
        </span>
      ) : children}
    </motion.button>
  );
};
