export const site = {
  name: "Sushino Restaurant",
  phoneDisplay: "(18) 3263-6019",
  whatsappNumber: "551832636019",
  address: {
    street: "Av. José Bonifácio, 660",
    city: "Santo Anastácio - SP",
    zip: "19360-000",
  },
  instagram: "https://www.instagram.com/sushinorestaurant/",
  menuUrl: "https://menu.beefood.com.br/sushino/",
  mapsQuery: "Sushino Restaurant, Av. José Bonifácio, 660, Santo Anastácio - SP",
  hours: "Terça a domingo, das 18h às 23h",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const rodizioPricing = [
  {
    day: "Terça-feira",
    label: "Casal",
    price: "189,90",
    note: "promoção especial para duas pessoas",
    highlight: true,
  },
  {
    day: "Quarta-feira",
    label: "Individual",
    price: "99,90",
    note: "o melhor custo-benefício da semana",
    highlight: true,
  },
  {
    day: "Quinta a domingo",
    label: "Individual",
    price: "119,90",
    note: "rodízio completo todos os dias",
    highlight: false,
  },
  {
    day: "Crianças",
    label: "até 10 anos",
    price: "60,00",
    note: "válido todos os dias",
    highlight: false,
  },
];

const dayNames: Record<number, string> = {
  0: "domingo",
  2: "terça",
  3: "quarta",
  4: "quinta",
  5: "sexta",
  6: "sábado",
};

export function getTodayRodizio() {
  const day = new Date().getDay();

  if (day === 1) {
    return { label: "Hoje é segunda — fechado", price: "Abrimos terça, 18h" };
  }

  const entry =
    day === 2 ? rodizioPricing[0] : day === 3 ? rodizioPricing[1] : rodizioPricing[2];
  const suffix = day === 2 ? "rodízio casal" : day === 3 ? "melhor preço" : "rodízio completo";

  return {
    label: `Hoje é ${dayNames[day]} — ${suffix}`,
    price: `R$ ${entry.price}`,
  };
}

const beefoodItemUrl = (slug: string) => `https://menu.beefood.com.br/sushino/${slug}/`;

export const menuHighlights = [
  {
    name: "Combinado Salmão 2",
    desc: "16 sashimi de salmão, 8 ura de salmão, 8 niguiri de salmão, 4 jyo de salmão e 8 hot philadelphia.",
    price: "135,00",
    tag: "Mais pedido",
    image: "/menu/combinado-salmao-2.jpg",
    url: beefoodItemUrl("combinado-salmao-2"),
  },
  {
    name: "Salmão Grelhado",
    desc: "Salmão grelhado ao ponto, shimeji na manteiga, rúcula fresca e oniguiri.",
    price: "44,00",
    tag: "Mais pedido",
    image: "/menu/salmao-grelhado.jpg",
    url: beefoodItemUrl("salmao-grelhado"),
  },
  {
    name: "Combo Jyo Elite",
    desc: "4 jyo de salmão, 2 jyo tarê e couve, 2 jyo brie, 2 jyo doritos.",
    price: "64,90",
    tag: "Novidade",
    image: "/menu/combo-jyo-elite.jpg",
    url: beefoodItemUrl("combo-jyo-elite"),
  },
  {
    name: "Canapé de Salmão",
    desc: "Pequena entrada sofisticada com base crocante, coberta com salmão fresco e finalizada com creme e temperos delicados.",
    price: "25,90",
    tag: "Novidade",
    image: "/menu/canape-salmao.jpg",
    url: beefoodItemUrl("canape-de-salmao---6-unidades"),
  },
  {
    name: "Carpaccio de Salmão",
    desc: "Fatias finíssimas de salmão fresco, finalizadas com ovas e um toque especial.",
    price: "75,00",
    tag: "Sashimi",
    image: "/menu/carpaccio-salmao.jpg",
    url: beefoodItemUrl("carpaccio-de-salmao"),
  },
];

export const differentiators = [
  {
    title: "Pratos feitos na hora",
    desc: "Cada peça sai fresca da nossa cozinha para a sua mesa, sem espera desnecessária.",
  },
  {
    title: "O rodízio mais querido da região",
    desc: "Avaliação 5.0 no cardápio digital e nota 4,6 no Google, com mais de 5 mil pessoas nos seguindo de perto no Instagram.",
  },
  {
    title: "Bebida e sobremesa inclusas",
    desc: "Seu rodízio já vem completo: do sashimi à sobremesa, sem surpresas na conta.",
  },
];

export const reviews = [
  {
    source: "Google",
    rating: "4,6",
    quote:
      "Um dos rodízios mais bem avaliados de Santo Anastácio, com atendimento acolhedor e pratos sempre fresquinhos.",
  },
  {
    source: "Cardápio Digital",
    rating: "5,0",
    quote:
      "Nota máxima de quem já pediu — combinados generosos e entregas caprichadas direto da cozinha.",
  },
  {
    source: "Instagram",
    rating: "+5 mil seguidores",
    quote:
      "Uma comunidade que acompanha de perto cada novidade do cardápio e cada peça que sai da nossa cozinha.",
  },
];
