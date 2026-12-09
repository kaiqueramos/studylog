export type PhaseId = 'inicio' | 'meio' | 'fim';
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
  phase: PhaseId;
  title: string;
  subtitle: string;
  icon:
    | 'hard-drives'
    | 'function'
    | 'chart-bar'
    | 'cpu'
    | 'sliders-horizontal'
    | 'stack'
    | 'aperture'
    | 'flask'
    | 'shield-check';
  checkpoints: Checkpoint[];
}

export const PHASE_META: Record<
  PhaseId,
  { code: string; title: string; short: string; description: string }
> = {
  inicio: {
    code: 'Fase 1',
    title: 'Início: Nivelamento e Base Irrefutável',
    short: '1. Nivelamento',
    description:
      'Preparação de computação, matemática, estatística e aprendizado clássico para não depender de metáfora nem quebrar no básico.',
  },
  meio: {
    code: 'Fase 2',
    title: 'Meio: Núcleo Duro de IA e Engenharia',
    short: '2. Núcleo e Infra',
    description:
      'Domínio completo de arquiteturas neurais, treino em escala, alinhamento, inferência em hardware, sistemas em produção e multimodalidade.',
  },
  fim: {
    code: 'Fase 3',
    title: 'Fim: Rigor Científico, Fronteira e Autoridade',
    short: '3. Rigor e Fronteira',
    description:
      'Avaliação rigorosa, reprodução de papers, segurança adversarial, limites físicos/econômicos e síntese pública defensável em qualquer mesa.',
  },
};

export const LEVEL_META: Record<LevelId, { label: string; short: string }> = {
  base: { label: 'Nível 1: Base', short: 'Base' },
  profundidade: { label: 'Nível 2: Profundidade', short: 'Profundidade' },
  maestria: { label: 'Nível 3: Maestria', short: 'Maestria' },
};

