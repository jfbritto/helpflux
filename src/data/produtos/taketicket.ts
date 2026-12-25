import type { Product } from "../types";
import logo from "@/assets/produtos/taketicket/logo.svg";
import evento from "@/assets/produtos/taketicket/pagina-do-evento.webp";
import ingressos from "@/assets/produtos/taketicket/ingressos-e-meia-entrada.webp";
import painel from "@/assets/produtos/taketicket/painel.webp";
import checkin from "@/assets/produtos/taketicket/check-in.webp";

/*
 * Fontes: o site taketicket.com.br (home, /para-organizadores, /ajuda e a
 * política de reembolso, conferidos em 24/12/2026) e o repositório
 * taketicket (CLAUDE.md e docs/RETOMADA.md).
 * Estágio: vendas no ar, com organizadores parceiros (sem cadastro aberto).
 * App na App Store e no Google Play, fichas conferidas em 25/12/2026.
 * Capturas: quadros dos vídeos da central de ajuda, com o evento fictício
 * "Noite Aurora". A home do site mostra eventos de verdade e ficou de fora.
 */
export const taketicket: Product = {
  slug: "taketicket",
  name: "TakeTicket",
  area: "eventos",
  site: "https://taketicket.com.br",
  logo,
  logoKind: "icon",
  tagline: "Ingressos vendidos por Pix ou cartão, do anúncio do evento à portaria",
  summary:
    "Plataforma de venda de ingressos para shows, festas e eventos. O público paga por Pix ou cartão e recebe o ingresso com QR code, e a parte do organizador vai direto para a conta dele.",
  highlights: [
    "Página do evento com tipos de ingresso, lotes e período de venda",
    "Pix com confirmação na hora ou cartão, com o ingresso por e-mail e no celular",
    "Repasse direto: a parte do organizador é separada na própria cobrança",
    "Meia-entrada criada com um botão, com aviso enquanto faltar para os 40% da lei",
    "Check-in na portaria com a câmera do celular",
  ],
  audience: ["Produtores de eventos", "Artistas e turnês", "Casas de show", "Público"],
  platforms: ["web", "ios", "android"],
  platformNote:
    "Funciona no navegador do computador e do celular. Também tem app na App Store e no Google Play, para o público e para a portaria.",
  shot: {
    src: evento,
    alt: "Página de um evento fictício no TakeTicket, com a data, o local e a escolha dos ingressos",
    kind: "desktop",
  },
  page: {
    metaTitle: "TakeTicket: venda de ingressos para shows e eventos | HelpFlux",
    metaDescription:
      "Conheça o TakeTicket, da HelpFlux: venda de ingressos por Pix e cartão, repasse direto ao organizador, meia-entrada, lotes e check-in por QR code.",
    lead: "O TakeTicket cuida da venda do ingresso à entrada do público. O organizador monta o evento e acompanha as vendas num painel, e quem compra só precisa mostrar o QR code na porta.",
    problemTitle: "Quando vender o ingresso dá mais trabalho que o show",
    problem: [
      "Comprovante conferido um a um, lista de nomes na porta e dinheiro parado até alguém fazer o acerto. A organização passa os dias antes do evento cuidando de planilha.",
      "No TakeTicket, o pagamento aprovado já vira ingresso, a parte do organizador segue para a conta dele e a equipe da portaria confere cada entrada pelo celular.",
    ],
    features: [
      {
        title: "Ingressos, lotes e meia-entrada",
        description:
          "Um tipo de ingresso para cada preço, com quantidade e período de venda próprios. Um botão cria a meia-entrada de cada tipo, e o painel avisa enquanto faltar para chegar aos 40% da Lei 12.933/2013.",
        shot: {
          src: ingressos,
          alt: "Edição dos ingressos de um evento fictício, com a cota de 40% de meia-entrada atendida",
          kind: "desktop",
        },
      },
      {
        title: "Vendas acompanhadas ao vivo",
        description:
          "O painel mostra quantas pessoas estão na página do evento, as vendas do dia e quando o dinheiro cai. A lista de participantes pode ser exportada quando precisar.",
        shot: {
          src: painel,
          alt: "Visão geral do painel do organizador, com participantes, check-in e o próximo evento, com dados fictícios",
          kind: "desktop",
        },
      },
      {
        title: "Portaria pelo celular",
        description:
          "A equipe lê o QR code com a câmera ou busca pelo código e pelo nome. Quem está na portaria vê só o check-in e a lista de participantes, nada de vendas.",
        shot: {
          src: checkin,
          alt: "Tela de check-in de um evento fictício, com a leitura do QR code e a busca por código ou nome",
          kind: "desktop",
        },
      },
      {
        title: "Repasse direto ao organizador",
        description:
          "O Asaas separa a parte do organizador na própria cobrança e manda para a conta dele. No Pix, o dinheiro cai na hora; no cartão, na data de crédito.",
      },
      {
        title: "Taxa combinada, sem mensalidade",
        description:
          "A taxa é um percentual de cada ingresso pago, combinado antes do primeiro evento, assim como quem paga: o público ou o organizador.",
      },
      {
        title: "Central de ajuda com vídeos",
        description:
          "Guias curtos, quase todos com vídeo narrado, levam do cadastro ao primeiro ingresso vendido, passando pela portaria e pelos repasses.",
      },
    ],
    audienceDetail: [
      {
        title: "Produtores de eventos",
        description:
          "Publicam o evento, abrem os lotes e acompanham as vendas e os repasses.",
      },
      {
        title: "Artistas e turnês",
        description: "Vendem várias datas e cidades, cada uma com a sua página.",
      },
      {
        title: "Equipe da portaria",
        description:
          "Entra com o próprio acesso e confere os ingressos pelo celular.",
      },
      {
        title: "Público",
        description:
          "Compra por Pix ou cartão e leva o ingresso no celular, sem imprimir.",
      },
    ],
    faq: [
      {
        q: "Qualquer pessoa já pode vender pelo TakeTicket?",
        a: "Por enquanto, o TakeTicket trabalha com organizadores parceiros. Conte sobre o seu evento pela página para organizadores, e a equipe responde.",
      },
      {
        q: "Quais são as formas de pagamento?",
        a: "Pix, com confirmação na hora, e cartão. O ingresso chega por e-mail assim que o pagamento é aprovado.",
      },
      {
        q: "Quando o organizador recebe?",
        a: "No Pix, na hora em que o pagamento é confirmado. No cartão, na data de crédito. O valor vai direto para a conta do organizador no Asaas.",
      },
      {
        q: "Quanto custa?",
        a: "Não há mensalidade. A taxa é um percentual de cada ingresso pago, combinado com a equipe antes do primeiro evento.",
      },
      {
        q: "Tem aplicativo?",
        a: "Sim, grátis na App Store e no Google Play. Os ingressos abrem mesmo sem internet, e a equipe da portaria lê o QR code mesmo com sinal ruim. Quem prefere não instalar usa tudo pelo navegador do celular.",
      },
      {
        q: "Quem faz o TakeTicket?",
        a: "É uma parceria: a HelpFlux desenvolve a plataforma, e a Ciriguela Sound traz a experiência de palco e de produção dos shows.",
      },
    ],
  },
};
