/* ==========================================================================
   DADOS DO BLOG
   Cada post e um arquivo HTML em /posts. Aqui ficam so a configuracao geral e
   a lista de posts usada pela pagina inicial.

   PARA ADICIONAR UM POST:
   1. Copie posts/_modelo.html para posts/meu-slug.html
   2. Adicione uma linha no inicio do array POSTS abaixo
   3. Use "secao" para escolher em qual aba o post aparece (veja SECOES)

   CAMPO OPCIONAL "atualizado":
   Post que recebe conteudo novo depois de publicado (um capitulo novo, por
   exemplo) leva "atualizado" com a data desse conteudo. A lista da pagina
   inicial passa a ordenar e mostrar essa data, marcada com "(updated)", e o
   cabecalho do post mostra as duas. Sem o campo, nada muda.
   ========================================================================== */

window.CONFIGURACAO_BLOG = {
  nome: "Renan's blog",
  avatar: "imagens/avatar.jpg",

  navegacao: [
    { rotulo: "Home", href: "index.html" }
  ],

  links: [
    { rotulo: "GitHub", href: "https://github.com/Renanfir" },
    { rotulo: "LinkedIn", href: "https://www.linkedin.com/in/renan-fiamoncini-rother/" }
  ]
};

window.POSTS = [
  {
    slug: "fundamentals-of-database-engineering",
    titulo: "Fundamentals of Database Engineering",
    data: "2026-12-09",
    secao: "SoftwareCourses"
  },
  {
    slug: "entity-framework-core-a-full-tour",
    titulo: "Entity Framework Core - A Full Tour",
    data: "2026-12-09",
    secao: "SoftwareCourses"
  },
  {
    slug: "multithreading-and-asynchronous-programming-in-csharp",
    titulo: "Master Multithreading & Asynchronous Programming in C#/.NET",
    data: "2026-12-09",
    secao: "SoftwareCourses"
  },
  {
    slug: "fidc-quota-value-calculation",
    titulo: "FIDC: quota value calculation",
    data: "2026-12-09",
    secao: "FinancialCourses"
  },
  {
    slug: "risks-in-fidcs",
    titulo: "Risks in FIDCs",
    data: "2026-12-09",
    secao: "FinancialCourses"
  },
  {
    slug: "types-of-fidcs",
    titulo: "Types of FIDCs",
    data: "2026-12-09",
    secao: "FinancialCourses"
  },
  {
    slug: "structuring-fidcs",
    titulo: "Structuring FIDCs",
    data: "2026-12-09",
    secao: "FinancialCourses"
  },
  {
    slug: "introduction-to-fidcs",
    titulo: "Introduction to FIDCs",
    data: "2026-12-09",
    secao: "FinancialCourses"
  },
  {
    slug: "decision-tree-debtor-default",
    titulo: "Decision tree: predicting debtor default",
    data: "2026-12-05",
    secao: "Projects"
  },
  {
    slug: "where-good-ideas-come-from",
    titulo: "Where Good Ideas Come From",
    data: "2026-11-09",
    secao: "Books"
  },
  {
    slug: "the-product-minded-engineer",
    titulo: "The Product-Minded Engineer",
    data: "2026-11-09",
    secao: "Books"
  },
  {
    slug: "systems-performance",
    titulo: "Systems Performance: Enterprise and the Cloud",
    data: "2026-11-09",
    atualizado: "2026-11-10",
    secao: "Books"
  },
  {
    slug: "iot-coffee-scale",
    titulo: "IoT coffee scale: ESP8266 + HX711 + Loki + Grafana",
    data: "2026-11-02",
    secao: "Projects"
  },
  {
    slug: "accounts-receivable-payable-and-cash-entries",
    titulo: "Accounts receivable, accounts payable and cash entries",
    data: "2026-08-24",
    secao: "FIDC"
  },
  {
    slug: "custody-audit-rating-legal-and-taxes",
    titulo: "Custody, audit, rating, legal, DARF, IR and IOF",
    data: "2026-08-24",
    secao: "FIDC"
  },
  {
    slug: "amortization-systems",
    titulo: "Amortization systems: SAC, Price and Bullet",
    data: "2026-08-21",
    secao: "FIDC"
  },
  {
    slug: "investment-and-portfolio",
    titulo: "Investment and portfolio",
    data: "2026-08-21",
    secao: "FIDC"
  },
  {
    slug: "equity-issuances-and-capital-contributions",
    titulo: "Equity: issuances, capital contributions and investors",
    data: "2026-08-21",
    secao: "FIDC"
  },
  {
    slug: "what-is-a-fidc",
    titulo: "What is a FIDC: terms, structure, PDD, subordination and life cycle",
    data: "2026-08-02",
    secao: "FIDC"
  },
  {
    slug: "explore-it",
    titulo:
      "Explore It!: Reduce Risk and Increase Confidence with Exploratory Testing",
    data: "2026-08-01",
    atualizado: "2026-09-01",
    secao: "Books"
  },
  {
    slug: "a-mind-for-numbers",
    titulo: "A Mind for Numbers",
    data: "2026-07-26",
    atualizado: "2026-11-18",
    secao: "Books"
  }
];

/* Abas do filtro exibido acima do conteudo da pagina inicial.
   O "id" liga a aba ao elemento com data-secao correspondente no index.html e
   ao campo "secao" dos posts. A primeira aba e a que abre por padrao. Para
   criar uma nova aba, adicione um item aqui e um bloco
   <div data-secao="<id>"> no index.html. */
window.SECOES = [
  { id: "FIDC", rotulo: "FIDC" },
  { id: "Books", rotulo: "Books" },
  { id: "Projects", rotulo: "Projects" },
  { id: "FinancialCourses", rotulo: "Financial Courses" },
  { id: "SoftwareCourses", rotulo: "Software Courses" }
];
