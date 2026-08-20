# PORTFOLIO DESIGN SYSTEM v1.0
## PRINT / DIMENSION — QA Control Room

> Princípio central: **caos na decoração, precisão na informação.**
>
> O portfólio deve parecer uma *graphic novel interativa sobre qualidade de software*: editorial, técnico, cinético e com profundidade, sem se tornar um site temático de uma franquia existente.

---

## 1. NORTH STAR

### O que a interface deve comunicar em 5 segundos
1. Ricardo atua em **Quality Assurance / Qualidade de Software**.
2. Ele tem repertório técnico real: testes, automação, requisitos, performance e colaboração com desenvolvimento.
3. Ele também tem um lado criativo e de comunicação forte.
4. O portfólio é uma demonstração prática de atenção a qualidade, não apenas uma vitrine de cards.

### Personalidade
- **Preciso**, sem parecer corporativo genérico.
- **Expressivo**, sem sacrificar legibilidade.
- **Técnico**, sem virar dashboard SaaS.
- **Experimental**, sem usar efeitos gratuitamente.
- **Humano**, com imperfeições visuais controladas.

### Regra 70 / 20 / 10
- **70% HTML/CSS**: conteúdo, semântica, responsividade e interface.
- **20% 3D**: hero, transições entre universos e momentos especiais.
- **10% efeitos gráficos**: halftone, grain, chromatic offset, outlines e glitch controlado.

---

# 2. ARQUITETURA COMPLETA DO SITE

## 00 — GLOBAL SHELL
**Objetivo:** dar orientação e identidade desde o primeiro frame.

Componentes:
- `SkipLink`
- `SiteHeader`
- `BrandMark`
- `MainNav`
- `ThemeToggle`
- `QAModeToggle`
- `ScrollProgress`
- `CursorAccent` apenas em desktop com pointer fino

Navegação principal:
- Início
- Perfil
- Skills
- Experiência
- Projetos
- Formação
- Contato

Regras:
- Header discreto em repouso.
- Ao rolar, vira uma barra técnica compacta.
- Item ativo mostra `SECTION / 03` em mono.
- `QA MODE` nunca deve ser necessário para navegar; é uma camada extra.

---

## 01 — HERO / QUALITY CORE
**Objetivo:** construir a primeira impressão e apresentar a metáfora do site.

Estrutura:
- Eyebrow: `QUALITY ASSURANCE · TEST AUTOMATION · SOFTWARE QUALITY`
- Display principal: `RICARDO ANDRÉ`
- Descrição curta de posicionamento
- CTA primário: `VER PROJETOS`
- CTA secundário: `ABRIR CURRÍCULO`
- Links sociais compactos
- `QualityCore3D`
- annotations 2D apontando para o core

### Quality Core
Não é uma esfera decorativa. Representa o sistema de qualidade.

Estados visuais:
- `IDLE` — rotação lenta
- `SCANNING` — linhas e marcações aparecem
- `PASS` — verde
- `WARN` — amarelo
- `FAIL` — vermelho + offset cromático curto

Labels possíveis ao redor do objeto:
- TESTING
- AUTOMATION
- REQUIREMENTS
- PERFORMANCE
- API
- QUALITY

Regras 3D:
- low poly / toon shading
- contorno deslocado
- sem texturas pesadas
- câmera suave; elementos gráficos podem usar frame stepping
- fallback 2D obrigatório

---

## 02 — PROFILE / PERSONAL DOSSIER
**Objetivo:** substituir o bloco genérico “Sobre mim” por uma composição editorial.

Layout desktop:
- coluna editorial com texto
- retrato/recorte fotográfico
- ficha lateral técnica
- números e microdados como elementos de impressão

Componentes:
- `ProfileStatement`
- `PortraitFrame`
- `InfoStrip`
- `PersonalFact`
- `AvailabilityBadge`

