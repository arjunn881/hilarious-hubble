/**
 * Portuguese (pt-BR) item prose — slug → translated regulatory copy.
 *
 * Sparse on purpose: see `./index.ts`. An item that is absent here, or an
 * entry that omits a field, renders the English source text. Fill this in item
 * by item; nothing else needs to change.
 *
 * Shape:
 *
 *   'aa-batteries': {
 *     carryOnReason: '…',
 *     carryOnConditions: ['…', '…'],
 *     checkedReason: '…',
 *     travelTips: ['…'],
 *   },
 *
 * Slugs must match `src/data/metadata-summary.json`.
 */
import type { ProseOverlay } from './index';

export const pt: ProseOverlay = {
  chocolate: {
    seoTitle: 'Pode levar chocolate na mala de mão? Regras TSA e Anac (2026)',
    seoDescription: 'Sim, chocolates sólidos são permitidos na mala de mão e despachada sem limite. Cremes de chocolate (como Nutella) acima de 100 ml devem ir na bagagem despachada (regras 2026).',
    description: 'Regras da ANAC, TSA e alfândegas internacionais para viajar com barras de chocolate, bombons, ovos de Páscoa e cremes de avelã.',
    carryOnReason: 'Chocolates sólidos em barra, tabletes, bombons e trufas firmes são liberados na mala de mão sem limite de peso pela segurança aeroportuária (respeitando o limite da companhia aérea).',
    checkedReason: 'Barras, caixas e potes maiores de creme ou calda de chocolate (como Nutella acima de 100 ml) podem ir livremente na mala despachada sem restrições da regra 3-1-1.',
    faq: [
      {
        question: 'Pode levar chocolate em barra ou bombom na bagagem de mão?',
        answer: 'Sim, chocolates sólidos, tabletes e caixas de bombons são alimentos sólidos liberados pela TSA, ANAC e autoridades europeias na mala de mão sem limite de quantidade. Como o chocolate denso aparece escuro no raio-X, deixe as caixas fáceis de acessar se o agente pedir inspeção visual.',
      },
      {
        question: 'Por que creme de chocolate (Nutella) tem limite de 100 ml na cabine?',
        answer: 'Pastas cremosas, ganaches e cremes de chocolate como Nutella são classificados pela TSA como géis ou pastas na regra 3-1-1 de líquidos. Potes maiores que 100 ml (3,4 oz) serão retidos no controle de segurança e devem seguir obrigatoriamente na mala despachada.',
      },
      {
        question: 'Existe limite de chocolates para trazer do exterior para o Brasil?',
        answer: 'Na bagagem de mão ou despachada vinda do exterior, chocolates comerciais lacrados são permitidos para consumo pessoal dentro da cota de isenção alfandegária de US$ 1.000 da Receita Federal e do limite de alimentos industrializados da Anvisa/Vigiagro, desde que não tenham recheios perecíveis proibidos.',
      },
      {
        question: 'É melhor despachar chocolate ou levar na mala de bordo para não derreter?',
        answer: 'Levar chocolates finos na mala de mão dentro da cabine climatizada protege melhor contra derretimento, pois o porão de cargas pode enfrentar variações de temperatura no pátio do aeroporto. Só despache quando levar muitas caixas pesadas ou potes cremosos acima de 100 ml.',
      },
    ],
  },
  hookah: {
    seoTitle: 'Pode levar narguilé no avião? Regras mala de mão e carvão (2026)',
    seoDescription: 'O corpo do narguilé pode ir na mala de mão ou despachada, mas carvão de acendimento rápido é proibido em voos. Veja o que pode levar de essência e acessórios nas regras de 2026.',
    description: 'Normas de segurança da TSA, ANAC e companhias aéreas para embarcar com narguilé (arguile), vaso de vidro, essências, mangueira e carvão.',
    carryOnReason: 'O corpo metálico, rosh e mangueira do narguilé podem ir limpos na mala de mão, desde que não possuam pontas cortantes ou pinças compridas. Essências pastosas seguem a regra de 100 ml.',
    checkedReason: 'O conjunto completo do narguilé (incluindo o vaso de vidro bem protegido e potes maiores de essência) pode ser despachado na mala de porão. Carvão de acendimento rápido é proibido em ambos os compartimentos.',
    faq: [
      {
        question: 'Pode levar narguilé (arguile) montado ou desmontado na bagagem de mão?',
        answer: 'Sim, as peças limpas do narguilé (stem, prato, mangueira e rosh) são permitidas na bagagem de mão, embora o vaso de vidro grande e pesado possa gerar inspeção ou risco de quebra. Em voos rígidos, recomenda-se despachar a haste longa e o vaso bem acolchoados entre roupas.',
      },
      {
        question: 'Pode embarcar com carvão de narguilé na mala de mão ou despachada?',
        answer: 'Carvões de acendimento rápido (com pólvora/nitrato autoacendível) são estritamente PROIBIDOS na cabine e no porão por risco de incêndio. Carvão de fibra de coco puro em caixa lacrada às vezes é aceito apenas no porão ou vetado por algumas cias aéreas — confira antes ou compre no destino.',
      },
      {
        question: 'Como transportar essência de narguilé em voos nacionais e internacionais?',
        answer: 'Essências úmidas com melaço são tratadas pela TSA como pasta/gel na cabine (limite de 100 ml por frasco dentro do saco plástico de 1 litro). Na mala despachada você pode levar potes maiores sem limite de volume da TSA, respeitando a cota alfandegária de tabaco de destino.',
      },
      {
        question: 'Posso levar pegador metálico, furador de alumínio e maçarico junto com o narguilé?',
        answer: 'Pegadores simples sem ponta afiada passam na mala de mão, mas furadores pontiagudos e pegadores grandes devem ir na mala despachada. Isqueiros maçarico (de chama azul/jato) usados para acender carvão são totalmente proibidos em qualquer bagagem pela FAA e ANAC.',
      },
    ],
  },
  'coin-cell-batteries': {
    seoDescription: "Sim, baterias tipo botão vão na bagagem de mão. As de lítio soltas, como a CR2032, não podem ser despachadas; dentro de um relógio ou chave, podem.",
    whatIsThis: "Sim, você pode levar baterias tipo botão no avião, mas as de lítio soltas, como a CR2032, só na bagagem de mão. Na mala despachada, elas são permitidas apenas dentro de um aparelho, como relógio, chave do carro ou rastreador de bagagem.",
    carryOnReason: "Baterias tipo botão são permitidas na cabine, inclusive as de lítio soltas, como a CR2032 e a CR2025. Proteja os contatos com a embalagem original, fita adesiva ou um saquinho.",
    checkedReason: "Permitidas somente dentro de um aparelho. Baterias tipo botão de lítio soltas, como a CR2032, não podem ir na mala despachada. As alcalinas, como a LR44, podem.",
    faq: [
      {
        question: "É permitido levar baterias tipo botão no avião (2026)?",
        answer: "Sim. Na cabine, todas as baterias tipo botão comuns são aceitas. No porão, depende do tipo: as de lítio soltas são proibidas e as alcalinas são permitidas.",
      },
      {
        question: "Posso levar baterias tipo botão na bagagem de mão?",
        answer: "Sim, mesmo soltas, como reserva. Não deixe que encostem umas nas outras nem em moedas e chaves, para evitar curto-circuito.",
      },
      {
        question: "Posso despachar baterias tipo botão na mala de porão?",
        answer: "As de lítio, como a CR2032, só dentro de um aparelho. A FAA, autoridade de aviação dos Estados Unidos, exige que as soltas fiquem na cabine. As alcalinas, como a LR44, podem ir em qualquer uma das malas.",
      },
      {
        question: "Como saber se a minha bateria tipo botão é de lítio?",
        answer: "Veja o código: modelos que começam com CR, como CR2032, CR2025 ou CR2016, são de lítio. Os que começam com LR, como a LR44, são alcalinos.",
      },
      {
        question: "O que acontece na inspeção de segurança com Baterias tipo botão?",
        answer: "Ao passar pelo equipamento de raio-X, o agente de segurança poderá solicitar inspeção manual da mala. A palavra final cabe ao agente de serviço no posto.",
      },
      {
        question: "As regras para Baterias tipo botão mudam em voos internacionais?",
        answer: "As regras da ANAC e da EASA cobrem itens da categoria Eletrônicos. Verifique sempre as diretrizes da sua companhia aérea (como TAP ou LATAM) e da alfândega de destino.",
      },
    ],
  },
  'rechargeable-batteries': {
    seoDescription: "Sim, pilhas recarregáveis vão na bagagem de mão. As de íon de lítio soltas não podem ser despachadas; as NiMH (AA, AAA) são aceitas nas duas malas.",
    whatIsThis: "Sim, você pode levar pilhas recarregáveis no avião. As de íon de lítio soltas vão somente na bagagem de mão. As de NiMH e NiCd, ou seja, as AA e AAA recarregáveis mais comuns, também podem ser despachadas.",
    carryOnReason: "Pilhas recarregáveis são permitidas na cabine, tanto as de íon de lítio quanto as de NiMH e NiCd. Guarde as soltas em um estojo, com fita nos contatos ou em saquinhos separados, para evitar curto-circuito.",
    checkedReason: "Pilhas de íon de lítio soltas são proibidas na mala despachada. As de NiMH e NiCd são permitidas se os contatos estiverem protegidos contra curto-circuito.",
    faq: [
      {
        question: "É permitido levar pilhas recarregáveis no avião (2026)?",
        answer: "Sim. O que importa é o tipo: as de íon de lítio soltas, só na cabine; as de NiMH e NiCd, na cabine ou no porão.",
      },
      {
        question: "Posso levar pilhas recarregáveis na bagagem de mão?",
        answer: "Sim, e essa é a opção mais simples para qualquer pilha recarregável. Separe as soltas para que os contatos não se encostem.",
      },
      {
        question: "Posso despachar pilhas recarregáveis na mala de porão?",
        answer: "As de íon de lítio soltas, não, porque podem pegar fogo no porão. As de NiMH e NiCd, sim. Um aparelho despachado com bateria de lítio instalada deve estar totalmente desligado e protegido contra danos.",
      },
      {
        question: "Como saber qual é o tipo da minha pilha recarregável?",
        answer: "Leia o rótulo: “Li-ion” indica íon de lítio e “NiMH” ou “Ni-MH”, níquel-hidreto metálico. Se não der para ler, leve a pilha na cabine.",
      },
      {
        question: "O que acontece na inspeção de segurança com Pilhas recarregáveis?",
        answer: "Ao passar pelo equipamento de raio-X, o agente de segurança poderá solicitar inspeção manual da mala. A palavra final cabe ao agente de serviço no posto.",
      },
      {
        question: "As regras para Pilhas recarregáveis mudam em voos internacionais?",
        answer: "As regras da ANAC e da EASA cobrem itens da categoria Eletrônicos. Verifique sempre as diretrizes da sua companhia aérea (como TAP ou LATAM) e da alfândega de destino.",
      },
    ],
  },
};
