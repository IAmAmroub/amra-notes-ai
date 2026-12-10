export default function Container({
  children,
  as: Component = 'div',
  className = '',
  ...props
}) {
  return (
    <Component {...props} className={`app-container ${className}`}>
      {children}
    </Component>
  );
}