Conteúdo sugerido:
- Ciências da Computação / UNIFOR
- Fortaleza
- QA / Qualidade de Software
- Inglês intermediário
- criatividade, comunicação e aprendizado rápido apresentados como contexto, não como “cards de soft skills”

### Regra de conteúdo
Soft skills precisam aparecer apoiadas por evidência:
- Comunicação → trabalho com regras de negócio / devs / TEDx
- Liderança → audiovisual TEDx
- Criatividade → Rede Saúde / audiovisual / construção do próprio portfólio
- Organização → cenários de teste, priorização e qualidade de entregas

---

## 03 — QA MATRIX / SKILLS
**Objetivo:** mostrar competências como sistema, não como nuvem de tecnologias.

Quatro grupos:

### A. QUALITY
- cenários de teste
- testes manuais
- automação
- regressão
- validação de requisitos
- regras de negócio
- qualidade / confiabilidade

### B. TOOLING
- Cypress
- K6
- Git
- TypeScript
- Java

### C. SOFTWARE ENGINEERING
- POO
- estruturas de dados
- algoritmos
- APIs REST
- Spring Boot
- microsserviços
- MySQL
- Redis

### D. PROCESS
- Scrum
- Kanban
- colaboração com desenvolvimento
- priorização

Componentes:
- `SkillMatrix`
- `SkillRow`
- `ToolChip`
- `CapabilityMeter` — usar apenas níveis qualitativos, nunca percentuais inventados
- `TerminalSnippet`

### Regra visual
Uma tecnologia tem no máximo:
- ícone
- nome
- contexto de uso

Evitar barras como “Java 85%”.

---

## 04 — EXPERIENCE / TEST LOG
**Objetivo:** transformar trajetória profissional em uma sequência investigativa.

Componente principal: `ExperienceTimeline`

Cada item usa:
- `LOG / 001`
- cargo
- organização
- período
- contexto
- ações
- impacto ou responsabilidade
- tags

Ordem visual sugerida:
1. Qualidade de Software — DTec / UNIFOR
2. fase anterior na DTec, se quisermos separar a progressão de cargo
3. Rede Saúde
4. TEDx Youth

### Linguagem
Não usar um card igual para cada experiência.
A linha do tempo deve parecer uma sequência de versões/releases.

Exemplo de metadados:
`BUILD 2026.06 → CURRENT`
`STATUS: ACTIVE`
`DOMAIN: INSTITUTIONAL SYSTEMS`

---

## 05 — PROJECT UNIVERSES
**Objetivo:** fazer cada projeto parecer um universo próprio, preservando uma estrutura comum.

Componente índice: `UniverseCard`

Cada card contém:
- `CASE / 01`
- nome
- categoria
- ano
- papel
- stack
- preview visual
- uma frase de problema
- CTA `INVESTIGAR CASE`

### Projetos já contemplados pelo sistema
- App Android nativo / Kotlin
- Jogo do Dinossauro / Java + Spring Boot
- UniGym, caso seja o nome final do projeto Android
- Unifor Nexus, caso seja mantido no portfólio

### Regra “multiverso”
A estrutura de todos os cases é fixa, mas cada case pode sobrescrever:
- `--case-accent`
- textura
- pattern
- composição do hero
- objeto 3D / ilustração

Nunca sobrescrever:
- tipografia de corpo
- hierarquia
- foco visível
- espaçamento-base
- navegação

---

# 3. TEMPLATE DE CASE STUDY

Cada projeto detalhado deve seguir o mesmo esqueleto.

## 3.1 Case Hero
- CASE ID
- nome
- papel
- duração
- stack
- resumo de 1 frase
- hero visual

## 3.2 Context / Problem
- o que precisava ser feito
- restrições
- objetivo

## 3.3 My Role
- responsabilidades reais
- o que foi feito individualmente vs equipe

## 3.4 System / Flow
- arquitetura, fluxo, wireframe ou mapa de testes

## 3.5 Quality Layer
Para projetos em que fizer sentido:
- critérios de aceite
- cenários de teste
- bugs relevantes
- automação
- performance
- decisões de qualidade

