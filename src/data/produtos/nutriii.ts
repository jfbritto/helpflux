import type { Product } from "../types";
import logo from "@/assets/produtos/nutriii/logo.svg";
import agenda from "@/assets/produtos/nutriii/painel-agenda.webp";
import plano from "@/assets/produtos/nutriii/painel-plano-editor.webp";
import avaliacao from "@/assets/produtos/nutriii/painel-avaliacao.webp";
import financeiro from "@/assets/produtos/nutriii/painel-financeiro.webp";
import planoPdf from "@/assets/produtos/nutriii/plano-pdf.webp";
import appPlano from "@/assets/produtos/nutriii/app-plano.webp";
import appDiario from "@/assets/produtos/nutriii/app-diario.webp";

/*
 * Fontes: o site nutriii.com.br (home e perguntas frequentes), as fichas do
 * app na App Store e no Google Play, conferidos em 24/12/2026, e o
 * repositório nutriii (CLAUDE.md e app/Support/SiteFaq.php).
 * Estágio: cadastro aberto, com 30 dias grátis, e app nas duas lojas. A IA
 * só transcreve o que a equipe dita: nada aqui diz que ela sugere.
 * Capturas: public/images/site do repositório, as mesmas do site, com o
 * "Consultório Velunora", fictício.
 * Logo: resources/brand/symbol.svg do repositório.
 */
