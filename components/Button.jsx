export default function Button({
  href,
  children,
  variant = "gold",
  className = "",
  ...props
}) {
  const variantClass =
    variant === "outline" ? "btn-outline-pill" : "btn-gold";

  return (
    <a className={`${variantClass} ${className}`.trim()} href={href} {...props}>
      {children}
    </a>
  );
}