## 3.6 Technical Deep Dive
- código / arquitetura
- APIs
- persistência
- padrões

## 3.7 Outcome
Somente métricas verificáveis. Se não houver métrica, usar evidências qualitativas.

## 3.8 Retrospective
- o que funcionou
- o que mudaria
- aprendizado

## 3.9 Next Universe
Navegação visual para o próximo case.

---

## 06 — CREATIVE SIGNAL
**Objetivo:** impedir que o perfil criativo desapareça depois que o site se posicionar como QA.

Conteúdo:
- liderança audiovisual no TEDx Youth
- experiência em marketing/design no app Rede Saúde
- interface, vídeo, comunicação e usabilidade

Componente:
- `CreativeStrip`
- pode usar frames fotográficos e ritmo mais editorial

Visualmente é o ponto em que o sistema fica mais “impresso” e menos “control room”.

---

## 07 — EDUCATION / FOUNDATION
**Objetivo:** fechar a narrativa de formação técnica.

Componentes:
- `EducationCard`
- `CourseTimeline`
- opcional `CurrentlyLearning`

Conteúdo-base:
- Ciências da Computação
- Universidade de Fortaleza
- período oficial a validar antes da publicação

---

## 08 — CONTACT / OPEN CHANNEL
**Objetivo:** terminar com ação clara, sem formulário fake.

Prioridade:
1. email
2. LinkedIn
3. GitHub
4. currículo em PDF

Componentes:
- `ContactPanel`
- `ContactLink`
- `CopyEmailButton`
- `ResumeButton`

Headline possível:
`OPEN TO THE NEXT TEST.`

O formulário só entra se houver backend real.

---

## 09 — FOOTER / BUILD INFO
Componentes:
- copyright
- versão do site
- stack usada
- última atualização
- link “back to top”

Exemplo visual:
`BUILD 1.0.0 / STATUS: PASS / 2026`

---

## 10 — QA MODE
**Objetivo:** transformar o repertório de QA em uma interação de marca.

QA Mode é uma camada transversal do site.

Ao ativar:
- bounding boxes sutis
- IDs de componentes
- estados `PASS/WARN/FAIL`
- hit-area hints em alguns controles
- linhas de baseline/grid
- annotations de contraste em exemplos preparados
- labels de DOM fictícios apenas onde forem narrativos

### Regra fundamental
QA Mode não deve apontar “erros falsos” que enganem o usuário.
Quando algo for cenográfico, rotular como `DEMO CHECK` ou `SIMULATION`.

---

# 4. FOUNDATIONS

## 4.1 Cores primitivas
| Token | Valor | Papel |
|---|---:|---|
| `ink-950` | `#08090D` | fundo profundo |
| `ink-900` | `#0A0B10` | fundo principal |
| `ink-850` | `#101117` | superfície 1 |
| `paper-50` | `#F6F2E9` | texto / paper mode |
| `cyan-400` | `#31D7FF` | informação |
| `magenta-400` | `#FF3CAC` | identidade / interação |
| `yellow-400` | `#FFD84D` | signal / CTA / warning |
| `green-400` | `#5CE1A3` | pass |
| `red-400` | `#FF4F5E` | fail |
| `violet-400` | `#8B5CF6` | profundidade / universo |

## 4.2 Cores semânticas
- `--qa-info: cyan`
- `--qa-pass: green`
- `--qa-warning: yellow`
- `--qa-fail: red`
- `--brand-interaction: magenta`

A semântica prevalece sobre a estética. Não usar verde para elemento puramente decorativo em uma tela onde verde também significa PASS.

## 4.3 Temas
### Dark / Control Room
Tema principal.

### Light / Paper Mode
Não é apenas inversão de cores. Deve lembrar página impressa:
- paper quente
- tinta escura
- sombras duras
- halftone mais visível

---

# 5. TIPOGRAFIA

## Display — Bricolage Grotesque Variable
Uso:
- hero
- títulos de seção
- onomatopeias de estado

