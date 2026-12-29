// Catálogo da Nobre Caipira do Brasil: 65 produtos com preço, peso, estoque e foto quando disponível.
// Para atualizar, altere price/stock/weight/image de cada item; card, carrinho e WhatsApp usam esses valores.
export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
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
    "id": 1,
    "slug": "amendoa-de-licuri-c-sal-100g-coopes",
    "name": "Amêndoa de Licuri c/ Sal 100g",
    "category": "Castanhas e amêndoas",
    "price": 12,
    "weight": "100g",
    "stock": 258,
    "image": "https://static.wixstatic.com/media/61b3dd_c5b92c8bd28d42de856126db19b54885~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_c5b92c8bd28d42de856126db19b54885~mv2.png",
    "imageAlt": "Amêndoa de Licuri c/ Sal 100g"
  },
  {
    "id": 2,
    "slug": "amendoa-de-licuri-c-sal-1kg-coopes",
    "name": "Amêndoa de Licuri c/ Sal 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 180,
    "weight": "1Kg",
    "stock": 17,
    "image": "https://static.wixstatic.com/media/61b3dd_e6d56d2101ca40c7ba846645d1456b04~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_e6d56d2101ca40c7ba846645d1456b04~mv2.png",
    "imageAlt": "Amêndoa de Licuri c/ Sal 1Kg"
  },
  {
    "id": 3,
    "slug": "amendoa-de-licuri-caramelizado-c-rapadura-100g-coopes",
    "name": "Amêndoa de Licuri Caramelizado c/ Rapadura 100g",
    "category": "Castanhas e amêndoas",
    "price": 20,
    "weight": "100g",
    "stock": 0,
    "image": "https://static.wixstatic.com/media/61b3dd_cb37d63883eb419685c324ff1b6f316c~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_cb37d63883eb419685c324ff1b6f316c~mv2.png",
    "imageAlt": "Amêndoa de Licuri Caramelizado c/ Rapadura 100g"
  },
  {
    "id": 4,
    "slug": "amendoa-de-licuri-natural-100g-coopes",
    "name": "Amêndoa de Licuri Natural 100g",
    "category": "Castanhas e amêndoas",
    "price": 12,
    "weight": "100g",
    "stock": 3,
    "image": "https://static.wixstatic.com/media/61b3dd_977c479c02f24113b82cfff067b636bd~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_977c479c02f24113b82cfff067b636bd~mv2.png",
    "imageAlt": "Amêndoa de Licuri Natural 100g"
  },
  {
    "id": 5,
    "slug": "acafrao-60-capsulas-copabase",
    "name": "Açafrão 60 cápsulas",
    "category": "Farinhas e grãos",
    "price": 30,
    "weight": "60cápsulas",
    "stock": 11,
    "image": "https://static.wixstatic.com/media/61b3dd_a76d477436d3429aa08e77f47da3d6a1~mv2.webp/v1/fill/w_400,h_400,al_c,q_80,enc_avif,quality_auto/61b3dd_a76d477436d3429aa08e77f47da3d6a1~mv2.webp",
    "imageAlt": "Açafrão 60 cápsulas"
  },
  {
    "id": 6,
    "slug": "acafrao-em-po-70g-copabase",
    "name": "Açafrão em Pó 70g",
    "category": "Farinhas e grãos",
    "price": 15,
    "weight": "70g",
    "stock": 124,
    "image": "https://static.wixstatic.com/media/61b3dd_83524e3b384b4dae93526d93e5dcb955~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_83524e3b384b4dae93526d93e5dcb955~mv2.png",
    "imageAlt": "Açafrão em Pó 70g"
  },
  {
    "id": 7,
    "slug": "acucar-mascavo-500g-copabase",
    "name": "Açúcar Mascavo 500g",
    "category": "Farinhas e grãos",
    "price": 30,
    "weight": "500g",
    "stock": 0,
    "image": "https://static.wixstatic.com/media/61b3dd_b74a64328d334b00ad80ac10a9698dac~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_b74a64328d334b00ad80ac10a9698dac~mv2.png",
    "imageAlt": "Açúcar Mascavo 500g"
  },
  {
    "id": 8,
    "slug": "barutella-180g-nonna-pasqua",
    "name": "Barutella 180g",
    "category": "Molhos e pastas",
    "price": 25,
    "weight": "180g",
    "stock": 69,
    "image": "https://static.wixstatic.com/media/61b3dd_07b2aedc1e8842bda66c67459b60adbc~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_07b2aedc1e8842bda66c67459b60adbc~mv2.png",
    "imageAlt": "Barutella 180g"
  },
  {
    "id": 9,
    "slug": "caixa-redonda-com-tampa-capim-dourado-jalapao",
    "name": "Caixa Redonda com Tampa Capim Dourado",
    "category": "Artesanato",
    "price": 126,
    "weight": null,
    "stock": 0,
    "image": "https://static.wixstatic.com/media/e06a52_8015fa7f6141460f832bb40b6ce0a04d~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/e06a52_8015fa7f6141460f832bb40b6ce0a04d~mv2.png",
    "imageAlt": "Caixa Redonda com Tampa Capim Dourado"
  },
  {
    "id": 10,
    "slug": "castanha-de-baru-100g-copabase",
    "name": "Castanha de Baru 100g",
    "category": "Castanhas e amêndoas",
    "price": 20,
    "weight": "100g",
    "stock": 669,
    "image": "https://static.wixstatic.com/media/61b3dd_cfbb08c232ed4cab9e7431a0885a35b2~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_cfbb08c232ed4cab9e7431a0885a35b2~mv2.png",
    "imageAlt": "Castanha de Baru 100g"
  },
  {
    "id": 11,
    "slug": "castanha-de-baru-1kg-central-do-cerrado",
    "name": "Castanha de Baru 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 184.9,
    "weight": "1Kg",
    "stock": 1,
    "image": "https://static.wixstatic.com/media/61b3dd_b8db97980cd2447e97ba449017222f67~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_b8db97980cd2447e97ba449017222f67~mv2.png",
    "imageAlt": "Castanha de Baru 1Kg"
  },
  {
    "id": 12,
    "slug": "castanha-de-pequi-100g-central-do-cerrado",
    "name": "Castanha de Pequi 100g",
    "category": "Castanhas e amêndoas",
    "price": 25,
    "weight": "100g",
    "stock": 32,
    "image": "https://static.wixstatic.com/media/61b3dd_06eb14b39b804e60a356db0c329652ab~mv2.webp/v1/fill/w_400,h_400,al_c,q_80,enc_avif,quality_auto/61b3dd_06eb14b39b804e60a356db0c329652ab~mv2.webp",
    "imageAlt": "Castanha de Pequi 100g"
  },
  {
    "id": 13,
    "slug": "castanha-de-pequi-1kg-central-do-cerrado",
    "name": "Castanha de Pequi 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 250,
    "weight": "1Kg",
    "stock": 0,
    "image": "https://static.wixstatic.com/media/61b3dd_9daa5751bf1c46ad9ef13aa92ddf3f79~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_9daa5751bf1c46ad9ef13aa92ddf3f79~mv2.png",
    "imageAlt": "Castanha de Pequi 1Kg"
  },
  {
    "id": 14,
    "slug": "castanha-do-brasil-150g-coobay",
    "name": "Castanha do Brasil 150g",
    "category": "Castanhas e amêndoas",
    "price": 30,
    "weight": "150g",
    "stock": 24,
    "image": "https://static.wixstatic.com/media/e06a52_b88fa04b69e64818bdc8f2a162a9c7bc~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/e06a52_b88fa04b69e64818bdc8f2a162a9c7bc~mv2.png",
    "imageAlt": "Castanha do Brasil 150g"
  },
  {
    "id": 15,
    "slug": "castanha-do-brasil-1kg-central-do-cerrado",
    "name": "Castanha do Brasil 1Kg",
    "category": "Castanhas e amêndoas",
    "price": 116.66,
    "weight": "1Kg",
    "stock": 9,
    "image": "https://static.wixstatic.com/media/61b3dd_05c9f48d909a4f6181ff23919e1fc009~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_05c9f48d909a4f6181ff23919e1fc009~mv2.png",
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
    "image": "https://static.wixstatic.com/media/480088_3bfa5a781e06400a8f7706236141ed88~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,enc_avif,quality_auto/480088_3bfa5a781e06400a8f7706236141ed88~mv2.jpg",
    "imageAlt": "CAT_07 (35 cm diâmetro)"
  },
  {
    "id": 17,
    "slug": "cerveja-de-coquinho-azedo-fruit-beer-600ml-grande-sertao",
    "name": "Cerveja de Coquinho Azedo Fruit Beer 600ml",
    "category": "Bebidas",
    "price": 35,
    "weight": "600ml",
    "stock": 0,
    "image": "https://static.wixstatic.com/media/61b3dd_8fa0b44f9e0c41c8a228b7cb272be454~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_8fa0b44f9e0c41c8a228b7cb272be454~mv2.png",
    "imageAlt": "Cerveja de Coquinho Azedo Fruit Beer 600ml"
  },
  {
    "id": 18,
    "slug": "cerveja-de-umbu-saison-farmhouse-ale-lata-473ml-coopercuc",
    "name": "Cerveja de Umbu Saison Farmhouse Ale (Lata) 473ml",
    "category": "Bebidas",
    "price": 30,
    "weight": "473ml",
    "stock": 36,
    "image": "https://static.wixstatic.com/media/61b3dd_e920f8b2af80477182e1707698e4c3fc~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_e920f8b2af80477182e1707698e4c3fc~mv2.png",
    "imageAlt": "Cerveja de Umbu Saison Farmhouse Ale (Lata) 473ml"
  },
  {
    "id": 19,
    "slug": "cerveja-puro-malte-com-umbu-473ml-coopercuc",
    "name": "Cerveja Puro Malte Com Umbu 473ml",
    "category": "Bebidas",
    "price": 30,
    "weight": "473ml",
    "stock": 0,
    "image": "https://static.wixstatic.com/media/61b3dd_78f421974cba47bca6d6be804193ca7f~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_78f421974cba47bca6d6be804193ca7f~mv2.png",
    "imageAlt": "Cerveja Puro Malte Com Umbu 473ml"
  },
  {
    "id": 20,
    "slug": "cerveja-saison-umbu-600ml-coopercuc",
    "name": "Cerveja Saison Umbu 600ml",
    "category": "Bebidas",
    "price": 35,
    "weight": "600ml",
    "stock": 0,
    "image": "https://static.wixstatic.com/media/61b3dd_5545c0a1d3804e948737e5dfd5235d4e~mv2.png/v1/fill/w_400,h_400,al_c,q_85,enc_avif,quality_auto/61b3dd_5545c0a1d3804e948737e5dfd5235d4e~mv2.png",
    "imageAlt": "Cerveja Saison Umbu 600ml"
  },
  {
    "id": 21,
    "slug": "licor-de-pequi-savana-700ml-nonna-pasqua",
    "name": "Licor de Pequi (Savana) 700ml",
    "category": "Bebidas",
    "price": 80,
    "weight": "700ml",
    "stock": 0,
    "image": null,
    "imageAlt": "Licor de Pequi (Savana) 700ml"
  },
  {
    "id": 22,
    "slug": "doce-em-massa-de-umbu-c-banana-barrinha-25g-kit-6un-coopercuc",
    "name": "Doce em Massa de Umbu c/ Banana (Barrinha) 25g (KIT - 6un)",
    "category": "Doces e geleias",
    "price": 19.5,
    "weight": "25g",
    "stock": 0,
    "image": null,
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
    "image": null,
    "imageAlt": "Flocão de Milho Não Transgênico 500g"
  },
  {
    "id": 24,
    "slug": "licor-de-jenipapo-375ml-santana",
    "name": "Licor de Jenipapo 375ml",
    "category": "Bebidas",
    "price": 65,
    "weight": "375ml",
    "stock": null,
    "image": null,
    "imageAlt": "Licor de Jenipapo 375ml"
  },
  {
    "id": 25,
    "slug": "oleo-de-buriti-200ml-central-do-cerrado",
    "name": "Óleo de Buriti 200ml",
    "category": "Óleos",
    "price": 45,
    "weight": "200ml",
    "stock": 0,
    "image": null,
    "imageAlt": "Óleo de Buriti 200ml"
  },
  {
    "id": 26,
    "slug": "oleo-de-amendoa-macauba-para-cabelo-30ml-cooperriachao",
    "name": "Óleo de Amêndoa Macaúba para Cabelo 30ml",
    "category": "Cuidados e sabões",
    "price": 10,
    "weight": "30ml",
    "stock": null,
    "image": null,
    "imageAlt": "Óleo de Amêndoa Macaúba para Cabelo 30ml"
  },
  {
    "id": 27,
    "slug": "mini-kit-pastinhas-95g-sitio-boca-do-mato",
    "name": "Mini Kit Pastinhas 95g",
    "category": "Kits",
    "price": 45,
    "weight": "95g",
    "stock": null,
    "image": null,
    "imageAlt": "Mini Kit Pastinhas 95g"
  },
  {
    "id": 28,
    "slug": "molho-de-pequi-c-pimenta-240g-sitio-boca-do-mato",
    "name": "Molho de Pequi c/ Pimenta 240g",
    "category": "Molhos e pastas",
    "price": 30,
    "weight": "240g",
    "stock": null,
    "image": null,
    "imageAlt": "Molho de Pequi c/ Pimenta 240g"
  },
  {
    "id": 29,
    "slug": "mini-condicionador-coco-macauba-30ml-cooperriachao",
    "name": "Mini Condicionador Coco Macaúba 30ml",
    "category": "Cuidados e sabões",
    "price": 10,
    "weight": "30ml",
    "stock": null,
    "image": null,
    "imageAlt": "Mini Condicionador Coco Macaúba 30ml"
  },
  {
    "id": 30,
    "slug": "farinha-de-mesocarpo-de-coco-babacu-200g-coopaesp",
    "name": "Farinha de Mesocarpo de Coco Babaçu 200g",
    "category": "Farinhas e grãos",
    "price": 12,
    "weight": "200g",
    "stock": null,
    "image": null,
    "imageAlt": "Farinha de Mesocarpo de Coco Babaçu 200g"
  },
  {
    "id": 31,
    "slug": "pesto-de-shitake-c-baru-130g-nonna-pasqua",
    "name": "Pesto de Shitake c/ Baru 130g",
    "category": "Molhos e pastas",
    "price": 25,
    "weight": "130g",
    "stock": null,
    "image": null,
    "imageAlt": "Pesto de Shitake c/ Baru 130g"
  },
  {
    "id": 32,
    "slug": "kit-amendoa-de-licuri-natural-rapadura-e-salgada-100g-3un-coopes",
    "name": "KIT - Amêndoa de Licuri Natural, Rapadura e Salgada 100g (3un)",
    "category": "Kits",
    "price": 45,
    "weight": "100g",
    "stock": 0,
    "image": null,
    "imageAlt": "KIT"
  },
  {
    "id": 33,
    "slug": "urucum-colorifico-100g-copabase",
    "name": "Urucum (Colorífico) 100g",
    "category": "Farinhas e grãos",
    "price": 12,
    "weight": "100g",
    "stock": null,
    "image": null,
    "imageAlt": "Urucum (Colorífico) 100g"
  },
  {
    "id": 34,
    "slug": "licor-de-baru-baruzetto-700ml-nonna-pasqua",
    "name": "Licor de Baru (Baruzetto) 700ml",
    "category": "Bebidas",
    "price": 95,
    "weight": "700ml",
    "stock": null,
    "image": null,
    "imageAlt": "Licor de Baru (Baruzetto) 700ml"
  },
  {
    "id": 35,
    "slug": "sousplat-porta-prato-capim-dourado-jalapao",
    "name": "Sousplat (Porta Prato) Capim Dourado",
    "category": "Artesanato",
    "price": 150,
    "weight": null,
    "stock": null,
    "image": null,
    "imageAlt": "Sousplat (Porta Prato) Capim Dourado"
  },
  {
    "id": 36,
    "slug": "pasta-de-pequi-200g-sitio-boca-do-mato",
    "name": "Pasta de Pequi 200g",
    "category": "Molhos e pastas",
    "price": 35,
    "weight": "200g",
    "stock": null,
    "image": null,
    "imageAlt": "Pasta de Pequi 200g"
  },
  {
    "id": 37,
    "slug": "licor-de-tamarindo-375ml-santana",
    "name": "Licor de Tamarindo 375ml",
    "category": "Bebidas",
    "price": 65,
    "weight": "375ml",
    "stock": null,
    "image": null,
    "imageAlt": "Licor de Tamarindo 375ml"
  },
  {
    "id": 38,
    "slug": "mix-de-castanhas-do-brasil-baru-e-licuri-50g-central-do-cerrado",
    "name": "Mix de Castanhas do Brasil, Baru e Licuri 50g",
    "category": "Castanhas e amêndoas",
    "price": 10,
    "weight": "50g",
    "stock": null,
    "image": null,
    "imageAlt": "Mix de Castanhas do Brasil, Baru e Licuri 50g"
  },
  {
    "id": 39,
    "slug": "porta-copo-capim-dourado-jalapao",
    "name": "Porta Copo Capim Dourado",
    "category": "Artesanato",
    "price": 30,
    "weight": null,
    "stock": null,
    "image": null,
    "imageAlt": "Porta Copo Capim Dourado"
  },
  {
    "id": 40,
    "slug": "mini-kit-de-geleias-de-frutas-da-caatinga-146g-coopercuc",
    "name": "Mini Kit de Geleias de Frutas da Caatinga 146g",
    "category": "Kits",
    "price": 45,
    "weight": "146g",
    "stock": null,
    "image": null,
    "imageAlt": "Mini Kit de Geleias de Frutas da Caatinga 146g"
  },
  {
    "id": 41,
    "slug": "mandala-de-capim-dourado-38-cm-jalapao",
    "name": "Mandala de Capim Dourado 38 cm",
    "category": "Artesanato",
    "price": 230,
    "weight": "38cm",
    "stock": null,
    "image": null,
    "imageAlt": "Mandala de Capim Dourado 38 cm"
  },
  {
    "id": 42,
    "slug": "doce-de-umbu-230g-coopercuc",
    "name": "Doce de Umbu 230g",
    "category": "Doces e geleias",
    "price": 25,
    "weight": "230g",
    "stock": 0,
    "image": null,
    "imageAlt": "Doce de Umbu 230g"
  },
  {
    "id": 43,
    "slug": "pasta-de-pequi-200g-oferta-sitio-boca-do-mato",
    "name": "Pasta de Pequi 200g (oferta)",
    "category": "Molhos e pastas",
    "price": 31.5,
    "weight": "200g",
    "stock": null,
    "image": null,
    "imageAlt": "Pasta de Pequi 200g (oferta)"
  },
  {
    "id": 44,
    "slug": "doce-em-massa-de-umbu-barrinha-kit-6un-150g-coopercuc",
    "name": "Doce em Massa de Umbu Barrinha (Kit 6un) 150g",
    "category": "Doces e geleias",
    "price": 17.9,
    "weight": "6un",
    "stock": null,
    "image": null,
    "imageAlt": "Doce em Massa de Umbu Barrinha (Kit 6un) 150g"
  },
  {
    "id": 45,
    "slug": "molho-de-pequi-condimentado-240g-sitio-boca-do-mato",
    "name": "Molho de Pequi Condimentado 240g",
    "category": "Molhos e pastas",
    "price": 30,
    "weight": "240g",
    "stock": null,
    "image": null,
    "imageAlt": "Molho de Pequi Condimentado 240g"
  },
  {
    "id": 46,
    "slug": "farinha-de-mandioca-500g-copabase",
    "name": "Farinha de Mandioca 500g",
    "category": "Farinhas e grãos",
    "price": 15,
    "weight": "500g",
    "stock": null,
    "image": null,
    "imageAlt": "Farinha de Mandioca 500g"
  },
  {
    "id": 47,
    "slug": "farinha-de-jatoba-100g-central-do-cerrado",
    "name": "Farinha de Jatobá 100g",
    "category": "Farinhas e grãos",
    "price": 20,
    "weight": "100g",
    "stock": null,
    "image": null,
    "imageAlt": "Farinha de Jatobá 100g"
  },
  {
    "id": 48,
    "slug": "doce-de-goiaba-cremoso-230g-coopercuc",
    "name": "Doce de Goiaba Cremoso 230g",
    "category": "Doces e geleias",
    "price": 25,
    "weight": "230g",
    "stock": null,
    "image": null,
    "imageAlt": "Doce de Goiaba Cremoso 230g"
  },
  {
    "id": 49,
    "slug": "kit-flocao-de-milho-nao-transgenico-500g-5un-copirece",
    "name": "KIT - Flocão de Milho Não Transgênico 500g (5un)",
    "category": "Kits",
    "price": 32.5,
    "weight": "500g",
    "stock": null,
    "image": null,
    "imageAlt": "KIT"
  },
  {
    "id": 50,
    "slug": "sabonete-de-coco-babacu-com-lavanda-90g-coppalj",
    "name": "Sabonete de Coco Babaçu com Lavanda 90g",
    "category": "Cuidados e sabões",
    "price": 7,
    "weight": "90g",
    "stock": null,
    "image": null,
    "imageAlt": "Sabonete de Coco Babaçu com Lavanda 90g"
  },
  {
    "id": 51,
    "slug": "geleia-organica-de-umbu-240g-coopercuc",
    "name": "Geleia Orgânica de Umbu 240g",
    "category": "Doces e geleias",
    "price": 33.62,
    "weight": "240g",
    "stock": null,
    "image": null,
    "imageAlt": "Geleia Orgânica de Umbu 240g"
  },
  {
    "id": 52,
    "slug": "polpa-de-pequi-em-conserva-100g-sertao-veredas",
    "name": "Polpa de Pequi em Conserva 100g",
    "category": "Molhos e pastas",
    "price": 40,
    "weight": "100g",
    "stock": null,
    "image": null,
    "imageAlt": "Polpa de Pequi em Conserva 100g"
  },
  {
    "id": 53,
    "slug": "doce-em-massa-de-umbu-barrinha-25g-coopercuc",
    "name": "Doce em Massa de Umbu (Barrinha) 25g",
    "category": "Doces e geleias",
    "price": 4,
    "weight": "25g",
    "stock": null,
    "image": null,
    "imageAlt": "Doce em Massa de Umbu (Barrinha) 25g"
  },
  {
    "id": 54,
    "slug": "sabao-de-coco-babacu-1kg-coppalj",
    "name": "Sabão de Coco Babaçu 1kg",
    "category": "Cuidados e sabões",
    "price": 35,
    "weight": "1kg",
    "stock": null,
    "image": null,
    "imageAlt": "Sabão de Coco Babaçu 1kg"
  },
  {
    "id": 55,
    "slug": "oleo-de-coco-babacu-organico-refinado-3-3l-coppalj",
    "name": "Óleo de Coco Babaçu Orgânico Refinado 3,3L",
    "category": "Óleos",
    "price": 150,
    "weight": "3,3L",
    "stock": null,
    "image": null,
    "imageAlt": "Óleo de Coco Babaçu Orgânico Refinado 3,3L"
  },
  {
    "id": 56,
    "slug": "oleo-de-coco-babacu-organico-refinado-350ml-coppalj",
    "name": "Óleo de Coco Babaçu Orgânico Refinado 350ml",
    "category": "Óleos",
    "price": 32,
    "weight": "350ml",
    "stock": null,
    "image": null,
    "imageAlt": "Óleo de Coco Babaçu Orgânico Refinado 350ml"
  },
  {
    "id": 57,
    "slug": "oleo-de-pequi-200ml-central-do-cerrado",
    "name": "Óleo de Pequi 200ml",
    "category": "Óleos",
    "price": 18.9,
    "weight": "200ml",
    "stock": null,
    "image": null,
    "imageAlt": "Óleo de Pequi 200ml"
  },
  {
    "id": 58,
    "slug": "oleo-de-coco-babacu-organico-refinado-1l-coppalj",
    "name": "Óleo de Coco Babaçu Orgânico Refinado 1L",
    "category": "Óleos",
    "price": 50,
    "weight": "1L",
    "stock": null,
    "image": null,
    "imageAlt": "Óleo de Coco Babaçu Orgânico Refinado 1L"
  },
  {
    "id": 59,
    "slug": "oleo-de-pequi-1l-central-do-cerrado",
    "name": "Óleo de Pequi 1L",
    "category": "Óleos",
    "price": 120,
    "weight": "1L",
    "stock": null,
    "image": null,
    "imageAlt": "Óleo de Pequi 1L"
  },
  {
    "id": 60,
    "slug": "kit-flocao-de-milho-crioulo-vermelho-nao-transgenico-500g-3un-copirece",
    "name": "KIT Flocão de Milho Crioulo Vermelho Não Transgênico 500g (3un)",
    "category": "Kits",
    "price": 30,
    "weight": "500g",
    "stock": null,
    "image": null,
    "imageAlt": "KIT Flocão de Milho Crioulo Vermelho Não Transgênico 500g (3un)"
  },
  {
    "id": 61,
    "slug": "mini-kit-de-geleias-de-frutas-do-brasil-142g-coopercuc",
    "name": "Mini Kit de Geleias de Frutas do Brasil 142g",
    "category": "Kits",
    "price": 45,
    "weight": "142g",
    "stock": null,
    "image": null,
    "imageAlt": "Mini Kit de Geleias de Frutas do Brasil 142g"
  },
  {
    "id": 62,
    "slug": "doce-de-umbu-em-corte-300g-coopercuc",
    "name": "Doce de Umbu em Corte 300g",
    "category": "Doces e geleias",
    "price": 30,
    "weight": "300g",
    "stock": null,
    "image": null,
    "imageAlt": "Doce de Umbu em Corte 300g"
  },
  {
    "id": 63,
    "slug": "farinha-de-mesocarpo-de-coco-babacu-500g-coopaesp",
    "name": "Farinha de Mesocarpo de Coco Babaçu 500g",
    "category": "Farinhas e grãos",
    "price": 25,
    "weight": "500g",
    "stock": null,
    "image": null,
    "imageAlt": "Farinha de Mesocarpo de Coco Babaçu 500g"
  },
  {
    "id": 64,
    "slug": "geleia-de-maracuja-da-caatinga-240g-coopercuc",
    "name": "Geleia de Maracujá da Caatinga 240g",
    "category": "Doces e geleias",
    "price": 35,
    "weight": "240g",
    "stock": null,
    "image": null,
    "imageAlt": "Geleia de Maracujá da Caatinga 240g"
  },
  {
    "id": 65,
    "slug": "kit-flocao-de-milho-nao-transgenico-500g-3un-copirece",
    "name": "KIT - Flocão de Milho Não Transgênico 500g (3un)",
    "category": "Kits",
    "price": 19.5,
    "weight": "500g",
    "stock": null,
    "image": null,
    "imageAlt": "KIT"
  }
];
