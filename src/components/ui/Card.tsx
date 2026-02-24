interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function Card({
  children,
  className = '',
  hover = true,
  glow = false,
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-neutral-800/60 bg-surface-900/80 
        backdrop-blur-sm overflow-hidden
        ${hover ? 'hover:border-primary-500/30 hover:bg-surface-850/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/5' : ''}
        ${glow ? 'animate-pulse-glow' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
