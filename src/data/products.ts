export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Bala caipira",
    category: "DOCES ARTESANAIS",
    description: "O sabor afetivo das receitas tradicionais do interior.",
    image: "/images/bala-caipira-3.jpg",
    imageAlt:
      "Pacote de bala caipira pingo de mel de 250 g com rótulo kraft",
  },
  {
    id: 2,
    name: "Óleo de coco babaçu",
    category: "DA NATUREZA",
    description: "Um ingrediente de origem vegetal, versátil e especial.",
    image: "/images/oleo-coco-babacu-1.webp",
    imageAlt:
      "Frasco de óleo de coco babaçu orgânico ao lado de cocos babaçu",
  },
  {
    id: 3,
    name: "Rapadura artesanal",
    category: "SABORES DO BRASIL",
    description: "Simplicidade, história e sabor em cada pedaço.",
    image: "/images/rapadura-1.jpg",
    imageAlt:
      "Barras de rapadura pura artesanal embrulhadas para venda",
  },
];
