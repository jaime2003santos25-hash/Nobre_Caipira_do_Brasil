/**
 * Dados institucionais do site: imagens, navegação, benefícios, redes sociais e número de WhatsApp do revendedor.
 */
export type NavItem = {
  label: string;
  href: string;
};

export type Benefit = {
  icon: string;
  title: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteImage = {
  src: string;
  alt: string;
};

export const siteImages = {
  hero: {
    src: "/images/bala-caipira-1.jpeg",
    alt: "Cesto de palha com balas caipiras artesanais e embalagem de papel kraft",
  },
  story: {
    src: "/images/coco-babacu-1.jpg",
    alt: "Cocos babaçu abertos sobre a vegetação do cerrado brasileiro",
  },
  brand: {
    src: "/images/nobre-caipira-marca.jpg",
    alt: "Marca Nobre Caipira do Brasil com coração verde e paisagem rural",
  },
} satisfies Record<string, SiteImage>;

export const navigation: NavItem[] = [
  { label: "Início", href: "#inicio" },
  { label: "Produtos", href: "#produtos" },
  { label: "Nossa história", href: "#historia" },
  { label: "Contato", href: "#contato" },
];

export const benefits: Benefit[] = [
  {
    icon: "✳",
    title: "Cooperativas brasileiras",
    description: "Produtos de comunidades e cooperativas.",
  },
  {
    icon: "♡",
    title: "Preço visível",
    description: "Você monta o pedido sabendo o total.",
  },
  {
    icon: "❧",
    title: "Sabores do cerrado",
    description: "Castanhas, doces, óleos e artesanato.",
  },
  {
    icon: "⌁",
    title: "Compra pelo WhatsApp",
    description: "Pedido confirmado com atendimento humano.",
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/nobrecaipiradobrasil/",
  },
];

export const whatsappNumber = "5511999990886";

export const generalWhatsAppMessage =
  "Olá! Gostaria de conhecer os produtos da Nobre Caipira do Brasil.";
