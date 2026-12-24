/**
 * Portuguese (pt) item prose written natively for Portuguese-speaking travellers (Brazil first, plus Portugal), not translated.
 * Merged over ./pt.ts field by field in ./index.ts; titles and meta stay in ./pt.ts.
 * Sources: Agência Gov / ANAC (20-05-2026, power banks), Receita Federal via Agência Gov (26-11-2026), Passageiro de Primeira (22-10-2026),
 * flytap.com (TAP cabin bags), postal.pt (17-08-2026) and Executive Digest (30-01-2026) on 100 ml in Portugal, Your Europe (21-09-2026). Checked 2026-12-19.
 */
import type { ProseOverlay } from '../index';

export const ptNative: ProseOverlay = {
  "gaming-console": {
    "whatIsThis": "Consoles portáteis como Nintendo Switch e Steam Deck têm bateria de lítio embutida; PlayStation e Xbox de mesa, não.",
    "carryOnReason": "Um videogame portátil pode ir na bagagem de mão, que é o melhor lugar: aparelhos com bateria de lítio devem ficar onde a tripulação consegue agir se esquentarem.",
    "checkedReason": "Um videogame portátil pode ir despachado só se estiver totalmente desligado e bem protegido, mas a cabine é melhor (impactos, furtos). Baterias avulsas e power banks no despacho são proibidos.",
    "carryOnConditions": [
      "Baterias avulsas e power banks só na cabine",
      "Na inspeção, podem pedir para colocar o aparelho numa bandeja separada"
    ],
    "checkedConditions": [
      "Desligue totalmente, não deixe em espera",
      "Nenhuma bateria solta na mala"
    ],
    "travelTips": [
      "Dá para jogar Switch no voo, mas não recarregar com power bank nem ligar nas portas USB do avião.",
      "PS5 ou Xbox comprado nos Estados Unidos pode ir despachado na caixa original, bem protegido; os controles com bateria, melhor na cabine. Lembre que entra na cota de US$ 1.000.",
      "Desde 2026, as companhias no Brasil seguem a orientação da ANAC: no máximo 2 power banks por passageiro, de até 100 Wh cada (cerca de 27.000 mAh); entre 100 e 160 Wh só com autorização da companhia e, a partir de 1º de janeiro de 2027, a IATA não aceita mais essa faixa. Eles ficam na mochila ou bolsa embaixo do assento ou no bolsão do assento, nunca no compartimento superior, e não podem ser ligados às portas USB do avião. No despacho, nunca."
    ],
    "faq": [
      {
        "question": "Posso levar Nintendo Switch no avião?",
        "answer": "Sim, na bagagem de mão."
      },
      {
        "question": "Videogame comprado nos EUA paga imposto?",
        "answer": "Entra na cota de isenção de US$ 1.000. Acima dela, paga 50% sobre o excesso."
      }
    ]
  },
  "bluetooth-speaker": {
    "whatIsThis": "Caixas de som Bluetooth portáteis (JBL e similares) têm bateria de lítio embutida; são um aparelho eletrônico, não um power bank.",
    "carryOnReason": "Uma caixa de som Bluetooth pode ir na bagagem de mão, que é o melhor lugar: aparelhos com bateria de lítio devem ficar onde a tripulação consegue agir se esquentarem.",
    "checkedReason": "No despacho, só desligada e protegida para não ligar. Como tem bateria embutida, recomendamos levar na cabine.",
    "carryOnConditions": [
      "Baterias avulsas e power banks só na cabine",
      "Na inspeção, podem pedir para colocar o aparelho numa bandeja separada"
    ],
    "checkedConditions": [
      "Desligue totalmente, não deixe em espera",
      "Nenhuma bateria solta na mala"
    ],
    "travelTips": [
      "A bordo não se pode tocar música em voz alta.",
      "Se a caixa também carrega o celular, a inspeção pode tratá-la como power bank.",
      "Desde 2026, as companhias no Brasil seguem a orientação da ANAC: no máximo 2 power banks por passageiro, de até 100 Wh cada (cerca de 27.000 mAh); entre 100 e 160 Wh só com autorização da companhia e, a partir de 1º de janeiro de 2027, a IATA não aceita mais essa faixa. Eles ficam na mochila ou bolsa embaixo do assento ou no bolsão do assento, nunca no compartimento superior, e não podem ser ligados às portas USB do avião. No despacho, nunca."
    ],
    "faq": [
      {
        "question": "Caixa de som JBL pode ir na bagagem de mão?",
        "answer": "Pode, e é o melhor lugar por causa da bateria."
      },
      {
        "question": "E despachada?",
        "answer": "Só desligada e protegida contra acionamento. Recomendamos a cabine."
      }
    ]
  },
  "kindle": {
    "whatIsThis": "O Kindle tem bateria de lítio embutida de pouca capacidade.",
    "carryOnReason": "Um Kindle pode ir na bagagem de mão, que é o melhor lugar: aparelhos com bateria de lítio devem ficar onde a tripulação consegue agir se esquentarem.",
    "checkedReason": "Um Kindle pode ir despachado só se estiver totalmente desligado e bem protegido, mas a cabine é melhor (impactos, furtos). Baterias avulsas e power banks no despacho são proibidos.",
    "carryOnConditions": [
      "Baterias avulsas e power banks só na cabine",
      "Na inspeção, podem pedir para colocar o aparelho numa bandeja separada"
    ],
    "checkedConditions": [
      "Desligue totalmente, não deixe em espera",
      "Nenhuma bateria solta na mala"
    ],
    "travelTips": [
      "Baixe os livros antes: o Wi-Fi de bordo costuma ser pago.",
      "Na inspeção, normalmente fica na mochila, a menos que peçam.",
      "Desde 2026, as companhias no Brasil seguem a orientação da ANAC: no máximo 2 power banks por passageiro, de até 100 Wh cada (cerca de 27.000 mAh); entre 100 e 160 Wh só com autorização da companhia e, a partir de 1º de janeiro de 2027, a IATA não aceita mais essa faixa. Eles ficam na mochila ou bolsa embaixo do assento ou no bolsão do assento, nunca no compartimento superior, e não podem ser ligados às portas USB do avião. No despacho, nunca."
    ],
    "faq": [
      {
        "question": "Preciso tirar o Kindle da mochila na inspeção?",
        "answer": "Normalmente não, ao contrário do notebook."
      }
    ]
  },
  "e-reader": {
    "whatIsThis": "Leitores digitais (Kindle, Kobo) têm uma pequena bateria de lítio embutida, como um tablet.",
    "carryOnReason": "Um leitor digital pode ir na bagagem de mão, que é o melhor lugar: aparelhos com bateria de lítio devem ficar onde a tripulação consegue agir se esquentarem.",
    "checkedReason": "Um leitor digital pode ir despachado só se estiver totalmente desligado e bem protegido, mas a cabine é melhor (impactos, furtos). Baterias avulsas e power banks no despacho são proibidos.",
    "carryOnConditions": [
      "Baterias avulsas e power banks só na cabine",
      "Na inspeção, podem pedir para colocar o aparelho numa bandeja separada"
    ],
    "checkedConditions": [
      "Desligue totalmente, não deixe em espera",
      "Nenhuma bateria solta na mala"
    ],
    "travelTips": [
      "Pode ser usado o voo todo, inclusive na decolagem, em modo avião.",
      "Uma capa rígida evita tela quebrada numa mochila cheia.",
      "Desde 2026, as companhias no Brasil seguem a orientação da ANAC: no máximo 2 power banks por passageiro, de até 100 Wh cada (cerca de 27.000 mAh); entre 100 e 160 Wh só com autorização da companhia e, a partir de 1º de janeiro de 2027, a IATA não aceita mais essa faixa. Eles ficam na mochila ou bolsa embaixo do assento ou no bolsão do assento, nunca no compartimento superior, e não podem ser ligados às portas USB do avião. No despacho, nunca."
    ],
    "faq": [
      {
        "question": "Posso ler no leitor digital durante a decolagem?",
        "answer": "Sim, em modo avião, salvo orientação diferente da tripulação."
      }
    ]
  },
  "airtag": {
    "whatIsThis": "AirTags e outros rastreadores usam bateria de botão (CR2032), não bateria de íon de lítio.",
    "carryOnReason": "Um AirTag pode ir na bagagem de mão, que é o melhor lugar: aparelhos com bateria de lítio devem ficar onde a tripulação consegue agir se esquentarem.",
    "checkedReason": "Sim, também no despacho: a bateria de botão não entra na proibição de baterias de lítio no porão.",
    "carryOnConditions": [
      "Baterias avulsas e power banks só na cabine",
      "Na inspeção, podem pedir para colocar o aparelho numa bandeja separada"
    ],
    "checkedConditions": [
      "Desligue totalmente, não deixe em espera",
      "Nenhuma bateria solta na mala"
    ],
    "travelTips": [
      "São feitos para ir na mala despachada: se ela se perder, você vê onde está.",
      "Com «Compartilhar Localização do Item» você manda à companhia um link com a posição da mala extraviada.",
      "Desde 2026, as companhias no Brasil seguem a orientação da ANAC: no máximo 2 power banks por passageiro, de até 100 Wh cada (cerca de 27.000 mAh); entre 100 e 160 Wh só com autorização da companhia e, a partir de 1º de janeiro de 2027, a IATA não aceita mais essa faixa. Eles ficam na mochila ou bolsa embaixo do assento ou no bolsão do assento, nunca no compartimento superior, e não podem ser ligados às portas USB do avião. No despacho, nunca."
    ],
    "faq": [
      {
        "question": "Posso colocar AirTag na mala despachada?",
        "answer": "Pode. A bateria de botão é permitida no despacho; a Lufthansa confirmou isso em 2022 após parecer da autoridade alemã."
      }
    ]
  },
  "watch": {
    "whatIsThis": "Relógios comuns têm bateria de botão ou movimento automático; smartwatches têm uma pequena bateria de lítio.",
    "carryOnReason": "Um relógio pode ir na bagagem de mão, que é o melhor lugar: aparelhos com bateria de lítio devem ficar onde a tripulação consegue agir se esquentarem.",
    "checkedReason": "Sim, também despachado, mas relógio de valor vai sempre na bagagem de mão.",
    "carryOnConditions": [
      "Baterias avulsas e power banks só na cabine",
      "Na inspeção, podem pedir para colocar o aparelho numa bandeja separada"
    ],
    "checkedConditions": [
      "Desligue totalmente, não deixe em espera",
      "Nenhuma bateria solta na mala"
    ],
    "travelTips": [
      "Tire na inspeção se pedirem: o detector de metais pode apitar.",
      "Relógio comprado no exterior entra na cota de US$ 1.000 ao voltar ao Brasil; guarde a nota.",
      "Desde 2026, as companhias no Brasil seguem a orientação da ANAC: no máximo 2 power banks por passageiro, de até 100 Wh cada (cerca de 27.000 mAh); entre 100 e 160 Wh só com autorização da companhia e, a partir de 1º de janeiro de 2027, a IATA não aceita mais essa faixa. Eles ficam na mochila ou bolsa embaixo do assento ou no bolsão do assento, nunca no compartimento superior, e não podem ser ligados às portas USB do avião. No despacho, nunca."
    ],
    "faq": [
      {
        "question": "Preciso declarar meu relógio na volta?",
        "answer": "O seu relógio de uso pessoal, não. Um comprado no exterior que, somado às outras compras, passe da cota de US$ 1.000, sim."
      }
    ]
  },
  "extension-cord": {
    "whatIsThis": "Extensões e filtros de linha são acessórios elétricos simples, a menos que tenham bateria embutida.",
    "carryOnReason": "Podem ir na cabine. Um filtro de linha com bateria conta como power bank (no máximo 2).",
    "checkedReason": "Também no despacho, exceto os modelos com bateria.",
    "travelTips": [
      "Brasil: tomada tipo N (de três pinos), 127 V ou 220 V conforme a cidade. Portugal: tipo F, 230 V. Estados Unidos: tipo A/B, 120 V.",
      "Um filtro de linha pequeno com portas USB resolve hotel com poucas tomadas."
    ],
    "faq": [
      {
        "question": "Posso levar extensão no avião?",
        "answer": "Pode, na cabine e no despacho, desde que não tenha bateria embutida."
      }
    ]
  },
  "hair-clippers": {
    "whatIsThis": "Máquinas de cortar cabelo têm lâminas protegidas e bateria ou fio.",
    "carryOnReason": "São permitidas na cabine. Lâminas de barbear soltas, não.",
    "checkedReason": "Também no despacho; trave a máquina ou tire a bateria se der.",
    "travelTips": [
      "Tesoura de cabeleireiro com lâmina acima de 6 cm vai despachada.",
      "Na União Europeia, facas e tesouras com lâmina acima de 6 cm são proibidas na cabine, assim como estiletes e lâminas de barbear de qualquer tamanho. Nos voos no Brasil, objetos cortantes também são barrados na inspeção; a palavra final é sempre do agente."
    ],
    "faq": [
      {
        "question": "Posso levar máquina de cortar cabelo na bagagem de mão?",
        "answer": "Pode. Só as lâminas soltas são proibidas."
      }
    ]
  },
  "sunscreen": {
    "whatIsThis": "O protetor solar é um líquido (creme ou loção).",
    "carryOnReason": "Na cabine, em voos internacionais, só em frascos de até 100 ml. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sim, bem fechado num saco plástico.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Protetor em bastão não conta como líquido.",
      "Indo para Fernando de Noronha ou para o Havaí, prefira protetores que respeitam os corais: no Havaí, alguns filtros são proibidos."
    ],
    "faq": [
      {
        "question": "Posso levar protetor solar na bagagem de mão?",
        "answer": "Em voos domésticos no Brasil, sim, sem limite. Em voos internacionais, frascos de até 100 ml."
      }
    ]
  },
  "nail-polish": {
    "whatIsThis": "O esmalte é um líquido inflamável, mas como cosmético é permitido em pequenas quantidades.",
    "carryOnReason": "Na cabine, em voos internacionais, só em frascos de até 100 ml (um esmalte comum tem 8 a 15 ml). Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sim, em quantidade de uso pessoal; a acetona também, em frasco pequeno.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Feche bem com fita: a pressão pode fazer vazar.",
      "Removedor em lenços umedecidos ocupa menos espaço que o frasco de acetona."
    ],
    "faq": [
      {
        "question": "Esmalte pode ir na bagagem de mão?",
        "answer": "Pode. Nos voos internacionais, no saco de líquidos."
      }
    ]
  },
  "perfume": {
    "whatIsThis": "O perfume é um líquido.",
    "carryOnReason": "Na cabine, em voos internacionais, só frascos de até 100 ml; um de 150 ml não passa nem pela metade. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sim, em quantidade de uso pessoal, bem embalado.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Perfume comprado no free shop depois da inspeção vai a bordo na sacola lacrada, com a nota.",
      "Na volta ao Brasil, perfumes do free shop de chegada entram na cota extra de US$ 1.000."
    ],
    "faq": [
      {
        "question": "Posso levar perfume de 200 ml no avião?",
        "answer": "Em voos internacionais, só despachado. Em voos domésticos no Brasil, também na cabine."
      }
    ]
  },
  "shampoo": {
    "whatIsThis": "O xampu é um líquido.",
    "carryOnReason": "Na cabine, em voos internacionais, em frascos de até 100 ml. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sem limite para uso pessoal, bem fechado.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Xampu em barra não é líquido e passa sem limite.",
      "Muitos hotéis oferecem xampu: viajando só com bagagem de mão, os frascos de viagem bastam."
    ],
    "faq": [
      {
        "question": "Quanto xampu posso levar na bagagem de mão?",
        "answer": "Em voos domésticos no Brasil, sem limite. Em voos internacionais, frascos de até 100 ml no saco de 1 litro."
      }
    ]
  },
  "hot-sauce": {
    "whatIsThis": "Molho de pimenta é um líquido.",
    "carryOnReason": "Na cabine, em voos internacionais, só em frascos de até 100 ml. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sim: tampa vedada com fita e dentro de saco plástico.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Pimenta seca ou em pó é sólida e passa sem limite.",
      "Molhos caseiros sem rótulo podem gerar perguntas na alfândega do país de destino."
    ],
    "faq": [
      {
        "question": "Posso levar molho de pimenta no avião?",
        "answer": "Em voos internacionais, até 100 ml na cabine; o vidro grande, despachado."
      }
    ]
  },
  "olive-oil": {
    "whatIsThis": "O azeite é um líquido.",
    "carryOnReason": "Na cabine, em voos internacionais, só frascos de até 100 ml. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sim: garrafa fechada, em saco plástico e envolvida em roupas.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Trazer azeite de Portugal para o Brasil é um clássico: despachado, bem protegido, e conta na cota de US$ 1.000.",
      "Lata viaja melhor que vidro.",
      "Comprado no free shop, na sacola lacrada com a nota, pode ir a bordo."
    ],
    "faq": [
      {
        "question": "Posso trazer azeite de Portugal na mala?",
        "answer": "Pode, despachado e bem embalado. Para uso pessoal entra na cota de isenção."
      }
    ]
  },
  "energy-drink": {
    "whatIsThis": "Energéticos (Red Bull, Monster) são bebidas, portanto líquidos.",
    "carryOnReason": "Na cabine, em voos internacionais, só se comprados depois da inspeção. Em voos domésticos no Brasil, sem limite. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sim; latas podem estourar com a pressão, embale num saco.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Uma lata de 250 ml ou 473 ml não passa na inspeção de voo internacional.",
      "Compre depois da inspeção, na área de embarque."
    ],
    "faq": [
      {
        "question": "Posso levar energético na bagagem de mão?",
        "answer": "Em voos domésticos, sim. Em internacionais, só comprado depois da inspeção."
      }
    ]
  },
  "snow-globe": {
    "whatIsThis": "Globos de neve contêm líquido.",
    "carryOnReason": "Na cabine, em voos internacionais, só se o líquido tiver menos de 100 ml (na prática, um globo do tamanho de uma bola de tênis) e couber no saco de líquidos. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sem limite, bem embalado.",
    "travelTips": [
      "Os globos grandes das feiras de Natal na Europa: despachados e envolvidos em roupas.",
      "A TSA americana aplica a mesma ideia nos EUA."
    ],
    "faq": [
      {
        "question": "Posso levar globo de neve na bagagem de mão?",
        "answer": "Em voo internacional, só um pequeno, com até 100 ml de líquido, no saco transparente."
      }
    ],
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ]
  },
  "chocolate": {
    "whatIsThis": "Chocolate em barra ou bombom é alimento sólido; creme de avelã conta como líquido.",
    "carryOnReason": "Barras e bombons passam sem limite na cabine. Creme de avelã, em voos internacionais, só em pote de até 100 ml.",
    "checkedReason": "Também despachado; no verão pode derreter.",
    "travelTips": [
      "Chocolate suíço ou belga é ótimo presente; para o Brasil entra na cota de US$ 1.000.",
      "Na Europa, chocolates e doces estão entre os produtos que podem entrar vindos de fora da UE."
    ],
    "faq": [
      {
        "question": "Posso levar chocolate no avião?",
        "answer": "Pode, sem limite em barras. Creme de avelã, até 100 ml na cabine em voos internacionais."
      }
    ]
  },
  "candy": {
    "whatIsThis": "Balas, pirulitos, chicletes e doces de festa são alimentos sólidos.",
    "carryOnReason": "Passam sem restrição na cabine.",
    "checkedReason": "Também despachados.",
    "travelTips": [
      "Uma bala ou chiclete na decolagem ajuda a destapar os ouvidos.",
      "Em Singapura a importação de chiclete é proibida: deixe em casa nessa viagem."
    ],
    "faq": [
      {
        "question": "Posso levar doces na bagagem de mão?",
        "answer": "Pode, sem limite. Doce de leite em pote conta como líquido em voo internacional."
      }
    ]
  },
  "cookies": {
    "whatIsThis": "Biscoitos e bolachas são alimentos sólidos.",
    "carryOnReason": "Passam sem limite na cabine.",
    "checkedReason": "Também despachados, numa caixa para não virar farelo.",
    "travelTips": [
      "Biscoitos industrializados na embalagem original passam fácil na alfândega.",
      "Doces com recheio cremoso caseiro podem ser barrados na alfândega de alguns países."
    ],
    "faq": [
      {
        "question": "Posso levar biscoito no avião?",
        "answer": "Pode, na cabine e despachado."
      }
    ]
  },
  "nuts": {
    "whatIsThis": "Castanhas, amendoim, nozes e amêndoas são alimentos sólidos.",
    "carryOnReason": "Passam sem limite na cabine.",
    "checkedReason": "Também despachados.",
    "travelTips": [
      "Avise a companhia com antecedência se houver alergia grave a amendoim.",
      "Castanha-do-pará torrada e embalada passa mais fácil na alfândega do que castanha crua com casca."
    ],
    "faq": [
      {
        "question": "Posso levar castanha-do-pará para o exterior?",
        "answer": "Pode levar no avião. Na chegada, declare: alguns países, como Austrália e Estados Unidos, controlam produtos vegetais."
      }
    ]
  },
  "tea-bags": {
    "whatIsThis": "Chá em saquinho ou a granel é alimento seco.",
    "carryOnReason": "Passa sem limite na cabine.",
    "checkedReason": "Também despachado.",
    "travelTips": [
      "Erva-mate e chás de ervas secas costumam passar; plantas frescas, não.",
      "Mantenha a embalagem original para evitar perguntas na inspeção."
    ],
    "faq": [
      {
        "question": "Posso levar chá no avião?",
        "answer": "Pode, em saquinho ou a granel, na cabine e despachado."
      }
    ]
  },
  "honey": {
    "whatIsThis": "O mel é grosso, mas conta como líquido na inspeção.",
    "carryOnReason": "Na cabine, em voos internacionais, só em potes de até 100 ml. Em voos domésticos no Brasil, sem limite. Em voos internacionais saindo do Brasil vale a regra dos 100 ml: frascos de até 100 ml dentro de um saco plástico transparente de 1 litro, um por passageiro. Em voos domésticos no Brasil não há esse limite para líquidos. Em Portugal (Lisboa, Porto, Faro) a regra dos 100 ml continua valendo em 2026, enquanto alguns aeroportos europeus, como Roma-Fiumicino, Milão, Dublin e Viena, já aceitam até 2 litros.",
    "checkedReason": "No despacho, sim, bem embalado num saco caso o pote quebre.",
    "carryOnConditions": [
      "Em voos internacionais: frascos de até 100 ml, num saco transparente de 1 litro por passageiro",
      "Vale a capacidade impressa na embalagem, não o que sobrou dentro",
      "Remédios e comida de bebê podem passar de 100 ml se forem necessários na viagem"
    ],
    "travelTips": [
      "Os potes de 100 ml são perfeitos para a cabine em voos internacionais.",
      "O mel está entre as exceções da UE: até 2 kg podem entrar vindos de fora da UE."
    ],
    "faq": [
      {
        "question": "Posso levar mel na bagagem de mão?",
        "answer": "Em voos domésticos no Brasil, sim. Em internacionais, só até 100 ml."
      }
    ]
  },
  "beef-jerky": {
    "whatIsThis": "Carne-seca e beef jerky são alimentos sólidos de origem animal.",
    "carryOnReason": "Passam pela inspeção de segurança na cabine.",
    "checkedReason": "Também despachados.",
    "travelTips": [
      "O problema é a alfândega: carnes e embutidos estão entre os produtos de origem animal que a vigilância agropecuária costuma barrar na chegada ao Brasil.",
      "Na União Europeia, carne e laticínios vindos de fora da UE são proibidos para viajantes."
    ],
    "faq": [
      {
        "question": "Posso trazer beef jerky dos Estados Unidos?",
        "answer": "Não é recomendável: produtos de carne costumam ser retidos na chegada ao Brasil. Declare sempre."
      }
    ]
  },
  "melatonin": {
    "whatIsThis": "No Brasil, a Anvisa liberou a melatonina como suplemento em dose baixa; doses maiores são medicamento.",
    "carryOnReason": "Comprimidos e gomas passam sem limite na cabine. Melatonina em gotas segue a regra dos líquidos nos voos internacionais.",
    "checkedReason": "Também despachada, mas é melhor levar na cabine com os outros remédios.",
    "travelTips": [
      "A melatonina de 5 ou 10 mg comprada nos Estados Unidos é bem mais forte que a vendida como suplemento no Brasil.",
      "No Reino Unido ela é vendida com receita; no Japão e em Singapura é medicamento: leve a embalagem original."
    ],
    "faq": [
      {
        "question": "Posso trazer melatonina dos Estados Unidos?",
        "answer": "Para uso pessoal, em quantidade pequena e na embalagem original, normalmente sim."
      },
      {
        "question": "Quando tomar contra o jet lag?",
        "answer": "Na hora de dormir do país de destino, por algumas noites."
      }
    ]
  },
  "vitamins": {
    "whatIsThis": "Vitaminas e suplementos em cápsula ou comprimido são sólidos.",
    "carryOnReason": "Passam sem limite na cabine; vitaminas líquidas seguem a regra dos líquidos nos voos internacionais.",
    "checkedReason": "Também despachadas.",
    "travelTips": [
      "Na volta ao Brasil, suplementos para uso pessoal entram na cota de US$ 1.000; quantidades grandes de itens iguais podem ser vistas como comerciais.",
      "No Japão, alguns suplementos são considerados medicamento e têm limite de quantidade."
    ],
    "faq": [
      {
        "question": "Posso trazer vitaminas dos EUA?",
        "answer": "Para uso pessoal, sim, na embalagem original e dentro da cota."
      }
    ]
  },
  "mug": {
    "whatIsThis": "Canecas e xícaras não têm restrição.",
    "carryOnReason": "Vão na cabine, vazias. Garrafa térmica ou copo térmico tem de estar vazio na inspeção de voo internacional.",
    "checkedReason": "Também despachadas, bem embrulhadas.",
    "travelTips": [
      "Canecas de cerâmica quebram fácil no porão: melhor na cabine.",
      "Encha a garrafinha depois da inspeção."
    ],
    "faq": [
      {
        "question": "Posso passar com copo térmico na inspeção?",
        "answer": "Pode, se estiver vazio."
      }
    ]
  },
  "costume-jewelry": {
    "whatIsThis": "Bijuterias não têm restrição de segurança.",
    "carryOnReason": "Podem ir na cabine.",
    "checkedReason": "Também despachadas.",
    "travelTips": [
      "Pulseiras e colares de metal podem apitar no detector: coloque na bandeja.",
      "Bijuterias compradas no exterior entram na cota de US$ 1.000; muitas peças iguais podem parecer revenda."
    ],
    "faq": [
      {
        "question": "Preciso declarar bijuteria?",
        "answer": "As suas, de uso pessoal, não. Compras que passem da cota, sim."
      }
    ]
  },
  "tennis-racket": {
    "whatIsThis": "Raquetes de tênis são equipamento esportivo.",
    "carryOnReason": "Na maioria das companhias podem ir na cabine se couberem no compartimento; algumas contam a raquete como bagagem de mão.",
    "checkedReason": "Também despachadas, numa capa acolchoada.",
    "travelTips": [
      "Confira as regras da companhia antes: em tarifas básicas a raquete pode ocupar o lugar da mala de mão.",
      "Bolas de tênis podem ir na cabine e no despacho."
    ],
    "faq": [
      {
        "question": "Posso levar raquete de tênis na bagagem de mão?",
        "answer": "Na maioria das companhias, sim. Confira o tamanho e a franquia da sua tarifa."
      }
    ]
  },
  "umbrella": {
    "whatIsThis": "Guarda-chuvas comuns e dobráveis não são proibidos.",
    "carryOnReason": "Podem ir na cabine.",
    "checkedReason": "Também despachados.",
    "travelTips": [
      "Guarda-chuvas com ponta metálica muito afiada podem ser inspecionados, mas costumam passar.",
      "Um dobrável ocupa pouco espaço na mala de 10 kg."
    ],
    "faq": [
      {
        "question": "Posso levar guarda-chuva no avião?",
        "answer": "Pode, na cabine e no despacho."
      }
    ]
  },
  "knife": {
    "whatIsThis": "Facas são objetos cortantes.",
    "carryOnReason": "Na cabine são proibidas; na UE, qualquer lâmina acima de 6 cm, e mesmo menores podem ser recusadas. Na União Europeia, facas e tesouras com lâmina acima de 6 cm são proibidas na cabine, assim como estiletes e lâminas de barbear de qualquer tamanho. Nos voos no Brasil, objetos cortantes também são barrados na inspeção; a palavra final é sempre do agente.",
    "checkedReason": "No despacho são permitidas, embrulhadas e com a lâmina protegida.",
    "travelTips": [
      "Canivete pequeno pode até passar na Europa, mas o risco de perder na inspeção é grande.",
      "Facas de churrasco e de cozinha: só despachadas."
    ],
    "faq": [
      {
        "question": "Posso levar canivete na bagagem de mão?",
        "answer": "O mais seguro é despachar."
      }
    ]
  },
  "lighter": {
    "whatIsThis": "Isqueiros comuns a gás são permitidos em quantidade limitada.",
    "carryOnReason": "Um isqueiro por pessoa, levado no bolso, não na mala.",
    "checkedReason": "No despacho isqueiros são proibidos.",
    "travelTips": [
      "Isqueiros maçarico (chama azul) são proibidos na cabine e no despacho.",
      "Refil de gás para isqueiro é proibido em qualquer bagagem."
    ],
    "faq": [
      {
        "question": "Posso colocar isqueiro na mala despachada?",
        "answer": "Não. Um só, no bolso, pode ir na cabine."
      }
    ]
  },
  "cough-syrup": {
    "carryOnReason": "Frascos de até 100 ml vão no saquinho transparente de líquidos. Um frasco maior também pode ir na bagagem de mão se você precisar dele durante a viagem: os Estados Unidos aceitam líquidos de uso médico em quantidade razoável, desde que declarados, e o Canadá aceita xarope para tosse acima de 100 ml sem documento. Na União Europeia, incluindo Portugal, os medicamentos ficam fora do limite de 100 ml. A palavra final é sempre do agente de segurança.",
    "carryOnConditions": [
      "Se o frasco passar de 100 ml, avise na inspeção e apresente-o separado",
      "O Reino Unido pede comprovante de prescrição acima de 100 ml, e Singapura, uma carta do médico",
      "Em voos internacionais saindo do Brasil, confirme antes com a companhia ou o aeroporto se pedem receita"
    ],
    "checkedReason": "Na mala despachada, o xarope para tosse pode ir até em frasco grande. É o mais prático se você não for usá-lo durante o voo.",
    "checkedConditions": [
      "Feche bem a tampa e coloque o frasco num saco vedado, caso vaze"
    ],
    "travelTips": [
      "Leve o xarope no frasco original, com o rótulo: na inspeção dá para ver na hora o que é."
    ]
  }
};