export const ROADMAP_AREAS: RoadmapArea[] = [
  {
    id: 'base-cs',
    code: 'A1',
    phase: 'inicio',
    title: 'Computação, Sistemas e Dados',
    subtitle: 'Nivelamento de engenharia: memória, concorrência, sistemas distribuídos e fluxo numérico em tensores.',
    icon: 'hard-drives',
    checkpoints: [
      {
        id: 'cp-cs-runtime',
        code: '1.1',
        title: 'Memória, concorrência e gargalos de execução',
        theme: 'Sistemas & CPU',
        level: 'base',
        masteryCriterion: 'Identificar se um processo está limitado por CPU, cache de memória, disco ou rede com profiling real.',
        subcheckpoints: [
          {
            id: 'sub-memory-locality',
            title: 'Hierarquia de memória (L1/L2/L3, RAM, VRAM), localidade de cache e layout contíguo',
            artifact: 'Por que vetores contíguos vencem ponteiros',
          },
          {
            id: 'sub-concurrency-gil',
            title: 'Threads, processos, async I/O, locks, contenção e impacto do GIL em Python',
            artifact: 'Separar paralelismo I/O-bound de CPU-bound',
          },
          {
            id: 'sub-complexity-amortized',
            title: 'Estruturas de dados, complexidade temporal/espacial e custo assintótico em escala',
            artifact: 'Índices invertidos, heaps e hash tables',
          },
          {
            id: 'sub-profiling-tools',
            title: 'Profiling de CPU e memória na prática antes de otimizar qualquer linha',
            artifact: 'Prática: cProfile / py-spy / flamegraphs',
          },
        ],
      },
      {
        id: 'cp-distributed-data',
        code: '1.2',
        title: 'Sistemas distribuídos e engenharia de dados',
        theme: 'Dados & Distribuídos',
        level: 'base',
        masteryCriterion: 'Desenhar pipelines reproduzíveis, idempotentes e tolerantes a falha sem perder rastreabilidade de dados.',
        subcheckpoints: [
          {
            id: 'sub-consistency-partitions',
            title: 'Consistência eventual vs forte, particionamento, replicação e backpressure em filas',
            artifact: 'Base de ingestão e serving resilientes',
          },
          {
            id: 'sub-idempotent-pipelines',
            title: 'Pipelines de dados idempotentes, deduplicação exata/aproximada (MinHash) e linhagem',
            artifact: 'Qualidade de corpus define teto de modelo',
          },
          {
            id: 'sub-columnar-formats',
            title: 'Armazenamento colunar (Parquet/Arrow), particionamento e leitura em streaming',
            artifact: 'Processamento de datasets acima da RAM',
          },
          {
            id: 'sub-data-contracts',
            title: 'Versionamento de datasets, schemas estritos e auditoria de drift na entrada',
            artifact: 'Reprodutibilidade de experimentos',
          },
        ],
      },
      {
        id: 'cp-numerical-pytorch',
        code: '1.3',
        title: 'Python numérico, PyTorch e depuração de tensores',
        theme: 'Computação Numérica',
        level: 'base',
        masteryCriterion: 'Ler e escrever operações tensoriais vetorizadas, entender strides/broadcasting e achar bugs silenciosos de shape.',
        subcheckpoints: [
          {
            id: 'sub-numpy-broadcast',
            title: 'Broadcasting, strides, views vs cópias e operações vetorizadas em NumPy / PyTorch',
            artifact: 'Prática: eliminar loops Python em álgebra',
          },
          {
            id: 'sub-autograd-mechanics',
            title: 'Grafo dinâmico do autograd, detach, no_grad e acúmulo de gradientes',
            artifact: 'Entender vazamento de grafo e VRAM',
          },
          {
            id: 'sub-einsum-einops',
            title: 'Notação einsum e einops para tornar multiplicações de tensores explícitas',
            artifact: 'Zero ambiguidade em dimensões de batch/head',
          },
          {
            id: 'sub-nan-debugging',
            title: 'Diagnóstico de NaNs, overflow numérico (FP16/BF16), gradient norms e seeds reprodutíveis',
            artifact: 'Checklist de sanity check em treino',
          },
        ],
      },
    ],
  },
  {
    id: 'math-stats',
    code: 'A2',
    phase: 'inicio',
    title: 'Matemática, Probabilidade e Estatística',
    subtitle: 'Nivelamento quantitativo: geometria linear, otimização, teoria da informação e inferência causal.',
    icon: 'function',
    checkpoints: [
      {
        id: 'cp-linalg-calc',
        code: '2.1',
        title: 'Álgebra linear e cálculo matricial',
        theme: 'Álgebra & Cálculo',
        level: 'base',
        masteryCriterion: 'Explicar projeções ortogonais, SVD/low-rank e jacobianos sem depender de analogia vaga.',
        subcheckpoints: [
          {
            id: 'sub-vectors-projections',
            title: 'Espaços vetoriais, produto escalar, normas L1/L2, cosseno e projeções ortogonais',
            artifact: 'Geometria de embeddings e busca vetorial',
          },
          {
            id: 'sub-svd-eigen',
            title: 'Autovalores, autovetores, condicionamento de matrizes e decomposição SVD (low-rank)',
            artifact: 'Base matemática de PCA e LoRA',
          },
          {
            id: 'sub-matrix-calculus',
            title: 'Derivadas parciais, gradientes, jacobianos e regra da cadeia em matrizes',
            artifact: 'Derivar backprop de uma camada linear na mão',
          },
          {
            id: 'sub-high-dim-geometry',
            title: 'Fenômenos de alta dimensão: concentração de medida e ortogonalidade aleatória',
            artifact: 'Por que intuição 3D falha em 4096 dimensões',
          },
        ],
      },
      {
        id: 'cp-opt-infotheory',
        code: '2.2',
        title: 'Otimização e teoria da informação',
        theme: 'Otimização & Info',
        level: 'base',
        masteryCriterion: 'Conectar função de perda, entropia cruzada, divergência KL e comportamento de otimizadores.',
        subcheckpoints: [
          {
            id: 'sub-convexity-gd',
            title: 'Convexidade, mínimos locais vs pontos de sela, paisagem de perda e condicionamento',
            artifact: 'Por que learning rate alto diverge',
          },
          {
            id: 'sub-momentum-adamw',
            title: 'SGD com momentum, Adam, AdamW (weight decay desacoplado) e cosine warmup',
            artifact: 'Custo de estados do otimizador em memória',
          },
          {
            id: 'sub-entropy-kl-ce',
            title: 'Entropia de Shannon, cross-entropy, divergência KL e informação mútua',
            artifact: 'Ligação entre compressão e previsão de tokens',
          },
          {
            id: 'sub-perplexity',
            title: 'Log-probabilidades, perplexidade e por que ela não mede utilidade de tarefa isolada',
            artifact: 'Interpretação correta de curvas de perda',
          },
        ],
      },
      {
        id: 'cp-stats-causality',
        code: '2.3',
        title: 'Inferência estatística e pensamento causal',
        theme: 'Estatística Crítica',
        level: 'profundidade',
        masteryCriterion: 'Auditar qualquer estudo ou benchmark separando sinal estatístico real de ruído, viés e confusão causal.',
        subcheckpoints: [
          {
            id: 'sub-mle-map-bayes',
            title: 'Distribuições fundamentais, MLE, MAP e regularização como priori bayesiana',
            artifact: 'Incerteza além de estimativa pontual',
          },
          {
            id: 'sub-hypothesis-power',
            title: 'Testes de hipótese, bootstrap, intervalos de confiança, poder estatístico e p-hacking',
            artifact: 'Calcular tamanho de amostra para comparar modelos',
          },
          {
            id: 'sub-selection-regression',
            title: 'Viés de seleção, viés de sobrevivência, regressão à média e paradoxo de Simpson',
            artifact: 'Armadilhas em métricas agregadas de produto',
          },
          {
            id: 'sub-causal-dags',
            title: 'Causalidade vs correlação, confundidores, colisores e grafos causais (DAGs)',
            artifact: 'Referência: Causal Inference (Hernán / Pearl)',
          },
        ],
      },
    ],
  },
  {
    id: 'ml-classico',
    code: 'A3',
    phase: 'inicio',
    title: 'Aprendizado Clássico e Rigor Experimental',
    subtitle: 'Nivelamento em ML: saber resolver problemas simples sem matar formiga com Transformer nem vazar dados.',
    icon: 'chart-bar',
    checkpoints: [
      {
        id: 'cp-validation-leakage',
        code: '3.1',
        title: 'Generalização, splits e vazamento de dados',
        theme: 'Validação',
        level: 'base',
        masteryCriterion: 'Desenhar validação à prova de vazamento e definir o baseline mínimo antes de qualquer modelo complexo.',
        subcheckpoints: [
          {
            id: 'sub-bias-variance',
            title: 'Trade-off viés-variância, overfitting, underfitting e curvas de aprendizado',
            artifact: 'Diagnosticar se falta dado ou capacidade',
          },
          {
            id: 'sub-splits-temporal',
            title: 'K-fold, splits estratificados, por grupo e temporais (anti-vazamento futuro)',
            artifact: 'Nunca embaralhar séries temporais ou usuários',
          },
          {
            id: 'sub-target-leakage',
            title: 'Data leakage e target leakage em pré-processamento, normalização e features',
            artifact: 'Auditoria: fit apenas no treino',
          },
          {
            id: 'sub-simple-baselines',
            title: 'Regra do baseline simples (heurística, TF-IDF + linear) antes de deep learning',
            artifact: 'Provar que complexidade se paga em ganho real',
          },
        ],
      },
      {
        id: 'cp-tabular-classic',
        code: '3.2',
        title: 'Modelos clássicos e dados tabulares',
        theme: 'ML Clássico',
        level: 'base',
        masteryCriterion: 'Escolher e ajustar modelos clássicos que ainda vencem redes profundas em dados estruturados e baixo volume.',
        subcheckpoints: [
          {
            id: 'sub-linear-logistic',
            title: 'Regressão linear, logística, Ridge/Lasso e interpretação de coeficientes',
            artifact: 'Base rápida para classificação e risco',
          },
          {
            id: 'sub-trees-gbdt',
            title: 'Árvores de decisão, Random Forest e Gradient Boosting (XGBoost / LightGBM / CatBoost)',
            artifact: 'Por que GBDTs dominam dados tabulares',
          },
          {
            id: 'sub-clustering-dimred',
            title: 'Clusterização (k-means, HDBSCAN) e redução de dimensionalidade (PCA, UMAP)',
            artifact: 'Entender onde UMAP distorce distâncias globais',
          },
          {
            id: 'sub-text-sparse',
            title: 'Representações esparsas de texto (TF-IDF, BM25) como baseline e componente híbrido',
            artifact: 'Indispensável em recuperação léxica',
          },
        ],
      },
      {
        id: 'cp-calibration-decisions',
        code: '3.3',
        title: 'Calibração, métricas e decisão sob custo',
        theme: 'Decisão & Métricas',
        level: 'profundidade',
        masteryCriterion: 'Traduzir saídas probabilísticas em decisões ótimas usando limiares e matriz de custo real.',
        subcheckpoints: [
          {
            id: 'sub-roc-pr-imbalance',
            title: 'Precision, Recall, F1, ROC-AUC vs PR-AUC em classes fortemente desbalanceadas',
            artifact: 'Por que acurácia engana em fraude ou erro raro',
          },
          {
            id: 'sub-prob-calibration',
            title: 'Calibração de probabilidades: curvas de confiabilidade, Platt e temperature scaling',
            artifact: 'Brier score e Expected Calibration Error',
          },
          {
            id: 'sub-cost-thresholds',
            title: 'Escolha de threshold por custo assimétrico de falso positivo vs falso negativo',
            artifact: 'Alinhar métrica técnica com impacto financeiro',
          },
          {
            id: 'sub-drift-monitoring',
            title: 'Covariate shift, concept drift e degradação silenciosa após deploy',
            artifact: 'Monitoramento contínuo de distribuições',
          },
        ],
      },
    ],
  },
  {
    id: 'deep-learning',
    code: 'A4',
    phase: 'meio',
    title: 'Deep Learning e Arquiteturas Modernas',
    subtitle: 'Núcleo neural: construir do zero, entender estabilidade de treino e dominar cada bloco do Transformer.',
    icon: 'cpu',
    checkpoints: [
      {
        id: 'cp-dl-foundations',
        code: '4.1',
        title: 'Redes neurais do zero e dinâmica de treino',
        theme: 'Deep Learning',
        level: 'base',
        masteryCriterion: 'Implementar treino completo em PyTorch sem framework de alto nível e estabilizar gradientes.',
        subcheckpoints: [
          {
            id: 'sub-mlp-activations',
            title: 'MLPs, funções de ativação (ReLU, GELU, SiLU) e teorema vs prática de expressividade',
            artifact: 'Prática: micrograd e MLP em PyTorch puro',
          },
          {
            id: 'sub-init-norm',
            title: 'Inicialização (Xavier/He), vanishing/exploding gradients e BatchNorm vs LayerNorm vs RMSNorm',
            artifact: 'Pre-norm vs Post-norm em profundidade',
          },
          {
            id: 'sub-residuals-cnn',
            title: 'Conexões residuais (ResNet), convoluções e vieses indutivos espaciais',
            artifact: 'Por que residuais destravam redes profundas',
          },
          {
            id: 'sub-mixed-precision',
            title: 'Mixed precision (BF16/FP16), loss scaling, gradient clipping e checkpointing de ativação',
            artifact: 'Trocar compute por memória quando falta VRAM',
          },
        ],
      },
      {
        id: 'cp-transformer-anatomy',
        code: '4.2',
        title: 'Anatomia completa do Transformer',
        theme: 'Transformers',
        level: 'profundidade',
        masteryCriterion: 'Desenhar dimensões exatas de todos os tensores da tokenização até a amostragem de logits.',
        noteUrl: '/notas/mecanica-minima-de-llms/',
        subcheckpoints: [
          {
            id: 'sub-bpe-tokenization',
            title: 'Tokenização (BPE, Unigram) e efeitos em código, aritmética e línguas não-inglesas',
            artifact: 'Prática: implementar tokenizer BPE mínimo',
          },
          {
            id: 'sub-qkv-causal',
            title: 'Self-Attention (Q, K, V), fator 1/sqrt(d), Multi-Head e máscara causal triangular',
            artifact: 'Paper: Attention Is All You Need',
          },
          {
            id: 'sub-rope-swiglu',
            title: 'RoPE (Rotary Position Embeddings), extensões YaRN/NTK e blocos FFN com SwiGLU',
            artifact: 'Prática: construir GPT mínimo do zero',
          },
          {
            id: 'sub-sampling-decoding',
            title: 'Estratégias de decoding: greedy, beam search, temperature, top-k, top-p e min-p',
            artifact: 'Como distribuição vira texto coerente ou repetitivo',
          },
        ],
      },
      {
        id: 'cp-beyond-dense',
        code: '4.3',
        title: 'Além do Transformer denso e contexto longo',
        theme: 'Arquiteturas Avançadas',
        level: 'profundidade',
        masteryCriterion: 'Avaliar trade-offs de MoE, atenção eficiente e modelos de espaço de estados sem repetir marketing.',
        subcheckpoints: [
          {
            id: 'sub-moe-routing',
            title: 'Mixture of Experts (MoE): top-k gating, auxiliary loss, parâmetros ativos vs totais',
            artifact: 'Por que MoE acelera treino mas pesa na VRAM',
          },
          {
            id: 'sub-gqa-flash',
            title: 'MQA, GQA, Multi-head Latent Attention (MLA) e FlashAttention (tiling em SRAM)',
            artifact: 'Redução de I/O de memória HBM',
          },
          {
            id: 'sub-ssm-hybrid',
            title: 'State Space Models (Mamba), atenção linear e arquiteturas híbridas Transformer + SSM',
            artifact: 'Complexidade linear vs recall exato em contexto',
          },
          {
            id: 'sub-lost-middle',
            title: 'Degradação em contexto longo (lost in the middle) e needle-in-a-haystack vs raciocínio real',
            artifact: 'Janela anunciada vs janela efetiva',
          },
        ],
      },
    ],
  },
  {
    id: 'treino-alinhamento',
    code: 'A5',
    phase: 'meio',
    title: 'Treinamento em Escala, Pós-treino e Alinhamento',
    subtitle: 'Como pesos brutos viram assistentes úteis e modelos capazes de verificar e corrigir passos.',
    icon: 'sliders-horizontal',
    checkpoints: [
      {
        id: 'cp-scaling-pretrain',
        code: '5.1',
        title: 'Scaling laws e pré-treino distribuído',
        theme: 'Pré-treino',
        level: 'profundidade',
        masteryCriterion: 'Estimar orçamento de FLOPs, tokens e estratégia de paralelismo para qualquer porte de modelo.',
        subcheckpoints: [
          {
            id: 'sub-chinchilla-overtrain',
            title: 'Kaplan vs Chinchilla e modelos "overtrained" (Llama) otimizados para custo de inferência',
            artifact: 'Paper: Chinchilla (Hoffmann et al.)',
          },
          {
            id: 'sub-corpus-curation',
            title: 'Curadoria de corpus: filtragem de qualidade, deduplicação global e mix de domínios',
            artifact: 'Por que dados melhores vencem mais passos',
          },
          {
            id: 'sub-parallelism-3d',
            title: 'Paralelismo 3D (Data, Tensor, Pipeline), Context Parallelism e ZeRO / FSDP',
            artifact: 'Onde a comunicação NCCL vira gargalo',
          },
          {
            id: 'sub-midtraining',
            title: 'Mid-training e annealing: extensão de contexto e injeção de código/matemática no final',
            artifact: 'Prática moderna de laboratórios abertos',
          },
        ],
      },
      {
        id: 'cp-sft-peft',
        code: '5.2',
        title: 'Pós-treino supervisionado e ajuste fino eficiente',
        theme: 'Fine-Tuning',
        level: 'profundidade',
        masteryCriterion: 'Decidir quando fine-tuning resolve de verdade, montar dataset limpo e evitar catastrophic forgetting.',
        subcheckpoints: [
          {
            id: 'sub-sft-quality',
            title: 'SFT: diversidade vs volume de exemplos e formatação de chat templates sem vazamento',
            artifact: 'Paper: LIMA e curadoria de instruções',
          },
          {
            id: 'sub-lora-qlora',
            title: 'PEFT: LoRA (rank, alpha, módulos alvo), QLoRA (NF4) e merge de adaptadores',
            artifact: 'Paper: LoRA (Hu et al.)',
          },
          {
            id: 'sub-forgetting-distill',
            title: 'Catastrophic forgetting, mistura de dados replay e destilação de conhecimento',
            artifact: 'Transferir capacidade de modelo maior para menor',
          },
          {
            id: 'sub-synthetic-data',
            title: 'Geração de dados sintéticos com filtragem por execução/verificador (rejection sampling)',
            artifact: 'Evitar colapso de modelo em dados reciclados',
          },
        ],
      },
      {
        id: 'cp-rl-reasoning',
        code: '5.3',
        title: 'Alinhamento por preferências e RL de raciocínio',
        theme: 'RL & Raciocínio',
        level: 'maestria',
        masteryCriterion: 'Explicar a diferença mecânica entre RLHF, DPO e RL com verificadores e o custo de test-time compute.',
        subcheckpoints: [
          {
            id: 'sub-rlhf-ppo',
            title: 'RLHF clássico: modelo de recompensa, PPO, penalidade KL e reward hacking',
            artifact: 'Paper: InstructGPT',
          },
          {
            id: 'sub-dpo-variants',
            title: 'Otimização direta de preferências (DPO, SimPO) e limites sem recompensa explícita',
            artifact: 'Paper: DPO (Rafailov et al.)',
          },
          {
            id: 'sub-rlvr-grpo',
            title: 'RL com recompensas verificáveis (RLVR / GRPO) em código, matemática e busca formal',
            artifact: 'Paper: DeepSeek-R1',
          },
          {
            id: 'sub-test-time-compute',
            title: 'Test-time compute: cadeias longas, verificadores de processo (PRM) e custo vs acurácia',
            artifact: 'Escala na inferência vs escala no treino',
          },
        ],
      },
    ],
  },
  {
    id: 'sistemas-infra',
    code: 'A6',
    phase: 'meio',
    title: 'Inferência, Hardware e Sistemas de Produção',
    subtitle: 'Engenharia pesada: colocar modelos em produção com latência previsível, custo controlado e alta confiabilidade.',
    icon: 'stack',
    checkpoints: [
      {
        id: 'cp-gpu-inference',
        code: '6.1',
        title: 'Física de GPU e engines de inferência',
        theme: 'Hardware & Serving',
        level: 'profundidade',
        masteryCriterion: 'Dimensionar GPUs, explicar roofline model e configurar serving de alto throughput sem desperdício de VRAM.',
        noteUrl: '/notas/mecanica-minima-de-llms/',
        subcheckpoints: [
          {
            id: 'sub-roofline-prefill-decode',
            title: 'Modelo roofline em GPU: prefill (compute-bound) vs decode (memory-bandwidth-bound)',
            artifact: 'Calcular limite teórico de tokens/s',
          },
          {
            id: 'sub-kv-paged-vllm',
            title: 'KV Cache, PagedAttention, continuous batching e chunked prefill',
            artifact: 'Arquitetura interna do vLLM / SGLang',
          },
          {
            id: 'sub-quantization-prod',
            title: 'Quantização em produção (FP8, INT8, AWQ, GPTQ, GGUF) e auditoria de degradação',
            artifact: 'Memória = pesos + KV cache + ativações',
          },
          {
            id: 'sub-speculative-disagg',
            title: 'Speculative decoding, prefix caching e separação prefill/decode em clusters',
            artifact: 'Acelerar geração sem alterar distribuição',
          },
        ],
      },
      {
        id: 'cp-rag-context-arch',
        code: '6.2',
        title: 'Recuperação de informação e arquitetura de contexto',
        theme: 'RAG & Busca',
        level: 'base',
        masteryCriterion: 'Construir sistemas de recuperação auditáveis onde falha de busca não é confundida com falha do modelo.',
        subcheckpoints: [
          {
            id: 'sub-hybrid-rrf',
            title: 'Busca léxica (BM25) + embeddings densos (HNSW) combinados com RRF',
            artifact: 'Por que busca puramente vetorial erra códigos e nomes',
          },
          {
            id: 'sub-chunking-reranking',
            title: 'Chunking semântico/estrutural, metadados, contextual retrieval e cross-encoder reranking',
            artifact: 'Medir recall@k e MRR antes de gerar resposta',
          },
          {
            id: 'sub-prompt-rag-ft-matrix',
            title: 'Decisão arquitetural: Prompt vs RAG vs Fine-Tuning vs Contexto Longo',
            artifact: 'Critério por frescor de dado, formato e latência',
          },
          {
            id: 'sub-grounding-citations',
            title: 'Grounding verificável, citação fiel de trechos e tratamento explícito de ausência de resposta',
            artifact: 'Evitar resposta inventada fora do contexto',
          },
        ],
      },
      {
        id: 'cp-agents-llmops',
        code: '6.3',
        title: 'Sistemas agênticos, LLMOps e economia real',
        theme: 'Agentes & LLMOps',
        level: 'profundidade',
        masteryCriterion: 'Projetar fluxos confiáveis com contratos tipados, controle de erro composto e custo unitário medido.',
        subcheckpoints: [
          {
            id: 'sub-structured-tools',
            title: 'Tool calling, structured outputs com gramáticas/JSON Schema e execução idempotente',
            artifact: 'Eliminar parsing frágil na borda do modelo',
          },
          {
            id: 'sub-compound-reliability',
            title: 'Erro composto p^n em fluxos multi-etapa e verificação determinística entre passos',
            artifact: 'Workflows previsíveis vs agentes abertos',
          },
          {
            id: 'sub-ttft-tpot-routing',
            title: 'SLOs de latência (TTFT, TPOT, ITL), prompt caching, model routing e fallbacks',
            artifact: 'Reduzir conta de API sem sacrificar acerto',
          },
          {
            id: 'sub-tracing-replay-ops',
            title: 'Tracing ponta a ponta, replay de execuções falhas e versionamento de prompts/modelos',
            artifact: 'Operação segura com regressão controlada',
          },
        ],
      },
    ],
  },
  {
    id: 'multimodal',
    code: 'A7',
    phase: 'meio',
    title: 'Multimodalidade e Modelos Generativos',
    subtitle: 'Além do texto: visão computacional moderna, difusão, flow matching e modelos de áudio em tempo real.',
    icon: 'aperture',
    checkpoints: [
      {
        id: 'cp-vision-vlm',
        code: '7.1',
        title: 'Visão computacional moderna e VLMs',
        theme: 'Visão & VLMs',
        level: 'profundidade',
        masteryCriterion: 'Explicar como imagens viram tokens, como alinhamento contrastivo funciona e onde VLMs alucinam em OCR.',
        subcheckpoints: [
          {
            id: 'sub-vit-patches',
            title: 'Vision Transformers (ViT): patches, embeddings visuais e resolução dinâmica',
            artifact: 'Paper: An Image is Worth 16x16 Words',
          },
          {
            id: 'sub-clip-contrastive',
            title: 'Aprendizado contrastivo multimodal (CLIP / SigLIP) e espaço compartilhado texto-imagem',
            artifact: 'Busca multimodal e classificação zero-shot',
          },
          {
            id: 'sub-vlm-projectors',
            title: 'Arquitetura de VLMs (encoders visuais, projetores, tokens de imagem e fusão tardia/precoce)',
            artifact: 'Trade-off de tokens visuais no KV cache',
          },
          {
            id: 'sub-doc-ocr-vs-vlm',
            title: 'Parsing de documentos complexos: OCR especializado vs VLM fim-a-fim',
            artifact: 'Tabelas, layout e fidelidade numérica',
          },
        ],
      },
      {
        id: 'cp-diffusion-flow',
        code: '7.2',
        title: 'Modelos generativos contínuos: Difusão e Flow Matching',
        theme: 'Difusão & Flow',
        level: 'profundidade',
        masteryCriterion: 'Explicar remoção iterativa de ruído no espaço latente, condicionamento e trade-off de passos de amostragem.',
        subcheckpoints: [
          {
            id: 'sub-vae-latents',
            title: 'Autoencoders variacionais (VAE) e compressão para espaço latente perceptivo',
            artifact: 'Por que gerar em latente escala melhor que pixel',
          },
          {
            id: 'sub-ddpm-flow',
            title: 'DDPM, modelos baseados em score e Flow Matching / Rectified Flow',
            artifact: 'Trajetórias mais retas e menos passos',
          },
          {
            id: 'sub-dit-cfg',
            title: 'Diffusion Transformers (DiT), atenção cruzada com texto e Classifier-Free Guidance (CFG)',
            artifact: 'Equilíbrio entre aderência ao prompt e diversidade',
          },
          {
            id: 'sub-video-consistency',
            title: 'Geração de vídeo e consistência temporal, física aparente e custo computacional',
            artifact: 'Por que vídeo multiplica pressão de memória',
          },
        ],
      },
      {
        id: 'cp-audio-speech',
        code: '7.3',
        title: 'Áudio, fala e baixa latência em tempo real',
        theme: 'Áudio & Voz',
        level: 'profundidade',
        masteryCriterion: 'Desenhar pipelines de voz com baixa latência entendendo codecs neurais, ASR e modelos nativos.',
        subcheckpoints: [
          {
            id: 'sub-audio-representations',
            title: 'Espectrogramas Mel, codecs neurais de áudio (EnCodec / RVQ) e tokens acústicos',
            artifact: 'Como som contínuo vira sequência discreta',
          },
          {
            id: 'sub-asr-whisper',
            title: 'Reconhecimento de fala (ASR / Whisper): alucinação em silêncio, VAD e diarização',
            artifact: 'Cuidados práticos em transcrição ruidosa',
          },
          {
            id: 'sub-tts-realtime',
            title: 'Síntese de fala (TTS), streaming por chunks e latência percebida em conversa',
            artifact: 'Turn-taking, barge-in e pipeline cascata vs nativo',
          },
        ],
      },
    ],
  },
  {
    id: 'pesquisa-evals',
    code: 'A8',
    phase: 'fim',
    title: 'Ciência Aplicada, Evals e Reprodução',
    subtitle: 'Rigor de pesquisa: desmontar papers, medir qualidade sem autoengano e reproduzir resultados com ablações.',
    icon: 'flask',
    checkpoints: [
      {
        id: 'cp-paper-dissection',
        code: '8.1',
        title: 'Leitura cirúrgica de papers e domínio dos clássicos',
        theme: 'Papers',
        level: 'profundidade',
        masteryCriterion: 'Separar ganho genuíno de truque de avaliação em 15 minutos e dominar os papers que moldaram a área.',
        noteUrl: '/notas/como-ler-um-paper-em-15-minutos/',
        subcheckpoints: [
          {
            id: 'sub-four-pass-method',
            title: 'Ordem fixa: Abstract -> Limitations -> Baselines/Ablations -> Setup de avaliação',
            artifact: 'Não ler introdução como prova de resultado',
          },
          {
            id: 'sub-classics-canon',
            title: 'Cânone essencial: Attention, Chinchilla, LoRA, RAG (Lewis), ReAct, DPO e DeepSeek-R1',
            artifact: 'Fichamento próprio com premissas e limites',
          },
          {
            id: 'sub-contamination-hacking',
            title: 'Detectar data contamination, baselines subajustados e ganho só por compute extra',
            artifact: 'Checklist de revisão crítica antes de citar',
          },
          {
            id: 'sub-arxiv-triage',
            title: 'Triagem semanal de arXiv (cs.CL, cs.LG, cs.CV) ignorando hype de redes sociais',
            artifact: 'Manter radar limpo com esforço sustentável',
          },
        ],
      },
      {
        id: 'cp-evals-rigor',
        code: '8.2',
        title: 'Evals rigorosos e análise sistemática de falhas',
        theme: 'Evals',
        level: 'profundidade',
        masteryCriterion: 'Construir sistemas de avaliação próprios alinhados com humanos e integrados em CI sem viés oculto.',
        subcheckpoints: [
          {
            id: 'sub-error-taxonomy',
            title: 'Análise manual de falhas (open coding e axial coding) antes de escrever métricas',
            artifact: 'Descobrir o que realmente quebra em produção',
          },
          {
            id: 'sub-judge-biases',
            title: 'Avaliadores determinísticos vs LLM-as-a-judge (viés de tamanho, posição e família)',
            artifact: 'Calibrar juiz contra amostra humana rotulada',
          },
          {
            id: 'sub-passk-variance',
            title: 'Pass@1 vs Pass@k, variância estocástica entre execuções e intervalos de confiança',
            artifact: 'Evitar comemorar ruído como melhoria',
          },
          {
            id: 'sub-ci-evals',
            title: 'Datasets adversariais de regressão, separação dev/holdout e gate em CI',
            artifact: 'Nenhuma mudança de prompt/modelo vai no escuro',
          },
        ],
      },
      {
        id: 'cp-repro-ablation',
        code: '8.3',
        title: 'Reprodução de papers e experimentação controlada',
        theme: 'Experimentação',
        level: 'maestria',
        masteryCriterion: 'Reproduzir uma ideia publicada em escala menor, rodar ablações e provar impacto com experimento real.',
        subcheckpoints: [
          {
            id: 'sub-repro-mini',
            title: 'Reproduzir um paper recente em escala reduzida e documentar o que não funcionou igual',
            artifact: 'Prática: código + relatório de ablações',
          },
          {
            id: 'sub-ablation-discipline',
            title: 'Desenhar estudos de ablação isolando uma variável por vez (sem confundir efeitos)',
            artifact: 'Provar qual componente traz o ganho',
          },
          {
            id: 'sub-online-ab',
            title: 'Experimentos A/B online com usuários reais conectando métrica offline a resultado',
            artifact: 'Quando eval offline não prevê valor real',
          },
        ],
      },
    ],
  },
  {
    id: 'seguranca-fronteira',
    code: 'A9',
    phase: 'fim',
    title: 'Segurança, Fronteira e Autoridade Técnica',
    subtitle: 'O nível que fecha o círculo: vulnerabilidades reais, interpretabilidade, economia física e debate irrefutável.',
    icon: 'shield-check',
    checkpoints: [
      {
        id: 'cp-security-adversarial',
        code: '9.1',
        title: 'Segurança aplicada e Adversarial ML',
        theme: 'Segurança',
        level: 'profundidade',
        masteryCriterion: 'Modelar ameaças em sistemas com LLMs e conter exfiltração, injection e abuso sem confiar em filtro mágico.',
        subcheckpoints: [
          {
            id: 'sub-indirect-injection',
            title: 'Prompt injection direto e indireto (em páginas, e-mails, RAG e saídas de ferramentas)',
            artifact: 'Dados não confiáveis nunca viram instrução segura',
          },
          {
            id: 'sub-tool-exfiltration',
            title: 'Exfiltração via tool calling, confused deputy e isolamento de privilégios',
            artifact: 'Aprovação humana e menor privilégio em ações críticas',
          },
          {
            id: 'sub-adversarial-redteam',
            title: 'Jailbreaks, exemplos adversariais, extração de dados/pesos e red teaming sistemático',
            artifact: 'Por que guardrails por prompt são defesa rasa',
          },
          {
            id: 'sub-privacy-governance',
            title: 'Privacidade, PII, memorização em treino e auditoria de conformidade técnica',
            artifact: 'Desacoplar dados sensíveis de pesos compartilhados',
          },
        ],
      },
      {
        id: 'cp-interp-economics',
        code: '9.2',
        title: 'Interpretabilidade, limites estruturais e economia',
        theme: 'Fronteira & Macro',
        level: 'maestria',
        masteryCriterion: 'Discutir limites cognitivos, dados da Epoch AI e gargalos físicos sem cair em utopia nem ceticismo preguiçoso.',
        noteUrl: '/notas/fontes-sem-ruido/',
        subcheckpoints: [
          {
            id: 'sub-mech-interp-sae',
            title: 'Interpretabilidade mecanística: probing, superposição, Sparse Autoencoders (SAEs) e circuitos',
            artifact: 'Literatura: Transformer Circuits',
          },
          {
            id: 'sub-ood-hallucination',
            title: 'Alucinação estrutural, calibração epistêmica e generalização OOD vs memorização',
            artifact: 'Por que escala sozinha não zera erro factual',
          },
          {
            id: 'sub-compute-energy-data',
            title: 'Séries da Epoch AI: crescimento de compute, energia de datacenters, HBM e teto de dados',
            artifact: 'Sustentar prognósticos com números reais',
          },
          {
            id: 'sub-commoditization-moats',
            title: 'Comoditização de pesos base vs captura de valor em evals, dados e fluxo proprietário',
            artifact: 'Estratégia técnica orientada a evidência',
          },
        ],
      },
      {
        id: 'cp-authority-debate',
        code: '9.3',
        title: 'Síntese pública, contra-exemplos e debate irrefutável',
        theme: 'Autoridade',
        level: 'maestria',
        masteryCriterion: 'Produzir material próprio verificável e sustentar qualquer discussão técnica com dados, código e calma.',
        subcheckpoints: [
          {
            id: 'sub-public-critiques',
            title: 'Publicar desmontes técnicos de papers, palestras ou arquiteturas com fontes primárias',
            artifact: 'Registro contínuo e aberto no studylog',
          },
          {
            id: 'sub-counterexample-suite',
            title: 'Manter suíte pessoal de contra-exemplos adversariais para testar modelos novos na prática',
            artifact: 'Evidência própria acima de marketing de lançamento',
          },
          {
            id: 'sub-architecture-defense',
            title: 'Conduzir revisões de arquitetura declarando premissas, custos, modos de falha e critério de refutação',
            artifact: 'Postura científica em qualquer mesa técnica',
          },
        ],
      },
    ],
  },
];
