import { SearchIcon, XIcon } from 'lucide-react';
import { useId, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size' | 'value' | 'defaultValue'> {
  value: string;
  onValueChange: (value: string) => void;
  onSearch?: (value: string) => void;
  icon?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  clearable?: boolean;
  ariaLabel?: string;
}

const sizes = {
  sm: 'h-9 text-sm',
  md: 'h-11 text-base',
  lg: 'h-14 text-lg',
};

export default function SearchInput({
  value,
  onValueChange,
  onSearch,
  className,
  placeholder = 'Search…',
  icon = <SearchIcon className="h-5 w-5 text-fg-base" aria-hidden="true" />,
  size = 'md',
  clearable = true,
  ariaLabel,
  id,
  ...props
}: SearchInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const input = useRef<HTMLInputElement>(null);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSearch?.(value);
      }}
      className={cn('relative w-full', className)}
      role="search"
    >
      <label htmlFor={inputId} className="sr-only">{ariaLabel || placeholder}</label>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">{icon}</div>
        <input
          {...props}
          ref={input}
          id={inputId}
          type="text"
          className={cn(
            'w-full rounded-lg border border-stroke-emphasis focus:border-brand',
            'bg-surface-base text-fg-default placeholder:text-fg-subtle',
            'transition-[border-color,box-shadow] duration-200 ease-out',
            sizes[size],
            'pl-10',
            clearable && value ? 'pr-11' : 'pr-4',
          )}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
        />
        {clearable && value && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex min-h-11 min-w-11 items-center justify-center text-fg-base hover:text-fg-strong"
            onClick={() => {
              onValueChange('');
              input.current?.focus();
            }}
            aria-label="Clear search"
          >
            <XIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </form>
  );
}
