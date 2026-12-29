/**
 * Logotipo textual da Nobre Caipira, usado no cabeçalho e no rodapé.
 */
type BrandProps = {
  className?: string;
};

export function Brand({ className }: BrandProps) {
  return (
    <a
      href="#inicio"
      className={className ? `brand ${className}` : "brand"}
      aria-label="Nobre Caipira do Brasil — início"
    >
      <span className="brand-symbol" aria-hidden="true">
        N<span>.</span>
      </span>

      <span className="brand-name">
        Nobre Caipira
        <small>do Brasil</small>
      </span>
    </a>
  );
}
