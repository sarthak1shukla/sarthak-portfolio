interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}

const baseStyles =
  'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 cursor-pointer';

const variantStyles = {
  primary:
    'bg-primary-500 text-white hover:bg-primary-400 hover:shadow-lg hover:shadow-primary-500/25 active:scale-[0.97]',
  secondary:
    'border border-neutral-700 text-neutral-200 hover:border-primary-500 hover:text-primary-400 hover:bg-primary-500/5 active:scale-[0.97]',
  ghost:
    'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/50 active:scale-[0.97]',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-base gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  target,
  rel,
  download,
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} download={download}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
