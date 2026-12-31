import { type Mito } from "../types/mito";

export const mitos: Mito[] = [
    {
        id: 1,
        afirmacao: "Carboidratos engordam e devem ser cortados",
        veredito: "falso",
        explicacao: "Carboidratos são a principal fonte de energia do corpo e do cérebro. O ganho de peso está ligado ao excesso calórico geral ao longo do tempo e ao padrão alimentar, não a um nutriente isolado.",
        taticaUsada: "Vilanização de um macronutriente isolado e simplificação exagerada do balanço energético.",
        fonte: "Organização Mundial da Saúde (OMS) — Carbohydrate intake for adults and children",
        url: "https://www.who.int/publications/i/item/9789240073593",
        dataRevisao: "2026-12-31",
    },
    {
        id: 2,
        afirmacao: "Água com limão em jejum desintoxica e queima gordura",
        veredito: "falso",
        explicacao: "Hidratar-se pela manhã é saudável, mas o limão em jejum não acelera a queima de gordura de forma relevante nem 'limpa' o organismo; fígado, rins, pulmões e intestino já fazem a desintoxicação natural do corpo.",
        taticaUsada: "Promessa de solução rápida/milagrosa e uso do termo pseudocientífico 'detox'.",
        fonte: "National Center for Complementary and Integrative Health (NCCIH/NIH) — 'Detoxes' and 'Cleanses': What You Need To Know",
        url: "https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know",
        dataRevisao: "2026-12-31",
    },
    {
        id: 3,
        afirmacao: "Suco de fruta equivale a comer a fruta inteira",
        veredito: "falso",
        explicacao: "Sucos — sobretudo os coados — perdem boa parte das fibras e concentram açúcares livres em volume menor, reduzindo a saciedade em comparação à fruta inteira.",
        taticaUsada: "Falsa equivalência nutricional baseada no apelo de 'produto natural'.",
        fonte: "Ministério da Saúde (Brasil) — Guia Alimentar para a População Brasileira",
        url: "https://www.gov.br/saude/pt-br/assuntos/saude-brasil/publicacoes-para-promocao-a-saude/guia_alimentar_populacao_brasileira_2ed.pdf/view",
        dataRevisao: "2026-12-31",
    },
];