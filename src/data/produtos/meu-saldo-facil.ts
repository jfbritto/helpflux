import type { Product } from "../types";
import logo from "@/assets/produtos/meu-saldo-facil/logo.webp";
import inicio from "@/assets/produtos/meu-saldo-facil/inicio.webp";
import historico from "@/assets/produtos/meu-saldo-facil/historico.webp";
import graficos from "@/assets/produtos/meu-saldo-facil/graficos.webp";
import configuracoes from "@/assets/produtos/meu-saldo-facil/configuracoes.webp";

/*
 * Fontes: as fichas do app na App Store e no Google Play, conferidas em
 * 25/12/2026, e o código em app-saldo-facil (iOS e Android).
 * O bloqueio por biometria só existe no iPhone: o Android não tem.
 * Não há site próprio: os botões levam às lojas (campo stores).
 * Capturas: as da ficha da App Store, com lançamentos de exemplo.
 */
export const meuSaldoFacil: Product = {
  slug: "meu-saldo-facil",
  name: "Meu Saldo Fácil",
  area: "financas",
  site: "https://apps.apple.com/br/app/meu-saldo-f%C3%A1cil/id6759621521",
  stores: {
    ios: "https://apps.apple.com/br/app/meu-saldo-f%C3%A1cil/id6759621521",
    android: "https://play.google.com/store/apps/details?id=br.com.saldofacil",
  },
  logo,
  logoKind: "tile",
  tagline: "O dinheiro do mês sob controle, sem abrir conta nem ligar o banco",
  summary:
    "App gratuito de finanças pessoais: receitas, despesas e o saldo de cada mês, com gráficos por categoria. Os lançamentos ficam guardados no próprio celular, sem cadastro.",
  highlights: [
    "Saldo do mês com o que entrou, o que saiu e o que sobrou",
    "Lançamentos que se repetem todo mês, como aluguel, salário e assinaturas",
    "Compra parcelada no cartão registrada uma vez, com a parcela em cada mês",
    "Gráficos de gastos e receitas por categoria",
    "Sem cadastro e sem anúncios",
  ],
  audience: ["Quem cuida do próprio dinheiro", "Autônomos", "Quem separa o dízimo"],
  platforms: ["ios", "android"],
  platformNote: "App gratuito na App Store e no Google Play.",
  shot: {
    src: inicio,
    alt: "Tela inicial do Meu Saldo Fácil com receitas, despesas, saldo do mês e as últimas transações, com lançamentos de exemplo",
    kind: "mobile",
    comBarraDeStatus: true,
  },
  page: {
    metaTitle: "Meu Saldo Fácil: app gratuito de finanças pessoais | HelpFlux",
    metaDescription:
      "Conheça o Meu Saldo Fácil, da HelpFlux: receitas, despesas, parcelas do cartão e saldo do mês num app gratuito, sem cadastro, com os dados no próprio celular.",
    lead: "O Meu Saldo Fácil responde à pergunta de todo mês: sobrou ou faltou? Você lança o que entra e o que sai, e o app mostra o saldo e para onde o dinheiro foi.",
    problemTitle: "Quando o app de finanças pede demais",
    problem: [
      "Muita gente só quer saber se o mês fecha no azul. Para isso, há aplicativos que pedem cadastro, conexão com o banco e o histórico inteiro na nuvem de outra empresa.",
      "O Meu Saldo Fácil faz o caminho contrário. Não há conta para criar nem banco para ligar: é abrir, lançar e ver o saldo, com os dados guardados no aparelho.",
    ],
    features: [
      {
        title: "O mês numa tela só",
        description:
          "Receitas, despesas e saldo do mês aparecem no alto, com as últimas transações logo abaixo. As setas levam aos outros meses.",
        shot: {
          src: inicio,
          alt: "Resumo do mês com receitas, despesas, saldo e as últimas transações, com lançamentos de exemplo",
          kind: "mobile",
          comBarraDeStatus: true,
        },
      },
      {
        title: "Para onde o dinheiro foi",
        description:
          "O gráfico separa os gastos por categoria, com o valor e a porcentagem de cada uma. O mesmo vale para as receitas.",
        shot: {
          src: graficos,
          alt: "Gráfico de despesas por categoria, com moradia, cartão de crédito, alimentação e dízimo, com valores de exemplo",
          kind: "mobile",
          comBarraDeStatus: true,
        },
      },
      {
        title: "Histórico com filtro",
        description:
          "Todas as transações do mês, separadas em receitas e despesas. Os lançamentos que se repetem são identificados por um ícone.",
        shot: {
          src: historico,
          alt: "Histórico do mês com receitas e despesas separadas, com lançamentos de exemplo",
          kind: "mobile",
          comBarraDeStatus: true,
        },
      },
      {
        title: "Dízimo automático",
        description:
          "Quem pratica o dízimo pode ligar o cálculo nas configurações: 10% das receitas do mês entram como despesa, sem conta à parte.",
        shot: {
          src: configuracoes,
          alt: "Configurações do app com o tema, as categorias, as transações recorrentes e o cálculo automático do dízimo",
          kind: "mobile",
          comBarraDeStatus: true,
        },
      },
      {
        title: "Cartão de crédito parcelado",
        description:
          "Você informa o valor total e o número de parcelas, e o app cria a despesa de cada mês. As compras do cartão aparecem somadas numa linha só, com o detalhe a um toque.",
      },
      {
        title: "Transações recorrentes",
        description:
          "Aluguel, salário e assinaturas são cadastrados uma vez, e o app lança nos meses seguintes.",
      },
      {
        title: "Dados no aparelho",
        description:
          "Os lançamentos ficam no próprio celular, sem cadastro. No iPhone, dá para proteger a abertura do app com o Face ID.",
      },
    ],
    audienceDetail: [
      {
        title: "Quem cuida do próprio dinheiro",
        description: "Quer ver o saldo do mês sem montar planilha.",
      },
      {
        title: "Autônomos",
        description: "Têm receitas de fontes diferentes e precisam somar tudo no mês.",
      },
      {
        title: "Quem compra parcelado",
        description: "Quer saber quanto das parcelas cai em cada mês.",
      },
      {
        title: "Quem separa o dízimo",
        description: "Deixa o cálculo por conta do app.",
      },
    ],
    faq: [
      {
        q: "Quanto custa?",
        a: "Nada. O app é gratuito na App Store e no Google Play e não tem anúncios.",
      },
      {
        q: "Preciso criar uma conta?",
        a: "Não. É só instalar e começar a lançar.",
      },
      {
        q: "O app se conecta ao meu banco?",
        a: "Não. Os lançamentos são feitos por você, e o app não pede dados bancários.",
      },
      {
        q: "Onde ficam os meus dados?",
        a: "No próprio aparelho. O app não tem sincronização entre celulares.",
      },
      {
        q: "Funciona no iPhone e no Android?",
        a: "Sim, com uma versão feita para cada um. O bloqueio com o Face ID está na versão do iPhone.",
      },
    ],
  },
};
