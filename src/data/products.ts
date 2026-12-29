// Catálogo da Nobre Caipira do Brasil: produtos selecionados com preço, peso, estoque e foto local.
// Para atualizar, altere price/stock/weight/image de cada item; card, carrinho e WhatsApp usam esses valores.
export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  // Preço em reais; null quando ainda não foi confirmado (card mostra "Consulte o preço").
  price: number | null;
  weight: string | null;
  stock: number | null;
  image: string | null;
  imageAlt: string;
};

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function isAvailable(product: Product): boolean {
  return product.stock === null || product.stock > 0;
}

export const products: Product[] = [
  {
    "id": 31,
    "slug": "bala-caipira-pingo-de-mel-250g",
    "name": "Bala Caipira Pingo de Mel 250g",
    "category": "Doces e geleias",
    "price": null,
    "weight": "250g",
    "stock": null,
    "image": "/images/bala-caipira-3.jpg",
    "imageAlt": "Pacote de bala caipira pingo de mel de 250 g com rótulo kraft"
  },
  {
    "id": 32,
    "slug": "oleo-de-coco-babacu-organico-1l",
    "name": "Óleo de Coco Babaçu Orgânico 1L",
    "category": "Óleos",
    "price": 50,
    "weight": "1L",
    "stock": null,
    "image": "/images/oleo-coco-babacu-1.webp",
    "imageAlt": "Frasco de óleo de coco babaçu orgânico de 1 litro ao lado de cocos babaçu"
  },
  {
    "id": 1,
    "slug": "amendoa-de-licuri-c-sal-100g",
    "name": "Amêndoa de Licuri c/ Sal 100g",
    "category": "Castanhas e amêndoas",
    "price": 12,
    "weight": "100g",
    "stock": 258,
    "image": "/images/produtos/01-amendoa-de-licuri-c-sal-100g.svg",
    "imageAlt": "Amêndoa de Licuri c/ Sal 100g"
  },
  {
    "id": 2,
    "slug": "amendoa-de-licuri-c-sal-1kg",
    "name": "Amêndoa de Licuri c/ Sal 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 180,
    "weight": "1Kg",
    "stock": 17,
    "image": "/images/produtos/02-amendoa-de-licuri-c-sal-1kg.svg",
    "imageAlt": "Amêndoa de Licuri c/ Sal 1Kg"
  },
  {
    "id": 3,
    "slug": "amendoa-de-licuri-caramelizado-c-rapadura-100g",
    "name": "Amêndoa de Licuri Caramelizado c/ Rapadura 100g",
    "category": "Castanhas e amêndoas",
    "price": 20,
    "weight": "100g",
    "stock": 0,
    "image": "/images/produtos/03-amendoa-de-licuri-caramelizado-c-rapadura-100g.svg",
    "imageAlt": "Amêndoa de Licuri Caramelizado c/ Rapadura 100g"
  },
  {
    "id": 4,
    "slug": "amendoa-de-licuri-natural-100g",
    "name": "Amêndoa de Licuri Natural 100g",
    "category": "Castanhas e amêndoas",
    "price": 12,
    "weight": "100g",
    "stock": 3,
    "image": "/images/produtos/04-amendoa-de-licuri-natural-100g.svg",
    "imageAlt": "Amêndoa de Licuri Natural 100g"
  },
  {
    "id": 5,
    "slug": "acafrao-60-capsulas",
    "name": "Açafrão 60 cápsulas",
    "category": "Farinhas e grãos",
    "price": 30,
    "weight": "60cápsulas",
    "stock": 11,
    "image": "/images/produtos/05-acafrao-60-capsulas.svg",
    "imageAlt": "Açafrão 60 cápsulas"
  },
  {
    "id": 6,
    "slug": "acafrao-em-po-70g",
    "name": "Açafrão em Pó 70g",
    "category": "Farinhas e grãos",
    "price": 15,
    "weight": "70g",
    "stock": 124,
    "image": "/images/produtos/06-acafrao-em-po-70g.svg",
    "imageAlt": "Açafrão em Pó 70g"
  },
  {
    "id": 7,
    "slug": "acucar-mascavo-500g",
    "name": "Açúcar Mascavo 500g",
    "category": "Farinhas e grãos",
    "price": 30,
    "weight": "500g",
    "stock": 0,
    "image": "/images/produtos/07-acucar-mascavo-500g.svg",
    "imageAlt": "Açúcar Mascavo 500g"
  },
  {
    "id": 8,
    "slug": "barutella-180g",
    "name": "Barutella 180g",
    "category": "Molhos e pastas",
    "price": 25,
    "weight": "180g",
    "stock": 69,
    "image": "/images/produtos/08-barutella-180g.svg",
    "imageAlt": "Barutella 180g"
  },
  {
    "id": 9,
    "slug": "caixa-redonda-com-tampa-capim-dourado",
    "name": "Caixa Redonda com Tampa Capim Dourado",
    "category": "Artesanato",
    "price": 126,
    "weight": null,
    "stock": 0,
    "image": "/images/produtos/09-caixa-redonda-com-tampa-capim-dourado.svg",
    "imageAlt": "Caixa Redonda com Tampa Capim Dourado"
  },
  {
    "id": 10,
    "slug": "castanha-de-baru-100g",
    "name": "Castanha de Baru 100g",
    "category": "Castanhas e amêndoas",
    "price": 20,
    "weight": "100g",
    "stock": 669,
    "image": "/images/produtos/10-castanha-de-baru-100g.svg",
    "imageAlt": "Castanha de Baru 100g"
  },
  {
    "id": 11,
    "slug": "castanha-de-baru-1kg",
    "name": "Castanha de Baru 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 184.9,
    "weight": "1Kg",
    "stock": 1,
    "image": "/images/produtos/11-castanha-de-baru-1kg.svg",
    "imageAlt": "Castanha de Baru 1Kg"
  },
  {
    "id": 12,
    "slug": "castanha-de-pequi-100g",
    "name": "Castanha de Pequi 100g",
    "category": "Castanhas e amêndoas",
    "price": 25,
    "weight": "100g",
    "stock": 32,
    "image": "/images/produtos/12-castanha-de-pequi-100g.svg",
    "imageAlt": "Castanha de Pequi 100g"
  },
  {
    "id": 13,
    "slug": "castanha-de-pequi-1kg",
    "name": "Castanha de Pequi 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 250,
    "weight": "1Kg",
    "stock": 0,
    "image": "/images/produtos/13-castanha-de-pequi-1kg.svg",
    "imageAlt": "Castanha de Pequi 1Kg"
  },
  {
    "id": 14,
    "slug": "castanha-do-brasil-150g",
    "name": "Castanha do Brasil 150g",
    "category": "Castanhas e amêndoas",
    "price": 30,
    "weight": "150g",
    "stock": 24,
    "image": "/images/produtos/14-castanha-do-brasil-150g.svg",
    "imageAlt": "Castanha do Brasil 150g"
  },
  {
    "id": 15,
    "slug": "castanha-do-brasil-1kg",
    "name": "Castanha do Brasil 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 116.66,
    "weight": "1Kg",
    "stock": 9,
    "image": "/images/produtos/15-castanha-do-brasil-1kg.svg",
    "imageAlt": "Castanha do Brasil 1Kg"
  },
  {
    "id": 16,
    "slug": "cat-07-35-cm-diametro",
    "name": "CAT_07 (35 cm diâmetro)",
    "category": "Artesanato",
    "price": 120,
    "weight": "35cm",
    "stock": 20,
    "image": "/images/produtos/16-cat-07-35-cm-diametro.svg",
    "imageAlt": "CAT_07 (35 cm diâmetro)"
  },
  {
    "id": 17,
    "slug": "cerveja-de-coquinho-azedo-fruit-beer-600ml",
    "name": "Cerveja de Coquinho Azedo Fruit Beer 600ml",
    "category": "Bebidas",
    "price": 35,
    "weight": "600ml",
    "stock": 0,
    "image": "/images/produtos/17-cerveja-de-coquinho-azedo-fruit-beer-600ml.svg",
    "imageAlt": "Cerveja de Coquinho Azedo Fruit Beer 600ml"
  },
  {
    "id": 18,
    "slug": "cerveja-de-umbu-saison-farmhouse-ale-lata-473ml",
    "name": "Cerveja de Umbu Saison Farmhouse Ale (Lata) 473ml",
    "category": "Bebidas",
    "price": 30,
    "weight": "473ml",
    "stock": 36,
    "image": "/images/produtos/18-cerveja-de-umbu-saison-farmhouse-ale-lata-473ml.svg",
    "imageAlt": "Cerveja de Umbu Saison Farmhouse Ale (Lata) 473ml"
  },
  {
    "id": 19,
    "slug": "cerveja-puro-malte-com-umbu-473ml",
    "name": "Cerveja Puro Malte Com Umbu 473ml",
    "category": "Bebidas",
    "price": 30,
    "weight": "473ml",
    "stock": 0,
    "image": "/images/produtos/19-cerveja-puro-malte-com-umbu-473ml.svg",
    "imageAlt": "Cerveja Puro Malte Com Umbu 473ml"
  },
  {
    "id": 20,
    "slug": "cerveja-saison-umbu-600ml",
    "name": "Cerveja Saison Umbu 600ml",
    "category": "Bebidas",
    "price": 35,
    "weight": "600ml",
    "stock": 0,
    "image": "/images/produtos/20-cerveja-saison-umbu-600ml.svg",
    "imageAlt": "Cerveja Saison Umbu 600ml"
  },
  {
    "id": 21,
    "slug": "licor-de-pequi-savana-700ml",
    "name": "Licor de Pequi (Savana) 700ml",
    "category": "Bebidas",
    "price": 80,
    "weight": "700ml",
    "stock": 0,
    "image": "/images/produtos/21-licor-de-pequi-savana-700ml.svg",
    "imageAlt": "Licor de Pequi (Savana) 700ml"
  },
  {
    "id": 22,
    "slug": "doce-em-massa-de-umbu-c-banana-barrinha-25g-kit-6un",
    "name": "Doce em Massa de Umbu c/ Banana (Barrinha) 25g (KIT - 6un)",
    "category": "Doces e geleias",
    "price": 19.5,
    "weight": "25g",
    "stock": 0,
    "image": "/images/produtos/22-doce-em-massa-de-umbu-c-banana-barrinha-25g-kit-6un.svg",
    "imageAlt": "Doce em Massa de Umbu c/ Banana (Barrinha) 25g (KIT"
  },
  {
    "id": 23,
    "slug": "flocao-de-milho-nao-transgenico-500g-copirece",
    "name": "Flocão de Milho Não Transgênico 500g",
    "category": "Farinhas e grãos",
    "price": 7,
    "weight": "500g",
    "stock": null,
    "image": "/images/produtos/23-flocao-de-milho-nao-transgenico-500g-copirece.svg",
    "imageAlt": "Flocão de Milho Não Transgênico 500g"
  },
  {
    "id": 24,
    "slug": "licor-de-jenipapo-375ml",
    "name": "Licor de Jenipapo 375ml",
    "category": "Bebidas",
    "price": 65,
    "weight": "375ml",
    "stock": null,
    "image": "/images/produtos/24-licor-de-jenipapo-375ml.svg",
    "imageAlt": "Licor de Jenipapo 375ml"
  },
  {
    "id": 25,
    "slug": "oleo-de-buriti-200ml",
    "name": "Óleo de Buriti 200ml",
    "category": "Óleos",
    "price": 45,
    "weight": "200ml",
    "stock": 0,
    "image": "/images/produtos/25-oleo-de-buriti-200ml.svg",
    "imageAlt": "Óleo de Buriti 200ml"
  },
  {
    "id": 26,
    "slug": "oleo-de-amendoa-macauba-para-cabelo-30ml",
    "name": "Óleo de Amêndoa Macaúba para Cabelo 30ml",
    "category": "Cuidados e sabões",
    "price": 10,
    "weight": "30ml",
    "stock": null,
    "image": "/images/produtos/26-oleo-de-amendoa-macauba-para-cabelo-30ml.svg",
    "imageAlt": "Óleo de Amêndoa Macaúba para Cabelo 30ml"
  },
  {
    "id": 27,
    "slug": "mini-kit-pastinhas-95g",
    "name": "Mini Kit Pastinhas 95g",
    "category": "Kits",
    "price": 45,
    "weight": "95g",
    "stock": null,
    "image": "/images/produtos/27-mini-kit-pastinhas-95g.svg",
    "imageAlt": "Mini Kit Pastinhas 95g"
  },
  {
    "id": 28,
    "slug": "molho-de-pequi-c-pimenta-240g",
    "name": "Molho de Pequi c/ Pimenta 240g",
    "category": "Molhos e pastas",
    "price": 30,
    "weight": "240g",
    "stock": null,
    "image": "/images/produtos/28-molho-de-pequi-c-pimenta-240g.svg",
    "imageAlt": "Molho de Pequi c/ Pimenta 240g"
  },
  {
    "id": 29,
    "slug": "mini-condicionador-coco-macauba-30ml",
    "name": "Mini Condicionador Coco Macaúba 30ml",
    "category": "Cuidados e sabões",
    "price": 10,
    "weight": "30ml",
    "stock": null,
    "image": "/images/produtos/29-mini-condicionador-coco-macauba-30ml.svg",
    "imageAlt": "Mini Condicionador Coco Macaúba 30ml"
  },
  {
    "id": 30,
    "slug": "farinha-de-mesocarpo-de-coco-babacu-200g",
    "name": "Farinha de Mesocarpo de Coco Babaçu 200g",
    "category": "Farinhas e grãos",
    "price": 12,
    "weight": "200g",
    "stock": null,
    "image": "/images/produtos/30-farinha-de-mesocarpo-de-coco-babacu-200g.svg",
    "imageAlt": "Farinha de Mesocarpo de Coco Babaçu 200g"
  }
];
