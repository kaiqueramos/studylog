export type LevelId = 'base' | 'profundidade' | 'maestria';

export interface Subcheckpoint {
  id: string;
  title: string;
  artifact?: string;
}

export interface Checkpoint {
  id: string;
  code: string;
  title: string;
  theme: string;
  level: LevelId;
  masteryCriterion: string;
  noteUrl?: string;
  subcheckpoints: Subcheckpoint[];
}

export interface RoadmapArea {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  icon: 'function' | 'cpu' | 'stack' | 'flask' | 'compass';
  checkpoints: Checkpoint[];
}

export const LEVEL_META: Record<LevelId, { label: string; short: string }> = {
  base: { label: 'Nível 1: Base', short: 'Base' },
  profundidade: { label: 'Nível 2: Profundidade', short: 'Profundidade' },
  maestria: { label: 'Nível 3: Maestria', short: 'Maestria' },
};

export const ROADMAP_AREAS: RoadmapArea[] = [
  {
    id: 'fundamentos',
    code: 'A1',
    title: 'Fundamentos Matemáticos e Dados',
    subtitle: 'Base formal para não depender de metáfora quando o assunto entra em geometria, probabilidade e causalidade.',
    icon: 'function',
    checkpoints: [
      {
        id: 'cp-linalg-calc',
        code: '1.1',
        title: 'Álgebra linear e cálculo aplicados a redes',
        theme: 'Álgebra & Cálculo',
        level: 'base',
        masteryCriterion: 'Explicar projeções, SVD/low-rank e regra da cadeia sem recorrer a analogias vagas.',
        subcheckpoints: [
          {
            id: 'sub-vectors-dot',
            title: 'Espaços vetoriais, produto escalar, norma e similaridade de cosseno',
            artifact: 'Base de embeddings e atenção',
          },
          {
            id: 'sub-svd-lowrank',
            title: 'Multiplicação matricial em lote, autovalores e decomposição SVD (low-rank)',
            artifact: 'Fundamento matemático de LoRA',
          },
          {
            id: 'sub-backprop-micrograd',
            title: 'Gradientes, regra da cadeia em grafos e backprop implementado do zero',
            artifact: 'Prática: micrograd (Karpathy)',
          },
          {
            id: 'sub-optimizers',
            title: 'Otimizadores na prática: SGD com momentum, AdamW e schedule de learning rate',
            artifact: 'Impacto real em memória de treino',
          },
        ],
      },
      {
        id: 'cp-prob-stats',
        code: '1.2',
        title: 'Probabilidade, teoria da informação e estatística crítica',
        theme: 'Estatística & Informação',
        level: 'base',
        masteryCriterion: 'Identificar erro metodológico, confusão entre p-valor e efeito, e interpretar entropia.',
        subcheckpoints: [
          {
            id: 'sub-mle-bayes',
            title: 'Distribuições, verossimilhança (MLE) e regularização sob ótica bayesiana',
            artifact: 'L2 como priori gaussiana',
          },
          {
            id: 'sub-entropy-kl',
            title: 'Entropia, cross-entropy, divergência KL e perplexidade',
            artifact: 'O que a função de perda realmente mede',
          },
          {
            id: 'sub-hypothesis-phacking',
            title: 'Testes de hipótese, intervalos de confiança, p-hacking e tamanho de efeito',
            artifact: 'Auditoria de estudos e benchmarks',
          },
          {
            id: 'sub-causality-dags',
            title: 'Viés de seleção, regressão à média e causalidade vs correlação (DAGs)',
            artifact: 'Leitura de dados observacionais',
          },
        ],
      },
      {
        id: 'cp-classical-ml',
        code: '1.3',
        title: 'Aprendizado clássico, validação e calibração',
        theme: 'ML Clássico',
        level: 'profundidade',
        masteryCriterion: 'Saber quando modelos tabulares superam deep learning e evitar vazamento de validação.',
        subcheckpoints: [
          {
            id: 'sub-bias-variance-leakage',
            title: 'Viés vs variância, validação temporal vs aleatória e data leakage',
            artifact: 'Separação estrita de treino e teste',
          },
          {
            id: 'sub-gbdt-tabular',
            title: 'Árvores de decisão e Gradient Boosting (XGBoost / LightGBM) em dados tabulares',
            artifact: 'Baseline forte antes de usar LLMs',
          },
          {
            id: 'sub-calibration',
            title: 'Calibração de probabilidades: Platt scaling, temperature scaling e Brier score',
            artifact: 'Confiabilidade de scores de modelo',
          },
        ],
      },
    ],
  },
  {
    id: 'arquitetura',
    code: 'A2',
    title: 'Arquitetura e Mecânica de Modelos',
    subtitle: 'Como Transformers, pós-treino e engines de inferência funcionam do token ao silício.',
    icon: 'cpu',
    checkpoints: [
      {
        id: 'cp-transformer-anatomy',
        code: '2.1',
        title: 'Anatomia completa do Transformer',
        theme: 'Transformers',
        level: 'base',
        masteryCriterion: 'Desenhar o fluxo completo de tensores da tokenização até os logits finais.',
        noteUrl: '/notas/mecanica-minima-de-llms/',
        subcheckpoints: [
          {
            id: 'sub-bpe-tokenization',
            title: 'Tokenização (BPE, Unigram) e efeitos em código, números e português',
            artifact: 'Prática: implementar BPE mínimo',
          },
          {
            id: 'sub-self-attention',
            title: 'Embeddings, Self-Attention (Q, K, V), Multi-Head e máscara causal',
            artifact: 'Paper: Attention Is All You Need',
          },
          {
            id: 'sub-rope-context',
            title: 'Positional encodings: sinusoidal, RoPE e extensão de janela de contexto',
            artifact: 'Degradação em contexto longo',
          },
          {
            id: 'sub-mlp-norm',
            title: 'Blocos MLP / SwiGLU, LayerNorm vs RMSNorm e fluxo residual',
            artifact: 'Implementação: GPT do zero',
          },
        ],
      },
      {
        id: 'cp-scale-posttraining',
        code: '2.2',
        title: 'Treinamento em escala e pós-treino',
        theme: 'Treino & Alinhamento',
        level: 'profundidade',
        masteryCriterion: 'Distinguir pré-treino, SFT, RLHF/DPO e RL de raciocínio, com noção de FLOPs.',
        subcheckpoints: [
          {
            id: 'sub-scaling-laws',
            title: 'Scaling Laws (Kaplan vs Chinchilla): parâmetros, tokens e orçamento de compute',
            artifact: 'Paper: Chinchilla (Hoffmann et al.)',
          },
          {
            id: 'sub-distributed-training',
            title: 'Paralelismo distribuído: Data, Tensor, Pipeline e ZeRO / FSDP',
            artifact: 'Gargalos de comunicação entre GPUs',
          },
          {
            id: 'sub-post-training-rl',
            title: 'SFT, Reward Modeling, RLHF (PPO), DPO e RL com recompensas verificáveis',
            artifact: 'Papers: InstructGPT, DPO, GRPO',
          },
          {
            id: 'sub-moe',
            title: 'Mistura de Especialistas (MoE): roteamento, balanceamento e parâmetros ativos',
            artifact: 'Capacidade vs custo por token',
          },
        ],
      },
      {
        id: 'cp-inference-hardware',
        code: '2.3',
        title: 'Inferência, memória e hardware',
        theme: 'Inferência',
        level: 'profundidade',
        masteryCriterion: 'Calcular VRAM necessária e diagnosticar se uma carga está presa em compute ou banda.',
        noteUrl: '/notas/mecanica-minima-de-llms/',
        subcheckpoints: [
          {
            id: 'sub-prefill-decode',
            title: 'Prefill (compute-bound) vs Decode (memory-bound) no modelo roofline',
            artifact: 'Relação direta com TTFT e TPOT',
          },
          {
            id: 'sub-kv-paged',
            title: 'KV Cache, GQA/MQA, FlashAttention e PagedAttention',
            artifact: 'Arquitetura de engines como vLLM',
          },
          {
            id: 'sub-quantization',
            title: 'Quantização (BF16, FP8, INT8, AWQ/GPTQ) e impacto em qualidade',
            artifact: 'Conta de memória por bilhão de parâmetros',
          },
          {
            id: 'sub-speculative-batching',
            title: 'Continuous batching e speculative decoding em produção',
            artifact: 'Trade-off latência vs throughput',
          },
        ],
      },
    ],
  },
  {
    id: 'sistemas',
    code: 'A3',
    title: 'Engenharia de Sistemas e Produção',
    subtitle: 'Decisões de arquitetura onde confiabilidade, latência e custo importam mais do que demonstração.',
    icon: 'stack',
    checkpoints: [
      {
        id: 'cp-rag-retrieval',
        code: '3.1',
        title: 'Recuperação de informação e arquitetura de contexto',
        theme: 'RAG & Busca',
        level: 'base',
        masteryCriterion: 'Escolher entre prompt, busca híbrida, fine-tuning e contexto longo com critério mensurável.',
        subcheckpoints: [
          {
            id: 'sub-hybrid-search',
            title: 'Busca léxica (BM25) vs vetorial densa vs busca híbrida com RRF',
            artifact: 'Quando embeddings falham em termos exatos',
          },
          {
            id: 'sub-chunking-rerank',
            title: 'Estratégias de chunking, metadados, reranking e contextual retrieval',
            artifact: 'Medir recall@k antes de culpar o LLM',
          },
          {
            id: 'sub-decision-matrix',
            title: 'Critério objetivo: Prompt vs RAG vs Fine-Tuning vs Contexto Longo',
            artifact: 'Frescor de dados, formato e latência',
          },
        ],
      },
      {
        id: 'cp-agents-reliability',
        code: '3.2',
        title: 'Sistemas agênticos, contratos e confiabilidade',
        theme: 'Agentes & Fluxos',
        level: 'profundidade',
        masteryCriterion: 'Desenhar fluxos com validação determinística, controle de erro composto e limite de impacto.',
        subcheckpoints: [
          {
            id: 'sub-tools-structured',
            title: 'Tool calling, structured outputs com gramáticas/schemas e idempotência',
            artifact: 'Contratos tipados na fronteira do modelo',
          },
          {
            id: 'sub-compound-error',
            title: 'Erro composto em fluxos multi-etapa e verificação entre passos',
            artifact: 'Conta p^n e pontos de controle',
          },
          {
            id: 'sub-workflows-vs-agents',
            title: 'Padrões determinísticos (roteamento, paralelo, evaluator-optimizer) vs agente aberto',
            artifact: 'Guia: Building Effective Agents',
          },
          {
            id: 'sub-security-injection',
            title: 'Segurança aplicada: prompt injection indireto, menor privilégio e sandbox',
            artifact: 'Contenção de blast radius',
          },
        ],
      },
      {
        id: 'cp-llmops-economics',
        code: '3.3',
        title: 'Observabilidade, latência e economia em escala',
        theme: 'LLMOps & Custo',
        level: 'profundidade',
        masteryCriterion: 'Instrumentar custo por tarefa bem-sucedida e operar roteamento e cache com segurança.',
        subcheckpoints: [
          {
            id: 'sub-latency-slos',
            title: 'Métricas reais de UX: TTFT, TPOT, ITL e percentis p95/p99',
            artifact: 'Orçamento de latência por etapa',
          },
          {
            id: 'sub-caching-routing',
            title: 'Prompt caching, roteamento entre modelos (frontier vs pequeno) e fallback',
            artifact: 'Redução de custo sem queda de qualidade',
          },
          {
            id: 'sub-tracing-replay',
            title: 'Tracing completo de execuções, replay determinístico e versionamento de prompts',
            artifact: 'Depuração de regressões em produção',
          },
        ],
      },
    ],
  },
  {
    id: 'pesquisa',
    code: 'A4',
    title: 'Dados, Evals e Pesquisa Aplicada',
    subtitle: 'Rigor científico para desmontar papers, construir avaliações confiáveis e reproduzir experimentos.',
    icon: 'flask',
    checkpoints: [
      {
        id: 'cp-paper-dissection',
        code: '4.1',
        title: 'Dissecação rápida de papers e leitura dos clássicos',
        theme: 'Papers',
        level: 'base',
        masteryCriterion: 'Avaliar a solidez de um paper em 15 minutos e dominar as referências fundacionais.',
        noteUrl: '/notas/como-ler-um-paper-em-15-minutos/',
        subcheckpoints: [
          {
            id: 'sub-four-pass-method',
            title: 'Método em 4 passos: Abstract -> Limitations -> Baselines/Ablations -> Setup',
            artifact: 'Rotina fixa para não cair em hype',
          },
          {
            id: 'sub-foundational-papers',
            title: 'Ler clássicos: Attention, Chinchilla, LoRA, RAG (Lewis), ReAct e DPO',
            artifact: 'Fichamento próprio de cada paper',
          },
          {
            id: 'sub-benchmark-traps',
            title: 'Detectar data contamination, baselines fracos e ausência de variância/custo',
            artifact: 'Checklist crítico de revisão',
          },
        ],
      },
      {
        id: 'cp-evals-practice',
        code: '4.2',
        title: 'Construção de Evals e análise de falhas',
        theme: 'Evals',
        level: 'profundidade',
        masteryCriterion: 'Substituir "olhômetro" por taxonomia de erros, métricas calibradas e regressão em CI.',
        subcheckpoints: [
          {
            id: 'sub-error-analysis',
            title: 'Análise manual de erros (open coding e axial coding) em amostras reais',
            artifact: 'Descobrir modos de falha antes da métrica',
          },
          {
            id: 'sub-judge-calibration',
            title: 'Avaliadores determinísticos vs LLM-as-a-judge e controle de viés do juiz',
            artifact: 'Alinhamento com rotulagem humana',
          },
          {
            id: 'sub-pass-at-k',
            title: 'Pass@1 vs Pass@k, variância entre rodadas e suíte de regressão contínua',
            artifact: 'Gate automatizado antes de deploy',
          },
          {
            id: 'sub-synthetic-evals',
            title: 'Geração de casos sintéticos adversariais sem contaminar o conjunto de teste',
            artifact: 'Cobertura de bordas críticas',
          },
        ],
      },
      {
        id: 'cp-reproduction',
        code: '4.3',
        title: 'Reprodução de resultados e experimentação',
        theme: 'Experimentação',
        level: 'maestria',
        masteryCriterion: 'Reproduzir uma técnica publicada em escala reduzida e provar o efeito via ablação.',
        subcheckpoints: [
          {
            id: 'sub-mini-repro',
            title: 'Reproduzir um paper recente em escala reduzida com código limpo e ablações',
            artifact: 'Relatório público de acertos e falhas',
          },
          {
            id: 'sub-ab-experiments',
            title: 'Desenhar experimentos A/B com poder estatístico em produto real',
            artifact: 'Validar ganho de negócio além de métrica offline',
          },
          {
            id: 'sub-test-time-audit',
            title: 'Auditar trade-off custo vs acurácia em test-time compute',
            artifact: 'Curva de Pareto entre latência, dólar e acerto',
          },
        ],
      },
    ],
  },
  {
    id: 'fronteira',
    code: 'A5',
    title: 'Fronteira, Epistemologia e Visão Crítica',
    subtitle: 'Dados macroeconômicos, limites estruturais de modelos e capacidade de sustentar debate no mais alto nível.',
    icon: 'compass',
    checkpoints: [
      {
        id: 'cp-macro-compute',
        code: '5.1',
        title: 'Economia de compute, energia e saturação de dados',
        theme: 'Macro & Dados',
        level: 'profundidade',
        masteryCriterion: 'Sustentar discussões sobre ritmo de avanço com séries históricas de compute e custo.',
        noteUrl: '/notas/fontes-sem-ruido/',
        subcheckpoints: [
          {
            id: 'sub-primary-data',
            title: 'Acompanhar séries primárias: Epoch AI, Artificial Analysis e estudos de adoção',
            artifact: 'Trocar manchete por série temporal',
          },
          {
            id: 'sub-physical-limits',
            title: 'Gargalos físicos: largura de banda HBM, energia elétrica e estoque de dados públicos',
            artifact: 'Por que escala pura encontra teto econômico',
          },
          {
            id: 'sub-value-capture',
            title: 'Comoditização de pesos vs defensibilidade em dados proprietários e fluxo',
            artifact: 'Análise técnica de estratégia de produto',
          },
        ],
      },
      {
        id: 'cp-interp-limits',
        code: '5.2',
        title: 'Interpretabilidade e limites cognitivos de modelos',
        theme: 'Interpretabilidade',
        level: 'maestria',
        masteryCriterion: 'Separar comportamento emergente mensurável de projeção antropomórfica.',
        subcheckpoints: [
          {
            id: 'sub-mech-interp',
            title: 'Interpretabilidade mecanística: probing, sparse autoencoders (SAEs) e circuitos',
            artifact: 'Literatura: Transformer Circuits',
          },
          {
            id: 'sub-hallucination-limits',
            title: 'Alucinação estrutural, calibração epistêmica e falhas de raciocínio autoregressivo',
            artifact: 'O que mais dados não resolve sozinho',
          },
          {
            id: 'sub-ood-generalization',
            title: 'Desempenho em benchmark estático vs generalização fora da distribuição (OOD)',
            artifact: 'Como testar raciocínio genuíno vs memorização',
          },
        ],
      },
      {
        id: 'cp-debate-synthesis',
        code: '5.3',
        title: 'Síntese, contra-exemplos e escrita técnica pública',
        theme: 'Comunicação & Debate',
        level: 'maestria',
        masteryCriterion: 'Publicar análises originais, reproduzíveis e defensáveis diante de especialistas céticos.',
        subcheckpoints: [
          {
            id: 'sub-write-critiques',
            title: 'Escrever críticas técnicas de papers ou arquiteturas com dados e ablações',
            artifact: 'Publicação contínua no studylog',
          },
          {
            id: 'sub-counterexamples',
            title: 'Construir conjuntos mínimos de contra-exemplos para testar modelos novos',
            artifact: 'Banco pessoal de testes adversariais',
          },
          {
            id: 'sub-architecture-reviews',
            title: 'Conduzir revisões técnicas com critérios explícitos de falha, latência e custo',
            artifact: 'Postura de rigor em qualquer mesa',
          },
        ],
      },
    ],
  },
];
