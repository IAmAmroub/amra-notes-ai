export default function SectionHeading({
  title,
  description,
  action,
  as: Component = 'h2',
}) {
  return (
    <div
      className='
      flex flex-col gap-3
      sm:flex-row sm:items-center
      sm:justify-between
    '
    >
      <div className='min-w-0'>
        <Component className='text-xl font-semibold'>{title}</Component>

        {description && (
          <p className='mt-1 text-sm text-muted'>{description}</p>
        )}
      </div>

      {action && <div className='shrink-0'>{action}</div>}
    </div>
  );
}
