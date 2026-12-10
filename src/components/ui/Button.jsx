/**
 * Shared button/link primitive.
 * variant: 'primary' | 'secondary' | 'ghost'
 * Renders an anchor when href is present, otherwise a button.
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  external = false,
  className = '',
  ...rest
}) {
  const classes = `${variant}-button ${className}`.trim();

  if (href) {
    const externalProps = external
      ? { target: '_blank', rel: 'noreferrer noopener' }
      : {};
    return (
      <a className={classes} href={href} {...externalProps} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}