export const nutriii: Product = {
  slug: "nutriii",
  name: "Nutriii",
  area: "saude",
  site: "https://nutriii.com.br",
  logo,
  logoKind: "tile",
  tagline: "O consultório de nutrição inteiro num lugar só",
  summary:
    "Pacientes, agenda, prontuário, avaliação, exames, plano alimentar, prescrições e financeiro para o nutricionista clínico, com um app que acompanha o paciente entre as consultas.",
  highlights: [
    "Plano alimentar com medidas caseiras, substituições e o PDF com o logo e o CRN do consultório",
    "App para o paciente, com o plano que abre sem internet, e para o nutricionista",
    "Prontuário em que o registro finalizado só muda por adendo, com a trilha de quem acessou",
    "Avaliação e exames com a referência de cada população e a evolução em gráfico",
    "Financeiro com pacotes, parcelas, recibos em PDF e o resumo do ano",
  ],
  audience: ["Nutricionistas clínicos", "Consultórios com equipe", "Secretárias", "Pacientes"],
  platforms: ["web", "ios", "android"],
  platformNote:
    "Painel no navegador e app na App Store e no Google Play, com o modo do paciente e o do nutricionista.",
  shot: {
    src: agenda,
    alt: "Agenda da semana de um consultório no Nutriii, com as consultas por tipo e situação, com dados fictícios",
    kind: "desktop",
  },
  mobileShot: {
    src: appPlano,
    alt: "Plano alimentar do dia aberto no app do paciente, com as opções de cada refeição",
    kind: "mobile",
    comBarraDeStatus: true,
  },
  page: {
    metaTitle: "Nutriii: sistema e app para o consultório de nutrição | HelpFlux",
    metaDescription:
      "Conheça o Nutriii, da HelpFlux: agenda, prontuário, avaliação, exames, plano alimentar, prescrições e financeiro para nutricionistas, com app para o paciente.",
    lead: "O Nutriii acompanha o atendimento antes, durante e depois da consulta: da agenda ao plano alimentar, do prontuário ao recibo. Entre uma consulta e outra, o paciente segue o plano pelo app.",
    problemTitle: "Quando a consulta se divide entre vários programas",
    problem: [
      "A ficha numa ferramenta, a agenda em outra, o plano alimentar montado à parte e o PDF ajustado à mão. A consulta passa mais tempo na papelada do que no paciente.",
      "No Nutriii, o consultório inteiro fica num lugar só. O plano sai em PDF com a marca do consultório, o paciente vê o que você liberar e o recibo sai do mesmo sistema.",
    ],
    features: [
      {
        title: "Plano alimentar montado pelo teclado",
        description:
          "Busca na TACO, no IBGE e na USDA, medidas caseiras, opções por refeição e substituições sugeridas, com os totais do dia e a adequação às DRIs enquanto você monta. Modelos e a cópia do plano anterior encurtam o caminho.",
        shot: {
          src: plano,
          alt: "Editor do plano alimentar no Nutriii, com as refeições, as medidas caseiras e os totais do dia, com dados fictícios",
          kind: "desktop",
        },
      },
      {
        title: "O paciente acompanha pelo app",
        description:
          "O plano do dia abre sem internet, o diário recebe a foto da refeição, e o peso, a água, as metas e as consultas ficam à mão. Quem não quer instalar nada vê o que você liberar por um link com PIN.",
        shot: {
          src: appDiario,
          alt: "Diário alimentar no app do paciente, com a foto do almoço e o que foi comido",
          kind: "mobile",
          comBarraDeStatus: true,
        },
      },
      {
        title: "Avaliação e exames com referência",
        description:
          "Dobras, bioimpedância, curvas da OMS para crianças e adolescentes, gestante e gasto energético, com a evolução em gráfico. Nos exames, cada valor é comparado com a faixa de referência, e o que está fora fica sinalizado.",
        shot: {
          src: avaliacao,
          alt: "Gráficos de evolução de peso, IMC, gordura e cintura de uma paciente fictícia",
          kind: "desktop",
        },
      },
      {
        title: "Financeiro do consultório",
        description:
          "Entradas e saídas por categoria e forma de pagamento, pacotes com as sessões e as parcelas, recibos em PDF e os 12 meses lado a lado. O pagamento pode ser registrado pela própria consulta.",
        shot: {
          src: financeiro,
          alt: "Movimentações do mês no financeiro do Nutriii, com consultas, pacotes e despesas, com dados fictícios",
          kind: "desktop",
        },
      },
      {
        title: "PDF com a marca do consultório",
        description:
          "O plano, as orientações, as prescrições e os documentos saem com o logo, a cor, o nome e o CRN de quem atende.",
        shot: {
          src: planoPdf,
          alt: "Duas páginas do PDF de um plano alimentar com a marca de um consultório fictício",
          kind: "desktop",
        },
      },
      {
        title: "Agenda que lembra o paciente",
        description:
          "Vários calendários, bloqueios e repetição. O lembrete sai por e-mail e, com um toque, pelo WhatsApp, com o link para confirmar ou desmarcar. A pré-consulta também vai por link.",
      },
      {
        title: "Prontuário protegido",
        description:
          "O registro finalizado não muda: a correção vira um adendo, com data, autor e CRN. Fica registrado quem abriu cada prontuário, e a secretária nunca o vê.",
      },
      {
        title: "Mudança em etapas",
        description:
          "Quem vem de outra plataforma traz o cadastro por planilha, os PDFs do prontuário antigo, o histórico de medidas e a planilha de atendimentos, cada etapa com prévia.",
      },
    ],
    audienceDetail: [
      {
        title: "Nutricionistas clínicos",
        description:
          "Montam avaliação, plano alimentar e prescrições durante a consulta, no computador ou no app.",
      },
      {
        title: "Consultórios com equipe",
        description:
          "Cada nutricionista tem o próprio acesso e, por padrão, vê só os próprios pacientes.",
      },
      {
        title: "Secretárias",
        description:
          "Cuidam da agenda, do cadastro e do financeiro, sem acesso ao prontuário.",
      },
      {
        title: "Pacientes",
        description:
          "Entram no app com o convite do consultório e acompanham o plano no dia a dia.",
      },
    ],
    faq: [
      {
        q: "O Nutriii já está aberto para todos?",
        a: "Sim. A conta é criada no site do Nutriii, com 30 dias grátis e sem cartão de crédito.",
      },
      {
        q: "O paciente tem um app?",
        a: "Tem, na App Store e no Google Play. O paciente entra com o convite do consultório, e o mesmo app tem o modo do nutricionista.",
      },
      {
        q: "A secretária vê o prontuário?",
        a: "Não. Ela cuida da agenda, do cadastro e do financeiro. O prontuário, a avaliação, os exames e o plano ficam só com os nutricionistas.",
      },
      {
        q: "O Nutriii usa inteligência artificial?",
        a: "Só para transformar em texto o que a equipe dita, e se o titular do consultório ligar o recurso. Ela não resume, não sugere e não decide nada, e o áudio não fica guardado.",
      },
      {
        q: "Dá para trazer os pacientes de outra plataforma?",
        a: "Dá, em etapas, por planilha e por PDF. O Nutriii nunca pede a senha da plataforma antiga.",
      },
      {
        q: "Quanto custa?",
        a: "Um valor por profissional clínico, por mês, e a secretária não paga. Os valores estão na página de preços do site do Nutriii.",
      },
    ],
  },
};
