
"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Bala caipira",
    category: "DOCES ARTESANAIS",
    description: "O sabor afetivo das receitas tradicionais do interior.",
    image:
      "https://images.unsplash.com/photo-1582058091505-f87a2e55a71f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    name: "Óleo de babaçu",
    category: "DA NATUREZA",
    description: "Um ingrediente de origem vegetal, versátil e especial.",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    name: "Rapadura",
    category: "SABORES DO BRASIL",
    description: "Simplicidade, história e sabor em cada pedaço.",
    image:
      "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    name: "Goiabada",
    category: "FEITO COM CARINHO",
    description: "Um clássico brasileiro para compartilhar bons momentos.",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    name: "Doce de leite",
    category: "DOCES ARTESANAIS",
    description: "Cremoso, acolhedor e perfeito para uma pausa gostosa.",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    name: "Pé de moleque",
    category: "RECEITA TRADICIONAL",
    description: "Amendoim e tradição em um doce com gosto de festa.",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85",
  },
];

const whatsappNumber = "5511999990886";

type CartItem = {
  id: number;
  quantity: number;
};

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cep, setCep] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);
  const [cepMessage, setCepMessage] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  function addToCart(id: number) {
    setCart((current) => {
      const existing = current.find((item) => item.id === id);

      if (existing) {
        return current.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...current, { id, quantity: 1 }];
    });

    setCartOpen(true);
  }

  function changeQuantity(id: number, amount: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  async function searchCep() {
    const cleanCep = cep.replace(/\D/g, "");

    if (cleanCep.length !== 8) {
      setCepMessage("Digite um CEP válido com 8 números.");
      return;
    }

    setLoadingCep(true);
    setCepMessage("");

    try {
      const response = await fetch(
        `https://viacep.com.br/ws/${cleanCep}/json/`,
      );

      if (!response.ok) {
        throw new Error("Falha na consulta do CEP");
      }

      const data = await response.json();

      if (data.erro) {
        setCepMessage(
          "CEP não encontrado. Confira e tente novamente.",
        );
        setAddress("");
      } else {
        setAddress(
          [
            data.logradouro,
            data.bairro,
            data.localidade,
            data.uf,
          ]
            .filter(Boolean)
            .join(", "),
        );

        setCepMessage(
          "Endereço localizado. Informe o número da residência.",
        );
      }
    } catch {
      setCepMessage(
        "Não foi possível consultar o CEP. Tente novamente.",
      );
    } finally {
      setLoadingCep(false);
    }
  }

  function checkout() {
    if (cart.length === 0) {
      setCepMessage("Adicione pelo menos um produto ao carrinho.");
      return;
    }

    if (
      !customerName.trim() ||
      !cep.trim() ||
      !houseNumber.trim()
    ) {
      setCepMessage(
        "Preencha seu nome, CEP e número da residência para continuar.",
      );
      return;
    }

    const items = cart
      .map((item) => {
        const product = products.find(
          (entry) => entry.id === item.id,
        );

        return `${item.quantity}x ${product?.name}`;
      })
      .join("\n");

    const message = [
      "Olá! Vim pelo site Nobre Caipira do Brasil e gostaria de fazer um pedido.",
      "",
      "PRODUTOS:",
      items,
      "",
      `Nome: ${customerName}`,
      `CEP: ${cep}`,
      `Endereço: ${address || "A confirmar"}`,
      `Número da residência: ${houseNumber}`,
      "",
      "Por favor, me informe os preços, a disponibilidade e o valor da entrega.",
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const generalMessage = encodeURIComponent(
    "Olá! Gostaria de conhecer os produtos da Nobre Caipira do Brasil.",
  );

  return (
    <main>
      <div className="announcement">
        <span>Da nossa terra para a sua mesa</span>
        <span className="announcement-detail">
          Sabores brasileiros, tradição e carinho.
        </span>
      </div>

      <header className="site-header">
        <a
          href="#inicio"
          className="brand"
          aria-label="Nobre Caipira do Brasil — início"
        >
          <span className="brand-symbol">
            N<span>.</span>
          </span>

          <span className="brand-name">
            NOBRE CAIPIRA
            <small>DO BRASIL</small>
          </span>
        </a>

        <nav
          className="desktop-nav"
          aria-label="Navegação principal"
        >
          <a href="#inicio">Início</a>
          <a href="#produtos">Produtos</a>
          <a href="#historia">Nossa história</a>
          <a href="#contato">Contato</a>
        </nav>

        <button
          className="cart-button"
          onClick={() => setCartOpen(true)}
          aria-label={`Abrir carrinho com ${cartCount} itens`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>

          <span>Carrinho</span>
          <b>{cartCount}</b>
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            A ESSÊNCIA DO BRASIL
          </span>

          <h1>
            O sabor da nossa terra,
            <em>na sua casa.</em>
          </h1>

          <p>
            Descubra produtos que carregam a tradição,
            a simplicidade e a riqueza dos sabores brasileiros.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#produtos">
              Conheça nossos produtos <span>↗</span>
            </a>

            <a className="text-link" href="#historia">
              Nossa história
            </a>
          </div>

          <div className="hero-note">
            <span className="note-icon">✳</span>
            <span>
              Tradição que aproxima. Sabor que permanece.
            </span>
          </div>
        </div>

        <div className="hero-image">
          <div
            className="hero-photo"
            role="img"
            aria-label="Mesa com alimentos e ingredientes naturais"
          />

          <div className="hero-stamp">
            <span>RAÍZES</span>
            <strong>brasileiras</strong>
            <span>♡ FEITO COM CARINHO</span>
          </div>

          <div className="hero-caption">
            <span>DA TERRA AO CORAÇÃO</span>
            <span>Sabores com história</span>
          </div>
        </div>
      </section>

      <section className="benefits" aria-label="Nossos valores">
        <div className="benefit">
          <span className="benefit-icon">✳</span>
          <div>
            <strong>Origem brasileira</strong>
            <p>Valorizamos nossas raízes.</p>
          </div>
        </div>

        <div className="benefit">
          <span className="benefit-icon">♡</span>
          <div>
            <strong>Feito com carinho</strong>
            <p>Cuidado em cada escolha.</p>
          </div>
        </div>

        <div className="benefit">
          <span className="benefit-icon">❧</span>
          <div>
            <strong>Sabores autênticos</strong>
            <p>Tradição que dá gosto.</p>
          </div>
        </div>

        <div className="benefit">
          <span className="benefit-icon">⌁</span>
          <div>
            <strong>Compra pelo WhatsApp</strong>
            <p>Atendimento próximo e fácil.</p>
          </div>
        </div>
      </section>

      <section className="products-section" id="produtos">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NOSSA SELEÇÃO</span>
            <h2>
              Sabores para <em>descobrir</em>
            </h2>
            <p>
              Uma seleção especial de produtos que celebram
              a nossa cultura.
            </p>
          </div>

          <span className="catalog-note">
            PEQUENAS ESCOLHAS, GRANDES MEMÓRIAS
          </span>
        </div>

        <div className="product-grid" id="todos-produtos">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <span className="product-number">
                  0{index + 1}
                </span>

                <div
                  className="product-image"
                  role="img"
                  aria-label={product.name}
                  style={{
                    backgroundImage: `url("${product.image}")`,
                  }}
                />

                <button
                  className="quick-add"
                  onClick={() => addToCart(product.id)}
                  aria-label={`Adicionar ${product.name} ao carrinho`}
                >
                  +
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="product-bottom">
                  <span className="price">Consulte o preço</span>

                  <button
                    className="add-link"
                    onClick={() => addToCart(product.id)}
                  >
                    Adicionar <span>+</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section" id="historia">
        <div
          className="story-image"
          role="img"
          aria-label="Paisagem rural brasileira"
        />

        <div className="story-content">
          <span className="eyebrow">MAIS QUE PRODUTOS</span>

          <h2>
            O valor das nossas <em>origens.</em>
          </h2>

          <p>
            O Brasil tem sabores, histórias e saberes que merecem
            ser valorizados. A Nobre Caipira do Brasil aproxima
            você de produtos que celebram essa riqueza e a
            tradição da nossa gente.
          </p>

          <p>
            Nossa proposta é simples: levar até você uma seleção
            especial de sabores brasileiros e conectar quem
            produz a quem aprecia.
          </p>

          <a className="primary-button" href="#produtos">
            Conheça nossa seleção <span>↗</span>
          </a>
        </div>
      </section>

      <section className="whatsapp-banner" id="contato">
        <div className="banner-mark">N.</div>

        <div className="banner-copy">
          <span className="eyebrow">VAMOS CONVERSAR?</span>

          <h2>Seu próximo sabor favorito está aqui.</h2>

          <p>
            Fale com a gente e consulte produtos, preços
            e disponibilidade.
          </p>
        </div>

        <a
          className="light-button"
          href={`https://wa.me/${whatsappNumber}?text=${generalMessage}`}
          target="_blank"
          rel="noreferrer"
        >
          Fale pelo WhatsApp <span>↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#inicio" className="brand footer-brand">
            <span className="brand-symbol">
              N<span>.</span>
            </span>

            <span className="brand-name">
              NOBRE CAIPIRA
              <small>DO BRASIL</small>
            </span>
          </a>

          <p>Sabores brasileiros, histórias que aproximam.</p>

          <div className="footer-socials">
            <a
              className="footer-social"
              href="https://www.instagram.com/nobrecaipiradobrasil/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>

            <a
              className="footer-social"
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Nobre Caipira do Brasil</span>
          <span>Tradição em cada detalhe.</span>
        </div>
      </footer>

      {cartOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
            aria-label="Carrinho de compras"
            role="dialog"
            aria-modal="true"
          >
            <div className="drawer-header">
              <div>
                <span className="eyebrow">SUA SELEÇÃO</span>
                <h2>Meu carrinho ({cartCount})</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setCartOpen(false)}
                aria-label="Fechar carrinho"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>❧</span>
                <h3>Seu carrinho está vazio</h3>
                <p>
                  Descubra nossos sabores e escolha seus favoritos.
                </p>

                <button
                  className="primary-button"
                  onClick={() => {
                    setCartOpen(false);
                    document
                      .getElementById("produtos")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Ver produtos ↗
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => {
                    const product = products.find(
                      (entry) => entry.id === item.id,
                    )!;

                    return (
                      <div className="cart-item" key={item.id}>
                        <div
                          className="cart-thumb"
                          style={{
                            backgroundImage: `url("${product.image}")`,
                          }}
                        />

                        <div className="cart-item-info">
                          <strong>{product.name}</strong>
                          <span>Consulte o preço</span>

                          <div className="quantity-control">
                            <button
                              onClick={() =>
                                changeQuantity(item.id, -1)
                              }
                              aria-label={`Diminuir quantidade de ${product.name}`}
                            >
                              −
                            </button>

                            <span>{item.quantity}</span>

                            <button
                              onClick={() =>
                                changeQuantity(item.id, 1)
                              }
                              aria-label={`Aumentar quantidade de ${product.name}`}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <button
                          className="remove-item"
                          onClick={() =>
                            setCart((current) =>
                              current.filter(
                                (entry) => entry.id !== item.id,
                              ),
                            )
                          }
                          aria-label={`Remover ${product.name}`}
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="checkout-form">
                  <h3>Onde você deseja receber?</h3>

                  <label htmlFor="customer-name">Seu nome</label>
                  <input
                    id="customer-name"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(event.target.value)
                    }
                    placeholder="Como podemos chamar você?"
                  />

                  <label htmlFor="cep">CEP</label>

                  <div className="cep-row">
                    <input
                      id="cep"
                      value={cep}
                      onChange={(event) => setCep(event.target.value)}
                      placeholder="00000-000"
                      inputMode="numeric"
                      autoComplete="postal-code"
                    />

                    <button
                      className="cep-button"
                      onClick={searchCep}
                      disabled={loadingCep}
                    >
                      {loadingCep ? "Buscando..." : "Buscar"}
                    </button>
                  </div>

                  {address && (
                    <p className="address-result">{address}</p>
                  )}

                  <label htmlFor="house-number">
                    Número da residência
                  </label>

                  <input
                    id="house-number"
                    value={houseNumber}
                    onChange={(event) =>
                      setHouseNumber(event.target.value)
                    }
                    placeholder="Número"
                  />

                  {cepMessage && (
                    <p className="form-message" role="status">
                      {cepMessage}
                    </p>
                  )}

                  <p className="checkout-note">
                    Os preços e o valor da entrega serão confirmados
                    pelo WhatsApp antes de concluir o pedido.
                  </p>

                  <button
                    className="checkout-button"
                    onClick={checkout}
                  >
                    Continuar pelo WhatsApp <span>↗</span>
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
