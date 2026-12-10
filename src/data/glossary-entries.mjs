export const GLOSSARY_CATEGORIES = [
  { id: 'arquitetura', label: 'SDLC e Arquitetura' },
  { id: 'inferencia', label: 'Inferência e LLMs' },
  { id: 'estatistica', label: 'Estatística e Evals' },
  { id: 'papers', label: 'Papers e Pesquisa' },
];

export const GLOSSARY_ENTRIES = [
  {
    id: 'agentic-sdlc',
    term: 'Agentic SDLC',
    alsoKnownAs: 'esteira de desenvolvimento agêntica',
    category: 'arquitetura',
    aliases: ['Agentic SDLC', 'SDLC agêntico'],
    shortDefinition:
      'Uso de agentes de IA integrados ao ciclo de desenvolvimento de software (specs, geração, testes, revisão e CI) com gates determinísticos de controle.',
    explanation:
      'Não significa deixar um modelo commitar código sem supervisão. Significa estruturar specs, permissões, verificadores automáticos (schema, lint, testes, segurança) e trilhas de auditoria para que agentes acelerem entregas sem degradar confiabilidade em produção.',
    checkpointId: 'cp-agentic-sdlc',
  },
  {
    id: 'agent-skills',
    term: 'Agent Skills',
    alsoKnownAs: 'habilidades modulares sob demanda',
    category: 'arquitetura',
    aliases: ['Agent Skills', 'Agent Skill'],
    shortDefinition:
      'Pacotes modulares de instruções e procedimentos carregados pelo agente apenas quando a tarefa precisa daquele domínio.',
    explanation:
      'Em vez de encher o prompt do sistema global com centenas de regras que diluem a atenção e queimam tokens em toda chamada, você isola procedimentos específicos (ex.: deploy, observabilidade, migração) e injeta sob demanda.',
    checkpointId: 'cp-agentic-sdlc',
  },
  {
    id: 'json-schema',
    term: 'JSON Schema',
    alsoKnownAs: 'contrato tipado de structured output',
    category: 'arquitetura',
    aliases: ['JSON Schema'],
    shortDefinition:
      'Especificação formal que define campos obrigatórios, tipos e formatos permitidos em um JSON para validar ou restringir a saída do modelo.',
    explanation:
      'Em produção, funciona como contrato entre o LLM probabilístico e o código determinístico ao redor. Se o retorno viola o schema, o erro exato volta para autocorreção antes de acionar ferramentas ou quebrar parsers.',
    checkpointId: 'cp-mcp-contracts',
  },
  {
    id: 'slopsquatting',
    term: 'slopsquatting',
    alsoKnownAs: 'ataque via pacote alucinado',
    category: 'arquitetura',
    aliases: ['slopsquatting'],
    shortDefinition:
      'Risco de segurança em que um modelo inventa o nome de uma biblioteca inexistente e um atacante registra esse nome exatamente no npm ou PyPI.',
    explanation:
      'Diferente de typosquatting (erro de digitação humano), modelos erram nomes de pacotes de forma previsível e repetida. Se o pipeline rodar npm install ou pip install sem travar dependências contra uma lista aprovada, instala código malicioso.',
    trap:
      'Pedir no prompt para o modelo usar apenas pacotes reais não resolve; o bloqueio precisa ser determinístico no CI comparando imports contra lockfile ou registry permitido.',
    checkpointId: 'cp-agentic-sdlc',
  },
  {
    id: 'p-value',
    term: 'p-value',
    alsoKnownAs: 'valor-p, nível descritivo',
    category: 'estatistica',
    aliases: ['p-value', 'p-values', 'p-valor', 'valor-p'],
    shortDefinition:
      'Probabilidade de observar uma diferença pelo menos tão extrema quanto a da amostra, assumindo que não existe diferença real nenhuma (hipótese nula).',
    explanation:
      'Responde apenas a uma pergunta condicional: "se os dois prompts ou modelos fossem iguais na prática, qual seria a chance de sair esse placar só por sorte da amostra?". Quanto menor o p-value, mais improváveis ficam os dados sob a hipótese de puro acaso.',
    trap:
      'p-value = 0.03 NÃO significa "97% de chance da mudança ser melhor". Também não mede o tamanho do ganho: com 1 milhão de casos, uma melhora inútil de 0,1% dá p-value minúsculo; com 20 casos, um ganho real grande pode dar p-value alto.',
    checkpointId: 'cp-stats-benchmarks',
  },
  {
    id: 'p-hacking',
    term: 'p-hacking',
    alsoKnownAs: 'múltiplas comparações, data dredging, caça à significância',
    category: 'estatistica',
    aliases: ['p-hacking'],
    shortDefinition:
      'Testar dezenas de variações ou fatiar os dados até encontrar um p-value menor que 0.05 por pura coincidência estatística.',
    explanation:
      'Se você usa limiar de 5% (0.05) e testa 20 prompts diferentes no mesmo conjunto de validação sem corrigir para múltiplas comparações, a chance de pelo menos um parecer "estatisticamente significativo" mesmo sendo inútil sobe para 64%.',
    trap:
      'Em engenharia de IA, isso acontece toda vez que alguém escolhe o prompt vencedor no mesmo dataset usado para iterar e não valida depois em um conjunto holdout separado.',
    checkpointId: 'cp-stats-benchmarks',
  },
  {
    id: 'hipotese-nula',
    term: 'hipótese nula',
    alsoKnownAs: 'H0',
    category: 'estatistica',
    aliases: ['hipótese nula'],
    shortDefinition:
      'Cenário padrão assumido antes do teste: não há diferença real nem efeito entre as duas opções comparadas.',
    explanation:
      'Em um teste estatístico, você assume primeiro que o novo modelo ou prompt não mudou nada de verdade (ou seja, toda diferença observada veio do acaso). Só rejeita essa ideia se os dados forem muito improváveis nesse cenário.',
    trap:
      'Não conseguir rejeitar a hipótese nula não prova que os dois sistemas são iguais; muitas vezes a amostra só era pequena demais para detectar a diferença.',
    checkpointId: 'cp-stats-benchmarks',
  },
  {
    id: 'intervalo-de-confianca',
    term: 'intervalo de confiança',
    alsoKnownAs: 'CI (Confidence Interval), bootstrap, intervalo de Wilson',
    category: 'estatistica',
    aliases: ['intervalo de confiança', 'intervalos de confiança'],
    shortDefinition:
      'Faixa de valores plausíveis ao redor da métrica medida que mostra o tamanho da incerteza causada pelo tamanho da amostra.',
    explanation:
      'Em vez de olhar só uma média solta ("72% de acerto"), o intervalo mostra a margem provável ("entre 58% e 84%"). Em evals pequenos, a faixa é larga porque poucos exemplos geram muita variação.',
    trap:
      'Com apenas 30 exemplos binários, a margem de erro passa de +/- 17 pontos percentuais. Comparar diferenças de 5% nessa escala sem mostrar o intervalo engana qualquer leitura.',
    checkpointId: 'cp-stats-benchmarks',
  },
  {
    id: 'holdout',
    term: 'holdout',
    alsoKnownAs: 'conjunto de teste cego',
    category: 'estatistica',
    aliases: ['holdout'],
    shortDefinition:
      'Conjunto de exemplos separado desde o início e nunca usado durante os ajustes, reservado apenas para a medição final.',
    explanation:
      'Serve para separar a etapa de busca (onde você testa ideias e erra à vontade em dev) da etapa de confirmação. Só entra em cena depois que o prompt, fluxo ou arquitetura já foi escolhido.',
    trap:
      'Se você olha os erros do holdout e ajusta o sistema para consertá-los várias vezes, o holdout deixa de ser cego e passa a sofrer do mesmo viés do conjunto de desenvolvimento.',
    checkpointId: 'cp-stats-benchmarks',
  },
  {
    id: 'regressao-a-media',
    term: 'regressão à média',
    alsoKnownAs: 'regression to the mean',
    category: 'estatistica',
    aliases: ['regressão à média'],
    shortDefinition:
      'Tendência de um resultado extremo obtido em uma amostra pequena ou ruidosa voltar para perto da média real quando medido de novo.',
    explanation:
      'Quando você escolhe o "campeão" entre vários prompts testados em poucos exemplos, parte da vantagem dele veio de sorte naquela amostra. Ao rodar em dados novos, a sorte não se repete e a nota cai.',
    checkpointId: 'cp-stats-benchmarks',
  },
  {
    id: 'paradoxo-de-simpson',
    term: 'paradoxo de Simpson',
    alsoKnownAs: 'viés de agregação',
    category: 'estatistica',
    aliases: ['paradoxo de Simpson'],
    shortDefinition:
      'Fenômeno em que uma tendência aparece na média geral, mas se inverte completamente quando os dados são separados por categoria.',
    explanation:
      'Um sistema pode parecer melhor no total apenas porque recebeu mais casos fáceis no período novo, mesmo tendo piorado dentro de cada tipo de tarefa isoladamente.',
    trap:
      'Sempre segmente métricas de eval por tipo de pergunta, idioma ou complexidade antes de confiar em uma única média agregada.',
    checkpointId: 'cp-stats-benchmarks',
  },
  {
    id: 'autoregressivo',
    term: 'modelo autoregressivo',
    alsoKnownAs: 'autoregressive LLM',
    category: 'inferencia',
    aliases: ['modelo autoregressivo', 'autoregressivo'],
    shortDefinition:
      'Modelo que gera texto prevendo um token por vez, usando tudo que já foi escrito antes (prompt + tokens gerados) como entrada para o próximo passo.',
    explanation:
      'Ao contrário de um humano que planeja uma resposta inteira antes de digitar, um LLM autoregressivo decide cada próximo pedaço de palavra sequencialmente. Cada token gerado passa a fazer parte do contexto do passo seguinte.',
    trap:
      'Como cada token depende do anterior, erros precoces contaminam os passos seguintes e respostas longas custam caro em latência.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'prefill',
    term: 'prefill',
    alsoKnownAs: 'prompt processing phase',
    category: 'inferencia',
    aliases: ['prefill'],
    shortDefinition:
      'Primeira fase da inferência de um LLM, em que todos os tokens de entrada (prompt) são processados em paralelo antes de sair o primeiro token.',
    explanation:
      'Como todo o texto de entrada já é conhecido de uma vez, a GPU consegue multiplicar matrizes em bloco grande para ler o prompt inteiro e preencher o KV Cache inicial.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'decode',
    term: 'decode',
    alsoKnownAs: 'generation phase',
    category: 'inferencia',
    aliases: ['decode'],
    shortDefinition:
      'Segunda fase da inferência de um LLM, em que a resposta é gerada um token por vez em sequência até terminar.',
    explanation:
      'Diferente do prefill, cada passo do decode gera apenas um token novo, mas ainda precisa ler os pesos do modelo e o histórico acumulado da memória. Por isso é muito mais sensível à banda de memória da GPU.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'compute-bound',
    term: 'compute-bound',
    alsoKnownAs: 'limitado por computação',
    category: 'inferencia',
    aliases: ['compute-bound'],
    shortDefinition:
      'Situação em que a velocidade de uma operação é limitada pela capacidade de cálculo (FLOPs) da CPU ou GPU, não pela transferência de memória.',
    explanation:
      'Acontece tipicamente na fase de prefill com prompts longos ou lotes grandes, onde a GPU passa a maior parte do tempo ocupada fazendo contas em paralelo.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'memory-bound',
    term: 'memory-bound',
    alsoKnownAs: 'limitado por largura de banda de memória',
    category: 'inferencia',
    aliases: ['memory-bound'],
    shortDefinition:
      'Situação em que a velocidade é travada pelo tempo de buscar dados na memória (VRAM/RAM), deixando as unidades de cálculo esperando.',
    explanation:
      'É o gargalo clássico da fase de decode: para gerar um único token novo, o chip precisa carregar gigabytes de pesos e KV Cache da VRAM.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'ttft',
    term: 'TTFT',
    alsoKnownAs: 'Time To First Token',
    category: 'inferencia',
    aliases: ['TTFT'],
    caseSensitive: true,
    shortDefinition:
      'Tempo entre enviar a requisição e receber o primeiro token da resposta do modelo.',
    explanation:
      'Mede a responsividade percebida logo após o envio do prompt e é dominado pela fase de prefill, pelo tamanho do contexto de entrada e pela fila de requisições.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'tpot',
    term: 'TPOT',
    alsoKnownAs: 'Time Per Output Token',
    category: 'inferencia',
    aliases: ['TPOT'],
    caseSensitive: true,
    shortDefinition:
      'Tempo médio gasto para gerar cada token subsequente da resposta durante a fase de decode.',
    explanation:
      'Define a velocidade de leitura em streaming (tokens por segundo). Mesmo com TTFT rápido, um TPOT alto faz respostas longas demorarem muito para terminar.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'kv-cache',
    term: 'KV Cache',
    alsoKnownAs: 'Key-Value Cache',
    category: 'inferencia',
    aliases: ['KV Cache', 'KV cache'],
    shortDefinition:
      'Memória mantida em VRAM com os vetores de chave (Key) e valor (Value) já calculados para os tokens anteriores do contexto.',
    explanation:
      'Sem o KV Cache, o modelo teria que recalcular toda a atenção do prompt inteiro a cada novo token gerado. Guardando esses vetores intermediários, cada passo calcula atenção apenas para o token novo contra o histórico em cache.',
    trap:
      'Cresce linearmente com tamanho do contexto e número de usuários simultâneos, virando rápido o principal consumidor de VRAM em produção.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'gqa',
    term: 'GQA',
    alsoKnownAs: 'Grouped-Query Attention',
    category: 'inferencia',
    aliases: ['GQA', 'Grouped-Query Attention'],
    caseSensitive: true,
    shortDefinition:
      'Arquitetura de atenção onde vários cabeçotes de consulta (queries) compartilham o mesmo par de Key e Value para economizar memória.',
    explanation:
      'Reduz drasticamente o tamanho do KV Cache em VRAM e diminui o tráfego de memória durante o decode, permitindo contextos maiores e mais concorrência com perda mínima de qualidade.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'paged-attention',
    term: 'PagedAttention',
    alsoKnownAs: 'atenção paginada (vLLM)',
    category: 'inferencia',
    aliases: ['PagedAttention'],
    shortDefinition:
      'Técnica de gerenciamento de memória que divide o KV Cache em blocos pequenos não contíguos, parecida com memória virtual de sistemas operacionais.',
    explanation:
      'Evita reservar um bloco gigante contínuo de VRAM para cada requisição com base no tamanho máximo possível. Reduz fragmentação interna e permite servir muito mais requisições simultâneas na mesma GPU.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'lost-in-the-middle',
    term: 'lost in the middle',
    alsoKnownAs: 'degradação no meio do contexto',
    category: 'inferencia',
    aliases: ['lost in the middle'],
    shortDefinition:
      'Padrão empírico em que LLMs aproveitam bem informações no começo e no fim do prompt, mas erram ou ignoram trechos enterrados no meio.',
    explanation:
      'Mesmo quando o modelo aceita 100k+ tokens sem erro de sintaxe, a taxa de recuperação de fatos relevantes cai em forma de U conforme o dado crítico fica cercado por texto irrelevante no meio da janela.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'erro-composto',
    term: 'erro composto',
    alsoKnownAs: 'compound error',
    category: 'inferencia',
    aliases: ['erro composto'],
    shortDefinition:
      'Queda acelerada da taxa de sucesso quando um fluxo encadeia várias chamadas probabilísticas em sequência.',
    explanation:
      'Se cada passo acerta 95% das vezes de forma independente, em 15 passos seguidos a chance de sucesso total cai para 0.95^15 = 46,3%. Um erro no meio também costuma corromper os passos seguintes.',
    checkpointId: 'cp-llm-behavior',
  },
  {
    id: 'baseline',
    term: 'baseline',
    alsoKnownAs: 'linha de base / referência comparativa',
    category: 'papers',
    aliases: ['baselines', 'baseline'],
    shortDefinition:
      'Ponto de referência simples e bem configurado usado como régua para saber se uma técnica nova realmente trouxe ganho.',
    explanation:
      'Antes de comemorar o resultado de um sistema complexo ou paper, você compara contra a solução mais direta possível (ex.: busca léxica simples, prompt direto bem escrito ou modelo anterior ajustado).',
    trap:
      'Comparar uma arquitetura sofisticada contra um baseline mal configurado cria ganhos ilusórios no papel.',
    checkpointId: 'cp-paper-dissection',
  },
  {
    id: 'ablation',
    term: 'ablation',
    alsoKnownAs: 'estudo de ablação',
    category: 'papers',
    aliases: ['ablations', 'ablation'],
    shortDefinition:
      'Experimento em que você remove ou desliga uma peça por vez de um sistema para medir quanto cada parte realmente contribui.',
    explanation:
      'Se um paper propõe 4 mudanças juntas e ganha 5% no benchmark, a ablação mostra se todas as 4 ajudaram ou se 1 mudança carregou tudo e as outras 3 só adicionaram complexidade.',
    checkpointId: 'cp-paper-dissection',
  },
  {
    id: 'data-contamination',
    term: 'data contamination',
    alsoKnownAs: 'contaminação de dados de teste',
    category: 'papers',
    aliases: ['data contamination'],
    shortDefinition:
      'Quando perguntas ou exemplos do benchmark de avaliação já estavam presentes nos dados de treino do modelo.',
    explanation:
      'Faz o modelo parecer capaz de raciocinar ou generalizar quando na prática ele apenas memorizou respostas vistas durante o pré-treino ou pós-treino.',
    checkpointId: 'cp-paper-dissection',
  },
  {
    id: 'zero-shot',
    term: 'zero-shot',
    alsoKnownAs: 'sem exemplos prévios no prompt',
    category: 'papers',
    aliases: ['zero-shot'],
    shortDefinition:
      'Pedir para o modelo executar uma tarefa apenas com a instrução, sem incluir exemplos resolvidos no prompt.',
    explanation:
      'Contrasta com few-shot (quando você coloca alguns pares de entrada/saída de exemplo). Em papers, usar um prompt zero-shot fraco como baseline costuma inflar artificialmente a vantagem do método proposto.',
    checkpointId: 'cp-paper-dissection',
  },
  {
    id: 'test-time-compute',
    term: 'test-time compute',
    alsoKnownAs: 'inference-time scaling',
    category: 'papers',
    aliases: ['test-time compute'],
    shortDefinition:
      'Gastar mais computação durante a resposta (gerando raciocínio longo, múltiplas tentativas ou verificação) para melhorar a qualidade sem retreinar o modelo.',
    explanation:
      'Troca latência e custo por token por maior taxa de acerto em problemas difíceis. Ao ler um paper, vale separar o ganho vindo da ideia nova do ganho vindo só de gerar 10x mais tokens.',
    checkpointId: 'cp-paper-dissection',
  },
  {
    id: 'llm-as-a-judge',
    term: 'LLM-as-a-judge',
    alsoKnownAs: 'modelo avaliador automático',
    category: 'papers',
    aliases: ['LLM-as-a-judge'],
    shortDefinition:
      'Uso de um LLM para dar nota ou escolher a melhor resposta produzida por outro modelo em escala.',
    explanation:
      'Acelera avaliações onde não existe gabarito exato de código ou matemática, mas carrega vieses conhecidos: juízes automáticos tendem a preferir textos mais longos, tom confiante e respostas geradas por modelos da mesma família.',
    trap:
      'Sem calibrar e auditar o juiz contra avaliações humanas em uma amostra, a métrica mede estilo mais do que correção.',
    checkpointId: 'cp-paper-dissection',
  },
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildGlossaryMatcher() {
  const aliasPairs = [];
  const exactMap = new Map();
  const lowerMap = new Map();

  for (const entry of GLOSSARY_ENTRIES) {
    const terms = entry.aliases && entry.aliases.length > 0 ? entry.aliases : [entry.term];
    for (const alias of terms) {
      aliasPairs.push({ alias, entry });
      if (entry.caseSensitive) {
        exactMap.set(alias, entry);
      } else {
        lowerMap.set(alias.toLowerCase(), entry);
      }
    }
  }

  // Sort longest first so multi-word terms win over shorter substrings
  aliasPairs.sort((a, b) => b.alias.length - a.alias.length);
  const pattern = aliasPairs.map((p) => escapeRegExp(p.alias)).join('|');
  const regex = new RegExp(`(?<![\\p{L}\\p{N}_-])(${pattern})(?![\\p{L}\\p{N}_-])`, 'giu');

  function resolve(matchedText) {
    if (exactMap.has(matchedText)) {
      return exactMap.get(matchedText);
    }
    return lowerMap.get(matchedText.toLowerCase()) || null;
  }

  return { regex, resolve };
}

export function findMatchingEntryIds(markdownBody) {
  if (!markdownBody) return [];
  // Strip fenced code blocks and inline code so code samples do not generate false backlinks
  const cleaned = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]+`/g, ' ');

  const { regex, resolve } = buildGlossaryMatcher();
  const ids = new Set();
  for (const match of cleaned.matchAll(regex)) {
    const entry = resolve(match[1]);
    if (entry) {
      ids.add(entry.id);
    }
  }
  return Array.from(ids);
}