Características:
- largura pode variar em motion
- tracking negativo em displays grandes

## Sans — Space Grotesk
Uso:
- parágrafos
- labels longos
- componentes
- cases

## Mono — Geist Mono
Uso:
- IDs
- datas
- status
- tecnologias
- logs
- métricas

### Escala
- XS: 12–13px
- SM: 13–15px
- MD: 16–18px
- LG: 18–22px
- XL: 24–31px
- 2XL: 32–51px
- 3XL: 48–106px
- HERO: 64–168px

---

# 6. GRID E ESPAÇAMENTO

## Desktop
- container: `1180px`
- grid: 12 colunas
- gutter: 32–36px
- section spacing: 80–160px

## Tablet
- 8 colunas

## Mobile
- 4 colunas
- 16–20px lateral

### Regra editorial
Nem toda seção deve estar perfeitamente centralizada.
Assimetrias são permitidas no conteúdo visual, mas texto longo sempre respeita uma coluna legível de aproximadamente 60–70 caracteres.

---

# 7. FORMAS E SUPERFÍCIES

## Geometria
- cantos quase retos
- `radius-sm` para controles
- recortes diagonais em cards de destaque
- circles apenas para badges, avatars ou elementos 3D

## Sombras
Preferir sombra de impressão deslocada em elementos expressivos.
Evitar grandes blur/glass cards como linguagem principal.

## Texturas
Permitidas:
- grain 2–3%
- halftone
- grid técnico
- misregistration cromático
- linhas de velocidade

Nunca aplicar todas ao mesmo tempo.

---

# 8. ICONOGRAFIA

Contrato:
- **Phosphor** para UI e conceitos
- **Simple Icons** para marcas/tecnologias
- emojis não fazem parte da UI final

Pesos preferidos:
- regular para navegação
- bold para CTA/estado

Tamanhos:
- 16px metadata
- 20px controls
- 24px destaque
- 32–48px somente em cards ilustrativos

---

# 9. COMPONENT LIBRARY

## Navigation
- `SiteHeader`
- `NavLink`
- `MobileMenu`
- `ThemeToggle`
- `QAModeToggle`

## Actions
- `ButtonPrimary`
- `ButtonSecondary`
- `IconButton`
- `TextLink`

## Status
- `StatusChip`
- `SignalBadge`
- `BuildStatus`
- `IssueTag`

## Content
- `SectionHeader`
- `EditorialCard`
- `PrintCard`
- `Metric`
- `ToolChip`
- `TerminalPanel`
- `Annotation`

## Portfolio
- `QualityCore`
- `ProfileDossier`
- `SkillMatrix`
- `ExperienceLog`
- `UniverseCard`
- `CaseHero`
- `CaseMetric`
- `CaseNavigation`
- `CreativeStrip`
- `EducationCard`
- `ContactPanel`

---

# 10. INTERACTION STATES

Todos os controles precisam de:
- default
- hover
- focus-visible
- active
- disabled quando aplicável

## Hover
- movimento máximo de 2–4px
- mudança de offset/sombra
- nunca esconder informação importante atrás de hover

## Focus
- 3px amarelo Signal
- outline offset 4px
- deve sobreviver em dark e paper mode

## Press
- sensação física: elemento “encaixa” na sombra

---

# 11. MOTION SYSTEM

## Motion tiers
### T0 — Essential
Feedback de botão, focus, menu.
`120–240ms`

### T1 — Editorial
Entradas de seção, cards, annotations.
`240–520ms`

### T2 — Cinematic
Hero e transições de universo.
`600–1400ms`

### Frame-step effect
Permitido somente em:
- outline
- halftone mask
- annotation
- comic bursts

Câmera e scroll permanecem suaves.

### Reduced Motion
- remover parallax
- remover tilt
- substituir 3D animado por pose estática
- evitar glitch
- manter conteúdo e hierarquia completos

---

# 12. 3D CONTRACT

