export default function Button({
  children,
  variant,
  primary = false,
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'border-accent bg-accent text-white hover:bg-neutral-700',

    secondary: 'border-line bg-subtle text-ink hover:bg-neutral-200',

    ghost: 'border-transparent bg-transparent text-ink hover:bg-subtle',

    danger: 'border-danger bg-danger text-white hover:bg-red-800',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-3.5 py-2 text-sm',
    lg: 'px-5 py-3 text-base',
  };

  const selectedVariant = variant ?? (primary ? 'primary' : 'secondary');

  return (
    <button
      {...props}
      type={type}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg border font-medium transition-colors
        disabled:opacity-50
        ${variants[selectedVariant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
