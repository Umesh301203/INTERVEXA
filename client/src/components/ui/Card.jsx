import './Card.css';

export function Card({
  children,
  padding = 'md',
  hoverable = false,
  highlight = false,
  className = '',
  as: Component = 'div',
  ...rest
}) {
  const classes = [
    'card',
    `card-pad-${padding}`,
    hoverable ? 'card-hoverable' : '',
    highlight ? 'card-highlight' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
