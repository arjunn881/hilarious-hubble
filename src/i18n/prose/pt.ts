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
};
