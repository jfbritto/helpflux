import type { Product } from "../types";
import logo from "@/assets/produtos/helpcheck/logo.svg";
import painel from "@/assets/produtos/helpcheck/painel-inicio.webp";
import checklist from "@/assets/produtos/helpcheck/app-checklist.webp";
import relatorio from "@/assets/produtos/helpcheck/relatorio-pdf.webp";
import rotulo from "@/assets/produtos/helpcheck/painel-rotulo.webp";
import portal from "@/assets/produtos/helpcheck/portal-inicio.webp";
import planos from "@/assets/produtos/helpcheck/painel-planos.webp";

/*
 * Fontes: helpcheck.com.br (home e perguntas frequentes) e as fichas do app
 * na App Store e no Google Play, conferidos em 24/12/2026, e o repositório
 * helpcheck. Capturas do próprio site (public/images/site), com a
 * "Consultoria Velunora", fictícia.
 */
export const helpcheck: Product = {
  slug: "helpcheck",
  name: "HelpCheck",
  area: "hospitalidade",
  site: "https://helpcheck.com.br",
  logo,
  logoKind: "tile",
  tagline: "A visita técnica do consultor de alimentos, do checklist ao relatório, mesmo sem sinal",
  summary:
    "App e painel para consultores de segurança de alimentos: checklist com nota ao vivo, foto em cada item, plano de ação e relatório em PDF com a marca da consultoria.",
  highlights: [
    "Checklist com respostas conforme, parcial, não conforme e não se aplica, e nota calculada na hora",
    "Modelos prontos da RDC 216/2004 e da CVS 3/2026 (SP), além de modelos próprios",
    "Foto presa ao item e plano de ação com responsável, prazo e prioridade",
    "Relatório em PDF com a marca da consultoria, enviado ao cliente por e-mail ou link",
    "Rótulo nutricional, ficha técnica e custo das receitas do cliente",
  ],
  audience: [
    "Nutricionistas consultoras",
    "Consultorias de segurança de alimentos",
    "Serviços de alimentação com responsável técnica",
  ],
  platforms: ["web", "ios", "android"],
  platformNote:
    "Painel no navegador e app na App Store e no Google Play, com a mesma conta.",
  shot: {
    src: painel,
    alt: "Painel da consultoria no HelpCheck com visitas no mês, média de pontuação, planos de ação e agenda, com dados fictícios",
    kind: "desktop",
  },
  mobileShot: {
    src: checklist,
    alt: "Checklist da RDC 216/2004 no celular, com nota parcial e as opções C, PC, NC e NA",
    kind: "mobile",
    comBarraDeStatus: true,
  },
  page: {
    metaTitle:
      "HelpCheck: checklist de boas práticas para consultores de alimentos | HelpFlux",
    metaDescription:
      "Conheça o HelpCheck, da HelpFlux: app de visita técnica que funciona sem sinal, com checklist, nota ao vivo, plano de ação e relatório em PDF com a marca da consultoria.",
    lead: "O HelpCheck foi feito para quem visita cozinhas e serviços de alimentação: o checklist é preenchido no celular durante a visita, mesmo sem internet, e vira um relatório em PDF, sem retrabalho à noite.",
    problemTitle: "Quando a visita termina e o trabalho continua",
    problem: [
      "Papel e prancheta na visita, fotos perdidas no WhatsApp, relatório montado à noite no editor de texto e plano de ação que ninguém cobra. Além disso, o documento do cliente vence sem aviso.",
      "No HelpCheck, as respostas, as fotos e as não conformidades ficam presas ao item do checklist. A nota é calculada na hora, cada ação ganha responsável e prazo, e o relatório sai com a marca da consultoria.",
    ],
    features: [
      {
        title: "Checklist com nota ao vivo",
        description:
          "Respostas conforme, parcial, não conforme e não se aplica, com pesos e nota por seção e no total. Os modelos da RDC 216/2004 e da CVS 3/2026 (SP) já vêm prontos, e a consultoria pode criar os próprios, com versões.",
        shot: {
          src: checklist,
          alt: "Itens do checklist com as respostas C, PC, NC e NA e botões de observação e foto",
          kind: "mobile",
          comBarraDeStatus: true,
        },
      },
      {
        title: "Relatório em PDF com a sua marca",
        description:
          "Leva fotos, nota por seção, planos de ação e assinaturas feitas com o dedo na tela. O cliente recebe por e-mail ou por link, sem precisar criar conta.",
        shot: {
          src: relatorio,
          alt: "Duas páginas de um relatório de visita técnica com pontuação, itens avaliados e foto de uma não conformidade",
          kind: "desktop",
        },
      },
      {
        title: "Plano de ação 5W2H",
        description:
          "Cada não conformidade pode virar uma ação ainda durante a visita, com responsável, prazo e prioridade. Um aviso diário mostra o que venceu, e o cliente registra a evidência pelo portal.",
        shot: {
          src: planos,
          alt: "Lista de planos de ação com situação, prazo e cliente, com dados fictícios",
          kind: "desktop",
        },
      },
      {
        title: "Visita sem internet",
        description:
          "Depois de baixar os clientes e os modelos, a visita inteira pode ser feita sem sinal: checklist, fotos, planos e assinaturas. Tudo sobe sozinho quando a conexão volta.",
      },
      {
        title: "Portal do cliente",
        description:
          "O cliente vê os relatórios, os planos de ação e o que a consultoria publicar para ele, num portal com a marca dela ou no próprio app, sem custo extra por acesso.",
        shot: {
          src: portal,
          alt: "Portal do cliente no HelpCheck, com o último relatório, a próxima visita e os planos de ação, com dados fictícios",
          kind: "desktop",
        },
      },
      {
        title: "Food tech: da receita ao rótulo",
        description:
          "A receita é montada com ingredientes da TACO, do IBGE e do USDA e gera o rótulo nutricional pela RDC 429/2020 e pela IN 75/2020, a ficha técnica, o custo e o preço de venda.",
        shot: {
          src: rotulo,
          alt: "Rótulo nutricional de um bolo de cenoura fictício, com a tabela, a lupa de alto em açúcar e os alergênicos",
          kind: "desktop",
        },
      },
      {
        title: "Agenda da equipe",
        description:
          "Visitas, reuniões e treinamentos atribuídos a cada consultor, com repetição semanal ou mensal e a agenda do dia por e-mail. A visita começa pelo próprio evento.",
      },
      {
        title: "IA que sugere, consultor que decide",
        description:
          "Redige a observação a partir da foto, sugere o plano de ação, rascunha POPs e receitas e importa um checklist de PDF, Word ou fotos. Nada é gravado sem a revisão do consultor.",
      },
      {
        title: "Treinamentos e certificados",
        description:
          "Lista de presença assinada e certificado com QR Code que qualquer pessoa confere sem login.",
      },
      {
        title: "Planilhas e documentos",
        description:
          "São 29 planilhas de controle prontas, como temperatura, cloro e óleo de fritura, com alerta de não conformidade. Documentos e POPs têm aviso de validade, e 46 normas ficam numa biblioteca com a fonte oficial.",
      },
    ],
    audienceDetail: [
      {
        title: "Nutricionistas consultoras",
        description: "Profissionais autônomas que atendem vários clientes.",
      },
      {
        title: "Consultorias com equipe",
        description:
          "Vários consultores, clientes e unidades acompanhados num painel só.",
      },
      {
        title: "Serviços de alimentação",
        description:
          "Cozinhas com responsável técnica própria que fazem as inspeções internas.",
      },
    ],
    faq: [
      {
        q: "Tem aplicativo?",
        a: "Sim, na App Store e no Google Play. Baixar é grátis, e a conta é a mesma do painel web.",
      },
      {
        q: "Preciso de internet para fazer a visita?",
        a: "Não. Depois que o app baixa os clientes e os modelos, a visita pode ser feita sem sinal e sobe para a conta quando a conexão voltar.",
      },
      {
        q: "O modelo da RDC 216 vem pronto?",
        a: "Sim. Toda conta nova recebe o modelo, que pode ser ajustado.",
      },
      {
        q: "Como o cliente recebe o relatório?",
        a: "Por e-mail, com link para o PDF, sem precisar criar conta.",
      },
      {
        q: "A IA grava alguma coisa sozinha?",
        a: "Não. A IA do HelpCheck só sugere; o consultor revisa e salva.",
      },
      {
        q: "Meu cliente consegue acompanhar?",
        a: "Sim, pelo portal do cliente ou pelo app, sem cobrança extra por acesso.",
      },
      {
        q: "Dá para testar?",
        a: "Sim. O site do HelpCheck oferece 30 dias grátis, com até 5 usuários e sem cartão de crédito.",
      },
    ],
  },
};
