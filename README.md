# KB Forge — Treino Dinâmico 

Gerador dinâmico de treinos em português (pt-BR) que combina **kettlebell de 14kg**, **halteres de 2×5kg** e **yoga/mobilidade no tapete** em sequências não-lineares, reveladas um exercício por vez durante a execução.

É um [PWA](https://developer.mozilla.org/pt-BR/docs/Web/Progressive_web_apps) (*Progressive Web App*) 100% offline: sem backend, sem contas, sem dependências e sem etapa de build — basta um servidor de arquivos estáticos ou hospedar a pasta em qualquer serviço de *hosting* estático.

---

## Funcionalidades

- **Geração automática e não-linear** — sorteio ponderado que alterna força e mobilidade, evita repetir os mesmos exercícios recentes e nunca mostra a lista completa antes (nem durante) o treino.
- **Dois modos de execução**
  - **Explícito** — você escolhe a duração: 5, 10, 15 ou 20 minutos, com barra de progresso visível.
  - **Surpresa 🎲** — a duração é sorteada (5–20 min) e fica oculta; os exercícios são revelados um por vez, sem indicador de progresso.
- **Quatro ênfases de mix**
  - *Equilibrado* — KB + halteres + yoga/mobilidade
  - *Foco Kettlebell 14kg + Yoga/Mobilidade*
  - *Fluxo Metabólico & Core*
  - *Mais Yoga, Mobilidade & Controle*
- **Execução guiada exercício a exercício** — card com nome, prescrição (repetições ou segundos), dica de execução (*cue*), pausa sugerida e botão **Concluir Exercício** (você controla o próprio ritmo, sem contagem regressiva obrigatória entre exercícios).
- **Timer embutido no card** para exercícios medidos por tempo, com iniciar/pausar, retomar, zerar e repetir.
- **Animações SVG próprias** — cada exercício tem uma ilustração animada de 2 quadros (0,5 s por quadro), desenhada à mão em SVG dentro do próprio código.
- **Pontuação de dificuldade ao vivo e no resumo** — de 15 a 100 pts, com faixas *Regenerativo 🌿*, *Moderado*, *Desafiador ⚡* e *Intenso 🔥*.
- **Som e vibração** gerados pela Web Audio API e pela Vibration API, com botão de liga/desliga persistente (🔔/🔕). Nada de arquivos de áudio.
- **Treinos salvos** — ao final de uma sessão, você pode dar um nome e salvar aquela sequência para repetir depois (também revelada um exercício por vez).
- **Histórico de sessões** — data, modo, duração real, quantidade de exercícios e pontuação de cada treino concluído.
- **Estatísticas dos últimos 7 dias** — no topo do Histórico: número de treinos, minutos treinados, total de exercícios e pontuação média, comparativo com os 7 dias anteriores, gráfico de minutos por dia da semana e sequência de dias seguidos treinando.
- **Apagar treinos executados** — no Histórico, caixas de seleção em cada treino, botão *Selecionar todos* e *Apagar (n)* com confirmação para remover vários registros de uma vez (a seleção não é persistida).
- **Backup em JSON** — exporte treinos salvos + histórico para um arquivo `kb-forge-backup-AAAA-MM-DD.json` e importe de volta (a importação ignora registros com ID já existente, sem duplicar).
- **Instalável e offline** — `manifest.json` + *service worker* com cache *cache-first* de todos os arquivos do app.

## Equipamentos necessários

Os exercícios foram calibrados para este conjunto específico:

| Equipamento | Uso |
|---|---|
| Kettlebell 14 kg | 9 exercícios de força (swing, goblet squat, clean & press, remada, stiff/RDL, halo, marcha suitcase, figure 8, turkish get-up parcial) |
| Halteres 2×5 kg | 8 exercícios (thruster, prancha com remada, afundo reverso, floor press, elevação lateral, isometria em agachamento, RDL + remada, prancha lateral) |
| Tapete de yoga | 10 exercícios de yoga, mobilidade e core (cachorro olhando para baixo, cobra, pombo, gato-vaca, guerreiro II, criança lateral, 90/90, bird-dog etc.) |

## Como executar

Não há build, pacotes para instalar nem variáveis de ambiente. São só arquivos estáticos na raiz do repositório.

### Servidor local (recomendado)

O *service worker* e a instalação como PWA só funcionam em `http://localhost` ou HTTPS — abrir o `index.html` direto pelo `file://` até roda, mas sem service worker/offline. Por isso, sirva a pasta:

```bash
# qualquer um destes, dentro da pasta do projeto:
python3 -m http.server 8000
# ou
npx serve .
```

Depois acesse `http://localhost:8000` no navegador.

### Hospedagem

Publique a pasta em qualquer host estático (GitHub Pages, Netlify, Vercel, Cloudflare Pages etc.) servindo a raiz do repositório. Nenhuma configuração de build é necessária — o comando de build é vazio e a saída é a própria pasta.

### Instalar como app (PWA)

Com o app servido em HTTPS (ou localhost), abra-o no Chrome/Edge/Samsung Internet/Android ou Safari/iOS e use a opção **Instalar app / Adicionar à tela inicial** do navegador. Depois de instalado, o treino funciona totalmente offline.

## Como usar

1. **Treinar (aba ⚡)** — escolha o modo (*Explícito* ou *Surpresa 🎲*), a duração (5–20 min) no modo explícito e a ênfase do mix. Toque em **Iniciar Treino Agora**.
2. **Durante o treino** — apenas o exercício atual é visível, com ilustração animada, prescrição e dica. Conclua as repetições ou use o timer do card nos exercícios por tempo e toque em **✓ Concluir Exercício**. A lista lateral mostra somente os já concluídos. Use **Encerrar** para finalizar antes (registra o que já foi feito) ou cancelar.
3. **Resumo** — duração real, número de exercícios, pontuação com detalhamento do mix/densidade e a sequência executada. Opcionalmente, nomeie e salve o treino.
4. **Salvos (aba 🔖)** — execute novamente um treino salvo (um exercício por vez) ou exclua-o.
5. **Histórico (aba 📊)** — veja as estatísticas dos últimos 7 dias (treinos, minutos, exercícios, pontuação média, comparativo com os 7 dias anteriores, minutos por dia e sequência de dias), as sessões registradas e use **Exportar JSON** / **Importar JSON** para backup. Para apagar treinos executados, marque as caixas de seleção nos cards (ou use **Selecionar todos**) e toque em **Apagar (n)** — a exclusão pede confirmação e não pode ser desfeita.

> Com um treino em andamento, a navegação inferior fica bloqueada até você concluir ou encerrar a sessão.

## Estrutura do projeto

```
kb-forge/
├── index.html      # Estrutura da página: as 5 telas (gerar, treino ativo, resumo, salvos, histórico)
├── app.js          # Lógica do app: estado, geração do treino, timers, pontuação, persistência, backup
├── exercises.js    # Banco de exercícios e animações SVG (27 exercícios × 2 quadros)
├── styles.css      # Estilos: tema escuro mobile-first (máx. 540px), cards, navegação inferior, badges
├── sw.js           # Service worker: cache offline (cache-first, versão kb-forge-v4)
├── manifest.json   # Manifesto do PWA (nome, tema #0f172a, ícone, modo standalone)
└── icon.svg        # Ícone do app (kettlebell com "14")
```

| Arquivo | Papel |
|---|---|
| `index.html` | Marcações das telas, formulário de geração, card do exercício, lista de concluídos, resumo, listas de salvos/histórico e navegação inferior. Carrega apenas `exercises.js` e `app.js`, nessa ordem. |
| `app.js` | IIFE em JavaScript puro com o estado global, o algoritmo de geração ponderada, o cálculo de dificuldade, os timers (relógio da sessão, timer do card e animação), som/vibração, navegação entre telas e leitura/escrita no `localStorage`. |
| `exercises.js` | `SVG_ANIMATIONS` (27 animações de 2 quadros) e `EXERCISE_POOL` (27 exercícios: 9 KB, 8 halteres, 10 yoga/mobilidade/core), cada um com repetições/durações sorteáveis, tempo estimado, pausa, intensidade (1–4) e dica de execução. |
| `styles.css` | Variáveis CSS do tema escuro (`--bg: #0b1120`, laranja `#f97316`), layout mobile-first com largura máxima de 540px pensado para usar durante o treino, um exercício por tela. |
| `sw.js` | Pré-cacheia HTML, CSS, JS, manifesto e ícone na instalação e responde *cache-first* nas requisições GET, com fallback para `index.html` quando a rede falha. |

## Como o treino é gerado

- **Sorteio ponderado não-linear** (`pickWeightedExercise` em `app.js`): cada exercício parte de um peso base, ajustado pela ênfase escolhida (ex.: *kb-heavy* reforça kettlebell; *mobility-plus* reforça yoga/mobilidade; *flow* reforça exercícios por tempo, swing e thruster) e por um bônus quando a categoria muda em relação ao exercício anterior — incentivando alternância força ↔ mobilidade. Os 2 exercícios mais recentes ficam temporariamente fora do sorteio.
- **Prescrição sorteada por exercício**: repetições são sorteadas de `repsOptions` (respeitando *cada lado* quando `perSide`) e durações de `durationOptions`. O plano é montado até atingir ~92% da duração-alvo (máx. 24 exercícios).
- **Pontuação de dificuldade** (`calculateDifficultyScore`): soma a intensidade de cada exercício com multiplicador por categoria (KB ×1,35; halteres ×1,15; yoga/mobilidade ×0,85) e pelo fator de volume, somada a bônus de densidade (exercícios/min) e de duração. Resultado limitado entre 15 e 100 pts. Faixas: `< 40` Regenerativo 🌿 · `40–59` Moderado · `60–79` Desafiador ⚡ · `≥ 80` Intenso 🔥.

## Persistência e privacidade

Tudo fica somente no navegador, no `localStorage` da origem onde o app está hospedado — nenhum dado sai do dispositivo:

| Chave | Conteúdo |
|---|---|
| `kbforge_saved_workouts_v1` | Treinos salvos pelo usuário |
| `kbforge_history_v1` | Histórico de sessões concluídas |
| `kbforge_settings_v1` | Preferência de som/vibração |

Limpar os dados do navegador apaga salvos e histórico; use o backup JSON se quiser migrar de aparelho/navegador.

## Tecnologias

- HTML5 semântico, CSS puro (custom properties, grid/flex) e JavaScript puro (*vanilla*, sem framework, sem bundler, sem dependências)
- SVG inline para as animações dos exercícios e o ícone
- PWA: `manifest.json` + *service worker* com Cache Storage
- `localStorage` para persistência; Web Audio API para os sons e Vibration API para a vibração
- Layout responsivo mobile-first, tema escuro, otimizado para celular durante o treino

## Personalização e manutenção

- **Adicionar um exercício**: crie a animação de 2 quadros em `SVG_ANIMATIONS` em `exercises.js` e cadastre o item em `EXERCISE_POOL` com `id`, `name`, `category` (`kb` | `db` | `mob`), `categoryLabel`, `type` (`reps` com `repsOptions` ou `time` com `durationOptions`), `estSeconds`, `restSec`, `difficulty` (1–4), `frames` e `cue`. Opcionalmente, `perSide: true` para prescrições "cada lado".
- **Atualizar arquivos cacheados**: ao alterar HTML/CSS/JS, incremente a versão em `CACHE_NAME` no `sw.js` (ex.: `kb-forge-v4`) para o *service worker* substituir o cache antigo nos aparelhos instalados.
- **Cores/tema**: variáveis no `:root` de `styles.css` (`--primary`, `--accent-kb`, `--accent-db`, `--accent-mob` etc.) e `theme_color`/`background_color` em `manifest.json`.

## Limitações conhecidas

- Os dados são locais e por navegador/origem: não há sincronização entre dispositivos (apenas via exportação/importação manual de JSON).
- Service worker e instalação como PWA exigem HTTPS ou `localhost`; em `file://` o app abre, mas sem offline garantido.
- Calibração fixa de equipamentos (KB 14kg, halteres 2×5kg e tapete) — para outras cargas, edite as prescrições e dicas em `exercises.js`.
- A pontuação é uma estimativa interna de intensidade da sessão, não uma métrica fisiológica validada.

## Licença

Sem licença definida no repositório — uso pessoal/projeto próprio. Para redistribuir, adicione um arquivo `LICENSE` adequado.
