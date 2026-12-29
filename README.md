# Nobre Caipira do Brasil

Landing page e loja real, em desenvolvimento por [Jayme Santos](https://github.com/jaime2003santos25-hash), para apresentar produtos artesanais e sabores do interior do Brasil — como bala caipira, óleo de coco babaçu e rapadura artesanal — e permitir montar o pedido pelo carrinho, sem depender só de redes sociais.

## O problema

Uma loja pequena precisa de uma vitrine profissional na web: produtos bem apresentados, com foto e descrição, e um caminho simples para o cliente montar o pedido e chamar no WhatsApp.

## Funcionalidades

- Catálogo de produtos com imagens e categorias
- Carrinho de compras com quantidades, em painel lateral
- Finalização do pedido pelo WhatsApp, com mensagem montada a partir do carrinho
- Busca de endereço por CEP no fechamento do pedido
- Seções de apresentação da marca, benefícios e história
- Layout responsivo

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Estrutura

```text
src/
├── app/         # página principal e layout
├── components/  # cabeçalho, hero, catálogo, carrinho, rodapé etc.
├── data/        # produtos e dados do site
├── hooks/       # estado do carrinho
└── lib/         # regras do carrinho, pedido e CEP
public/images/   # fotos dos produtos
```

## Como rodar

Pré-requisitos: Node.js e npm.

```bash
npm install
npm run dev
```

A loja fica disponível em `http://localhost:3000`.

Outros comandos:

```bash
npm run build  # build de produção
npm run start  # sobe o build de produção
npm run lint   # verificação com ESLint
```

## Autor

Desenvolvimento da landing page/loja por [Jayme Santos](https://github.com/jaime2003santos25-hash).

## Aprendizados

Next.js na prática num projeto real: organização de catálogo e carrinho com estado, componentes reutilizáveis, cuidado com layout e imagens em página comercial e fechamento de pedido pelo WhatsApp.

## Próximos passos

- Revisar e aplicar melhorias na landing page
- Adicionar screenshot da loja neste README
- Publicar a versão final e linkar aqui

## Licença

Projeto de loja real. Todos os direitos reservados.
