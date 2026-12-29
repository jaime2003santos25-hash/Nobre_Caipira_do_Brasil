/**
 * Seção 'Como funciona': explica em três passos como montar o pedido e confirmar pelo WhatsApp.
 */
/**
 * Seção "Como funciona": explica em três passos como montar o pedido
 * e finalizar pelo WhatsApp, sem prometer entrega ou pagamento.
 */
export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Escolha os produtos",
      description:
        "Navegue pelo catálogo, veja preço, peso e disponibilidade de cada item.",
    },
    {
      number: "02",
      title: "Monte seu carrinho",
      description:
        "Adicione os favoritos e confira o total dos produtos antes de enviar.",
    },
    {
      number: "03",
      title: "Confirme pelo WhatsApp",
      description:
        "Envie o pedido e confirme a disponibilidade com atendimento humano.",
    },
  ];

  return (
    <section className="how-it-works" aria-labelledby="como-funciona">
      <div className="how-heading">
        <span className="eyebrow">Simples e direto</span>
        <h2 id="como-funciona">
          Como <em>funciona</em>
        </h2>
      </div>

      <ol className="how-steps">
        {steps.map((step) => (
          <li key={step.number}>
            <span aria-hidden="true">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
