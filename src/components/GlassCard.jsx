export default function GlassCard({
  children,
  className = '',
  padding = 'default',
  as: Component = 'section',
  ...props
}) {
  const paddings = {
    none: '',
    small: 'p-4',
    default: 'p-5 sm:p-6',
    large: 'p-6 sm:p-10',
  };

  return (
    <Component {...props} className={`glass ${paddings[padding]} ${className}`}>
      {children}
    </Component>
  );
}