Three.js só deve entrar quando existir ganho narrativo.

Permitido:
- Quality Core
- transição entre cases
- objeto representativo do case
- partículas leves

Não permitido:
- texto principal dentro do canvas
- navegação 3D
- forms em 3D
- conteúdo essencial dependente de WebGL

Budgets iniciais:
- LCP não depende do canvas 3D
- lazy-load do módulo WebGL
- geometria low-poly
- texturas pequenas ou procedurais
- DPR limitado em dispositivos densos
- desligar efeitos caros em hardware fraco

---

# 13. CONTENT SYSTEM

## Voz
- objetiva
- curiosa
- técnica
- sem buzzword desnecessário

## Títulos
Preferir verbos e sistemas:
- `TESTING THE SYSTEM`
- `WHAT I SHIP`
- `FIELD LOG`
- `PROJECT UNIVERSES`
- `OPEN CHANNEL`

## Case copy
Fórmula:
**Problema → ação → decisão → evidência → aprendizado.**

Não escrever “participei de...”. Preferir responsabilidade concreta.

---

# 14. RESPONSIVE PHILOSOPHY

O mobile não será uma versão empilhada do desktop.

### Mobile
- o 3D vira menor ou ilustração estática
- annotations são reduzidas
- hero display quebra em 2–3 linhas
- timeline vira log vertical simples
- Universe Cards ocupam 1 coluna
- QA Mode mostra menos overlays

### Desktop grande
- mais assimetria
- mais whitespace
- annotations laterais
- project previews podem romper o container

---

# 15. ACCESSIBILITY CONTRACT

- HTML semântico primeiro
- foco sempre visível
- mínimo recomendado de 44px para controles touch
- contraste validado por estado
- `aria-live` apenas para feedback real
- imagens com alt contextual
- canvas 3D sempre `aria-hidden` se for decorativo
- conteúdo equivalente fora do canvas
- suporte a teclado para todo controle
- `prefers-reduced-motion`
- não depender apenas de cor para PASS/WARN/FAIL

---

# 16. CONTENT AUDIT BEFORE BUILD

Há diferenças entre o site legado e o currículo atual que precisam ser normalizadas antes da publicação:
- nome público do site
- período da graduação
- semestre atual
- evolução do cargo na DTec
- lista final de projetos (ex.: UniGym / Unifor Nexus / projeto Android / Jogo do Dinossauro)

O design system deliberadamente separa **estrutura** de **conteúdo**, então essas correções não exigem redesenhar componentes.

---

# 17. IMPLEMENTATION ORDER

## Sprint 1 — Foundation
- tokens
- fonts
- icons
- base/reset
- grid
- buttons
- status
- header

## Sprint 2 — Home skeleton
- Hero
- Profile
- Skills
- Experience
- Project index
- Education
- Contact

## Sprint 3 — Motion language
- section reveals
- chromatic micro-effects
- project transitions
- reduced motion

## Sprint 4 — Quality Core
- Three.js
- toon material
- outline
- annotations sincronizadas
- fallback

## Sprint 5 — Case template
- primeiro case completo
- depois replicar estrutura para os demais universos

## Sprint 6 — QA Mode
- debug overlay
- component IDs
- simulated checks claramente rotulados

## Sprint 7 — Quality pass
- acessibilidade
- performance
- responsividade
- SEO
- metadata / OG
- cross-browser

---

# 18. DEFINITION OF DONE

Uma seção só está pronta quando:
- funciona sem JS para conteúdo essencial
- funciona por teclado
- tem mobile próprio
- respeita reduced motion
- possui loading/fallback quando necessário
- não introduz uma nova cor, radius ou shadow fora dos tokens sem justificativa
- não usa um componente novo quando um existente resolve
- mantém a narrativa de QA + graphic novel + 3D

---

**Design System:** PRINT / DIMENSION
**Experience layer:** QA CONTROL ROOM
**Version:** 1.0
**Status:** FOUNDATION LOCKED
