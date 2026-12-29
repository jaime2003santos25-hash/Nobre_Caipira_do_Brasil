/**
 * Seção de benefícios/valores exibida logo abaixo do hero.
 */
import { benefits } from "@/data/site";

export function Benefits() {
  return (
    <section className="benefits" aria-label="Nossos valores">
      {benefits.map((benefit) => (
        <div className="benefit" key={benefit.title}>
          <span className="benefit-icon" aria-hidden="true">
            {benefit.icon}
          </span>

          <div>
            <strong>{benefit.title}</strong>
            <p>{benefit.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
