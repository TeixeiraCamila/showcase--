# Análise de design, UX e copy: Blue Tone Retreats

**Página analisada:** https://showcase-beryl-zeta-96.vercel.app/projects/exemplo-06--grounded/index.html
**Data da análise:** 7 de dezembro de 2026
**Perspectiva:** designer e copywriter sênior, com framework de crítica de design (heurísticas de Nielsen, leis de UX, excise, IA), regras de UX writing e princípios de interaction design (microinterações, estados, arco narrativo).

## Escopo e limites

- Base da análise: texto e estrutura do HTML (via fetch) e um screenshot desktop.
- Contraste, tamanhos de fonte e espaçamentos são **estimativas visuais** do screenshot. Valide com ferramenta (WCAG 4.5:1).
- As imagens foram avaliadas pelo screenshot e pelos alt texts. Os arquivos originais não foram inspecionados.
- Não foram testados: mobile, hover, foco de teclado, estados de erro, sucesso e carregamento do formulário. Esses itens estão marcados como **testar**.
- Contexto assumido: adulto de 30 a 55 anos, primeira visita, comparando estúdios de bem-estar. Meta: entender a oferta, confiar na pessoa e reservar. Postura *transient* (página de aterrissagem).
- Itens entre colchetes nas reescritas são placeholders: preencha apenas com fatos verdadeiros.

## Veredito

A base visual é boa: paleta azul, creme e dourado coerente, tipografia serifada elegante, hierarquia de seções clara. Mas a página ainda parece um template genérico de wellness: copy cheia de clichês, textos pequenos demais, nenhuma prova real e um funil de conversão fraco.

### O que funciona (manter)

- Paleta coerente e CTA dourado claramente dominante.
- Estrutura de landing page padrão (Lei de Jakob).
- Labels visíveis no formulário e campos obrigatórios marcados.
- "Max 12 participants" como diferencial real.

### Efeito Estético-Usabilidade

A página é bonita o bastante para mascarar que falta função (reserva, comparação, prova, segurança). Tende a testar bem em "gostei" e mal em "reservei".

## Scan de 5 segundos

- **O que é a página?** Um estúdio de bem-estar com foco em respiração. Só se confirma pelo logo e pela palavra "breathwork" no subtítulo. O H1 é poético e não diz o que se vende.
- **Ação principal?** "Begin Your Journey", que leva ao fim da página, não à oferta.
- **Onde clicar primeiro?** No botão dourado. Só ele se destaca, o que é bom.
- **O que confunde?** Três camadas de texto no hero e a falta de resposta para "onde, quanto, com quem?" acima da dobra.

## 1. Design visual

### Legibilidade e contraste (problema mais urgente)

- Textos dos cards de serviço (bullets, descrições) estão minúsculos (faixa de 11 a 13px) e em cinza claro sobre branco. Suba para no mínimo 15 a 16px no corpo e 14px nos itens secundários.
- Na seção de benefícios, o texto azul-acinzentado claro sobre cards translúcidos no azul-marinho tem pouco contraste. Use branco ou quase branco no corpo.
- "Discover Yourself" em dourado, com serifa fina sobre a foto azul média, perde força. Peso leve com cor de baixo contraste não funciona sobre imagem.
- O menu no topo é pequeno e pálido sobre o céu claro da foto. Falta gradiente escuro no topo ou header com fundo ao rolar.
- Os preços (dourado pequeno sobre branco) são a informação mais importante do card e uma das menos visíveis. Aumente, dê peso e destaque.
- Eyebrows ("OUR PHILOSOPHY", "THE BENEFITS") são pequenos e claros demais para cumprir a função de rótulo.

### Hero

- Três camadas de texto competem: H1 em duas cores, subtítulo e "BE MORE YOU" em caixa alta. Escolha uma hierarquia: H1, uma linha de apoio e CTA.
- A foto é fria e dessaturada, com um homem de costas olhando as montanhas. Transmite melancolia, não respiração, calor ou acolhimento. Com o texto centralizado, o sujeito da foto fica jogado à esquerda, sem relação com a composição.
- Nada acima da dobra diz onde, quanto ou para quem. Não há localização, prova social nem preço de entrada.
- O chevron de rolagem é quase invisível.

### Seção de filosofia

- As três fotos têm tratamentos de cor diferentes (mar saturado, interior claro, pôr do sol), o que quebra a unidade. Padronize o color grading ou use duas imagens.
- A coluna de texto é pequena e estreita perto do peso das imagens, e fica desbalanceada.
- O espaço vazio abaixo da seção, antes de "Our Offerings", é grande demais, e o mesmo fundo creme não marca a transição.

### Cards de serviços

- O card de retiros tem borda dourada e sombra, mas sem selo ("Mais procurado", "Experiência completa"). Destaque sem motivo explícito é ruído.
- Os cards não têm CTA, só preço: beco sem saída. Cada card precisa de botão que leve ao formulário com o serviço pré-selecionado.
- Os ícones em círculos bege são genéricos e não diferenciam as ofertas. Fotos pequenas por card venderiam mais.

### Depoimentos

- Avatares com iniciais ("SC", "MR", "EP") denunciam ausência de pessoas reais. Use foto (com consentimento), cidade e contexto.
- O terceiro card é mais curto e quebra o alinhamento da grade.
- Cinco estrelas em todos e itálico pequeno reduzem a credibilidade e a leitura.

### Contato e formulário

- O gradiente que vira mostarda no canto inferior direito ficou lamacento e parece acidente. Remova ou torne intencional.
- Placeholders em cinza claro sobre bege e o label do checkbox minúsculo prejudicam leitura e acessibilidade.
- Os ícones de e-mail, telefone e local, em círculos dourados escuros, têm pouco contraste.
- O creme dos fundos puxa levemente para o esverdeado/oliva e destoa do azul frio. Considere um off-white mais neutro ou ligeiramente quente.

### Footer

- Texto minúsculo e de baixo contraste. "BE MORE YOU" aparece pela terceira vez.
- O © diz **2025** e estamos em dezembro de 2026. Gere o ano dinamicamente.

## 2. Copywriting

### Clichês e vagueza

- "Journey", "transformation", "inner peace", "authentic self" e "Be More You" estão em toda a página e em quase todo site de wellness. Nada ali é específico desta marca.
- "Be More You" é vago e gramaticalmente estranho, e aparece em três lugares sem acrescentar significado.
- A estrutura "X é mais do que Y, é Z" ("more than an exercise—it's a return…") e o excesso de travessões soam fórmula pronta.
- O H1 "Discover Your Breath, Discover Yourself" é poético, mas não diz o que a empresa faz. O subtítulo "in harmony with nature" também não.

### Afirmações de saúde sem sustentação (risco real)

- "Evidence-Based Practice" não mostra nenhuma evidência. Ou cite estudos, ou troque por algo sustentável.
- "Increase oxygen flow to the brain", "optimize cellular oxygenation", "lymphatic drainage" e "strengthen immunity" são alegações fisiológicas fortes e discutíveis. Algumas técnicas de respiração intensa reduzem, e não aumentam, o fluxo sanguíneo cerebral.
- "Release trauma" e "energetic blockages" misturam linguagem clínica com esotérica e criam responsabilidade.
- "Ancient wisdom" não diz de qual tradição. Nomeie a linhagem ou corte.
- Falta aviso de segurança (gravidez, epilepsia, problemas cardiovasculares, condições psiquiátricas). Se for produto real, vale revisão jurídica.

### Benefícios e serviços

- Os seis blocos de benefícios seguem a mesma fórmula e poderiam estar no site de qualquer estúdio. Fale de resultados sentidos pelo cliente em vez de mecanismos.
- As descrições de serviço não respondem: o que acontece numa sessão, quem conduz, o que levar, o que muda depois.
- "Max 12 participants" está enterrado em bullet minúsculo.
- O retiro diz "3-7 days" no texto e "$850 /3 days" no preço, sem esclarecer o que muda nos demais dias, datas, local ou vagas.

### CTAs inconsistentes

Há quatro rótulos para a mesma ação: "Begin Your Journey", "Book Now", "Start Your Practice Today" e "Send Inquiry". "Send Inquiry" é frio e burocrático.

### Depoimentos

Os três seguem o mesmo roteiro (problema, descoberta, "life-changing") e soam fabricados. Peça resultados específicos, com prazo e contexto.

## 3. Estrutura e conversão

Elementos que faltam:

- **Quem conduz:** bio, foto, certificações e formação. Em bem-estar, as pessoas compram da pessoa.
- **"O que esperar":** passo a passo de uma sessão e de um retiro.
- **FAQ:** segurança, contraindicações, cancelamento e reembolso, o que levar, nível necessário.
- **Detalhes dos retiros:** datas, local, fotos da hospedagem e do espaço, cardápio, programação resumida.
- **Prova social numérica:** pessoas atendidas, anos de prática, avaliações verificáveis.
- **Agenda e calendário:** ao menos um link de reserva. Formulário puro, para algo de $850, exige confiança que a página ainda não construiu.

Problemas de funil:

- O CTA do hero leva ao formulário no final, pulando toda a argumentação.
- Cards sem CTA desperdiçam o momento de maior interesse. Cada botão deve pré-selecionar o campo "Interested in".
- O formulário tem cinco campos mais checkbox. Considere reduzir (nome, e-mail, serviço) e deixar telefone e mensagem opcionais. Mostre estados de sucesso e erro e linke a política de privacidade perto do checkbox.
- "Visit Us: Sedona, Arizona" não tem endereço nem mapa, e os retiros dizem "stunning natural locations" sem nomear nenhum.

## 4. Técnico, SEO e acessibilidade

- **Canonical e Open Graph apontam para outro domínio** (`showcase-theta-opal.vercel.app`), diferente do que serve a página (`showcase-beryl-zeta-96.vercel.app`). Corrija para evitar sinal conflitante de indexação e prévias quebradas.
- Links de redes sociais, Privacy Policy e Terms of Service estão com `href="#"`: links mortos.
- Imagens vêm do Unsplash com hotlink. Para produção, hospede, converta para WebP/AVIF, use `srcset` e `loading="lazy"`.
- Alt texts são genéricos ("Group meditation practice"). Descreva a cena e o contexto. Os ícones das redes sociais precisam de `aria-label`.
- O aviso final aparece em inglês no rodapé e em português no modal "Aviso". Escolha um idioma.
- Confira foco visível de teclado, alvos de toque (mínimo 44px) e o comportamento da grade de 4 cards no mobile (**testar**).

## 5. Crítica das imagens

**Escopo:** as imagens foram avaliadas pelo screenshot (hero e as três fotos do collage da seção de filosofia) e pelos alt texts do HTML. Os arquivos originais (resolução, peso, formato) não foram inspecionados: **testar**. Não existem fotos nos serviços, benefícios, depoimentos nem nos retiros.

### Inventário

| # | Onde | O que mostra | Alt atual |
|---|---|---|---|
| 1 | Hero (fundo) | Homem de costas, sentado, diante de montanhas em névoa azul, com overlay azul | Sem alt (fundo) |
| 2 | Filosofia, coluna alta | Mulher de rosto erguido diante do mar e do céu, tom ciano saturado | "Woman practicing breathwork by the sea" |
| 3 | Filosofia, topo direito | Mulher de roupa branca com as mãos juntas acima da cabeça, em interior claro | "Group meditation practice" |
| 4 | Filosofia, base direita | Pessoa meditando sobre rochas, contraluz dourado com reflexo de luz | "Mountain meditation" |

### Achados

| # | Achado | Princípio | Sev. | Recomendação |
|---|---|---|---|---|
| 1 | Nenhuma imagem mostra **breathwork** em si (respiração guiada, facilitador conduzindo, grupo). Mostram meditação, ioga e lazer. O usuário não vê o que vai fazer | H2 Correspondência com o mundo real | 2 | Fotos de sessão real: pessoas sentadas ou deitadas, facilitador guiando, grupo pequeno (reforça "Max 12") |
| 2 | Nenhuma imagem remete a **Sedona** (deserto, rochas vermelhas). Aparecem mar, interior e montanha azulada, o que contradiz "Visit Us: Sedona" e "stunning natural locations" | Modelo mental, credibilidade | 2 | Fotos reais dos locais e do retiro |
| 3 | Imagens decorativas onde a decisão exige informação: cards de serviço, retiros (hospedagem, refeições, espaço), depoimentos (rostos) e "quem conduz" não têm foto. O collage é o maior bloco visual da página e não informa nada | H8 Minimalismo (elemento sem tarefa), Goodwill | 3 | Realocar o orçamento de imagem: reduzir o collage a 1 foto e usar fotos nos cards, retiros e depoimentos |
| 4 | Alt texts afirmam o que a imagem não prova ("Group meditation practice" para o que parece uma pessoa; "practicing breathwork" para uma postura de contemplação) | Acessibilidade, lente *Responsible* | 2 | Descrever o que se vê: "Woman standing by the ocean, face lifted to the sky". Imagem decorativa recebe `alt=""` |
| 5 | Texto fino em dourado sobre a foto do hero depende do overlay azul para ter contraste | Contraste (WCAG 4.5:1) | 2 | Scrim em gradiente atrás do texto; medir o contraste no ponto mais claro da foto (**testar**) |
| 6 | Color grading inconsistente: ciano saturado (2), interior neutro (3), dourado quente (4), hero frio e dessaturado (1). Só a foto 4 conversa com o dourado da marca; a foto 2 briga com o navy | Similaridade, consistência visual | 1 | Um grade único (sombras em azul-marinho, luzes em dourado) ou duotone sutil |
| 7 | Hero com o sujeito de costas, sem rosto, reduz a conexão. A headline centralizada sobre uma foto assimétrica desperdiça o espaço negativo | Hierarquia, ponto focal | 1 | Foto com pessoa de perfil ou de frente, olhar sereno; alinhar o texto ao espaço negativo; testar recortes no mobile para o sujeito não ficar atrás do texto |
| 8 | Foto 4: sujeito pequeno com reflexo de luz sobre ele, pouco legível no tamanho do collage. Foto 3: recorte aparentemente justo no topo | Legibilidade, composição | 1 | Recortar com sujeito legível e margem de respiro; `object-position` por breakpoint |
| 9 | Representação: os sujeitos parecem ter perfil semelhante (jovens, corpos esbeltos). O público declarado (profissionais ocupados, retiros de vários dias) não se vê | Goodwill, inclusão | 2 | Variar idade, corpo e origem com pessoas reais da comunidade, com consentimento |
| 10 | Fotos de banco (Unsplash, com hotlink) ao lado de "Stories of Transformation" e "Visit Us". Aceitável em mockup, enganoso em produção | Lente *Responsible* | 2 | Fotos próprias. Se usar banco, não apresentar como "nossos retiros" nem usar rostos de banco em depoimentos |
| 11 | Técnico: hotlink, formato e dimensões desconhecidos. O hero é provavelmente o LCP | Performance | 2 | Hospedar; WebP/AVIF; `srcset`/`sizes`; `aspect-ratio` ou `width`/`height` (evita salto de layout); `fetchpriority="high"` no hero; `loading="lazy"` nas demais |
| 12 | A meta OG aponta para `preview.png` e não foi possível ver a imagem | Compartilhamento | 1 | Conferir existência, 1200×630 e legibilidade no debugger de compartilhamento (**testar**) |

### Direção de arte sugerida (shot list)

1. **Hero:** facilitador(a) e grupo pequeno em Sedona ao amanhecer, rosto sereno, espaço negativo para o texto.
2. **Sessão em andamento:** plano médio, pessoas deitadas ou sentadas, mãos no abdômen.
3. **Retiro:** o espaço, a hospedagem, uma refeição, uma trilha.
4. **Retrato de quem conduz:** olhar para a câmera, luz natural.
5. **Retratos dos depoentes**, com consentimento, para cada depoimento.
6. **Detalhes** (mãos, luz, textura) em pequena quantidade, só como respiro.

Regras: um único grade de cor, proporções consistentes, sujeito legível a 320px de largura, alt descritivo em toda imagem informativa.

## 6. Heurísticas e leis de UX

Severidade: 0 = não é problema, 1 = cosmético, 2 = menor, 3 = maior, 4 = catástrofe.

| # | Achado | Princípio | Sev. | Correção |
|---|---|---|---|---|
| 1 | "Book Now" leva a um formulário de "Send Inquiry", não a uma reserva | H2/H4, expectativa quebrada | 3 | Renomear para "Request a spot" ou integrar agenda real |
| 2 | Quatro rótulos para a mesma ação | H4 Consistência | 2 | Um rótulo só |
| 3 | CTA do hero pula direto para o formulário, sem oferta nem prova | Excise navegacional, falso piso | 3 | Hero leva à oferta; formulário só depois da argumentação |
| 4 | Cards de serviço parecem clicáveis mas não têm link nem CTA | Affordance, beco sem saída | 3 | Botão por card que pré-seleciona o serviço |
| 5 | Usuário precisa reselecionar o serviço no formulário | H6, Memória de trabalho, Tesler | 2 | Pré-seleção via card |
| 6 | Texto pequeno e de baixo contraste (cards, benefícios, placeholders, footer, preços) | Acessibilidade, WCAG 4.5:1, Hierarquia visual | 3 | Corpo de 16px ou mais, secundário de 14px ou mais, medir contraste (**testar**) |
| 7 | Jargão clínico e alegações de saúde sem evidência | H2, lente *Responsible* | 3 | Linguagem simples, verbos moderados, cortar o que não se sustenta |
| 8 | Nenhuma informação de segurança nem FAQ | H10, H5 | 3 | Aviso de contraindicações e FAQ curto |
| 9 | Hero com três camadas de texto; tagline repetido no footer | H8, Prägnanz | 2 | Uma hierarquia: H1, apoio, CTA |
| 10 | Card de retiros destacado sem motivo; seis benefícios idênticos | Von Restorff | 2 | Selo explicativo; priorizar 3 benefícios |
| 11 | Preços em tipo pequeno e com unidades diferentes sem comparação | Hierarquia, Choice overload | 2 | Preço em destaque e linha "ideal para…" |
| 12 | Nav diz "About" e "Services"; seções se chamam "Our Philosophy" e "Pathways to Inner Peace" | H4, Krug | 2 | Alinhar rótulos |
| 13 | Placeholder longo no campo Message; "Your name" redundante com o label | H6 | 2 | Placeholder só em email e telefone |
| 14 | Links `#` e sem política de privacidade perto da coleta de dados | H4, Goodwill | 2 | Preencher ou sinalizar como placeholder |
| 15 | Modal "Aviso" em português numa página em inglês (se abrir no carregamento) | Modal abuse, H8 | 2 | Faixa discreta ou modal único, no idioma da página |
| 16 | Depoimentos com iniciais e sem contexto; terceiro card desalinhado | Credibilidade, Similaridade | 2 | Foto, cidade, serviço, prazo |
| 17 | Fotos com tratamentos de cor diferentes; gradiente mostarda no formulário | Similaridade, H8 | 1 | Unificar color grading; remover gradiente |
| 18 | "© 2025" em dezembro de 2026 | Credibilidade | 1 | Ano dinâmico |
| 19 | Estados de erro, sucesso e carregamento do formulário | H1, H9, Peak-End | ? | **Testar** e desenhar |
| 20 | Placeholder de telefone no formato dos EUA | Lei de Postel | 1 | Aceitar variações; testar `tel:` |

### Excise

Para reservar um retiro, o usuário rola até o fim, relê o que escolheu, seleciona de novo o serviço e digita cinco campos. Só dois desses passos fazem avançar a meta. O resto é excise de navegação, memória e cognição ("Book" ou "Send"?).

## 7. Arquitetura de informação

- **Organização:** a ordem atual é oferta, benefícios, prova. O usuário vê preços antes de entender o valor. Teste *benefícios/resultados → oferta → prova → CTA*.
- **Rótulos:** "Pathways to Inner Peace" é rótulo inventivo e vago (mystery meat). Prefira um rótulo que descreva o conteúdo.
- **Lacunas de confiança:** não há "quem conduz", "o que esperar", FAQ nem detalhes dos retiros.
- **Navegação:** o footer repete a nav sem acrescentar caminhos. Verifique estado ativo por seção (**testar**).

## 8. Conteúdo: três lentes

- **Usável:** frases longas e abstratas ("embrace the natural rhythms that sustain life", 22 palavras), com jargão fisiológico ("parasympathetic", "cortisol", "circadian", "lymphatic", "oxygenation"). O alvo é leitura de 7º a 8º ano, com instruções de até 14 palavras.
- **Útil:** falta o que decide a compra (o que acontece numa sessão, quem conduz, o que o preço inclui). Sobra *happy talk*.
- **Responsável:** "Evidence-Based Practice" sem evidência, "ancient wisdom" sem tradição citada, "release trauma" e "energetic blockages", nenhuma contraindicação.

### Voz e tom

A voz oscila entre poética no hero, burocrática no formulário ("Send Inquiry") e jurídica no rodapé. Uma voz mínima que resolve:

| Princípio | Sim | Não |
|---|---|---|
| Calma | Frases curtas | Exclamações, promessas grandiosas |
| Específica | "3 days in Sedona" | "stunning natural locations" |
| Honesta | "can help", "many people" | "will transform your life" |
| Acolhedora | "you", "your pace" | "unlock your potential" |

## 9. Interaction design

Aplicação do framework de microinteração (gatilho, regras, feedback, loops e modos), estados, excise e arco narrativo. A captura é estática: tudo o que depende de comportamento está como **testar**.

**Postura:** *transient*. A atenção é curta e a interface precisa ser óbvia. Mas a decisão é de alto envolvimento ($850 num retiro), então a página é longa e precisa manter as ferramentas à mão: um CTA sempre acessível, e não só no fim.

### 9.1 Inventário de microinterações

| Elemento | Gatilho | Regras (proposta) | Feedback | Loops e modos |
|---|---|---|---|---|
| CTA do hero | Clique | Leva à oferta (`#services`), não ao formulário | Rolagem suave; `scroll-margin-top` para o título não ficar sob o header; sem animação se `prefers-reduced-motion` | Nenhum |
| Navegação | Clique | Marca a seção ativa ao rolar (scrollspy) | Sublinhado dourado, `aria-current`; header ganha fundo sólido ao rolar (resolve o contraste do menu sobre a foto) | Nenhum |
| CTA de cada card | Clique | Pré-seleciona o serviço, rola ao formulário, foca o campo Name | Chip "Group sessions selected. Change" no formulário | Lembra a escolha enquanto a sessão durar |
| Chevron do hero | Clique ou Enter | Rola à próxima seção | Pulso lento (cerca de 5s), some após a primeira rolagem; é `button` com rótulo "Scroll to next section" | Some depois do uso |
| Campos do formulário | Foco e saída do campo | Valida ao sair do campo, nunca a cada tecla; aceita variações de telefone (Postel) | Erro inline abaixo do campo; sucesso discreto | Nenhum |
| Select de serviço | Escolha | Poka-yoke (já é lista fechada); padrão = serviço do card, senão "Not sure yet" | Ao escolher "Not sure yet", apoio: "We'll suggest a session." | Nenhum |
| Botão de envio | Clique ou Enter | Ver máquina de estados em 9.2 | Feedback em menos de 100 ms: botão desabilitado com "Sending…" | Máximo de 1 tentativa por clique (impede duplo envio) |
| CTA fixo no mobile | Rolagem além do hero | Aparece após o hero; some quando o formulário está visível; alvo mínimo de 44px; respeita a área segura | Entrada de 200 ms | Nenhum |
| E-mail e telefone | Toque | `mailto:` e `tel:`; ícone e texto no mesmo alvo | Abre o app; opcional "Copy email" com confirmação "Copied" | Nenhum |
| Modal "Aviso" | Carregamento da página (se ocorrer) | Troque por faixa discreta; se mantiver, 1 vez por sessão, ESC e botão fecham, foco preso e devolvido ao gatilho | Fecha em 150 ms | Modo único (one-off), nunca reaparece |
| **Respiração guiada de 1 minuto (nova)** | Clique em "Try 1 minute" | Ciclo suave e curto (por exemplo, inspira 4 s e expira 6 s), 60 s, botão "Stop" sempre visível, aviso "Stop if you feel dizzy" | Círculo que expande e contrai com "Breathe in" e "Breathe out"; sem animação, contagem em texto | Termina sozinha |

A respiração guiada é oportunidade, não defeito. Dá à página o momento de clímax que hoje não existe (ver 9.5). Só use ritmos suaves e valide o protocolo com quem conduz as sessões.

### 9.2 Máquina de estados do formulário

```
[Idle] --foco--> [Editing]
[Editing] --enviar--> [Validating]
[Validating] --campo inválido--> [Erro de campo] --corrige--> [Editing]
[Validating] --ok--> [Enviando]
[Enviando] --sucesso--> [Confirmado]
[Enviando] --falha de rede, erro do servidor ou 10 s sem resposta--> [Erro de envio]
[Erro de envio] --tentar de novo--> [Enviando]
[Erro de envio] --usar e-mail--> mailto
```

Regras de cada estado:

- **Erro de campo:** mantém o que foi digitado; foco vai ao primeiro campo com erro; resumo com `aria-live`; campo ligado à mensagem por `aria-describedby`.
- **Enviando:** botão desabilitado e com rótulo de progresso; campos somente leitura; acima de 1 s mostra progresso; em 10 s vira erro.
- **Erro de envio:** "Couldn't send your request. Connection lost. Try again, or email hello@bluetoneretreats.com." Nunca limpar os dados.
- **Confirmado:** substitui o formulário por "Request sent. We'll reply within 24 hours." com o que acontece depois e um passo seguinte (FAQ ou "Prepare for your first session"). O foco vai ao título da confirmação.

### 9.3 Inventário de estados (todos a verificar)

| Elemento | Estados que precisam existir |
|---|---|
| Botão primário (pílula dourada) | default, hover, focus, active, loading, disabled |
| Link da nav | default, hover, focus, ativo na seção (`aria-current`) |
| Card de serviço | default, hover (elevação), focus-within, pressed, selected |
| Input e textarea | default, focus, preenchido, erro, somente leitura durante envio |
| Select | default, focus, aberto, selecionado, erro |
| Checkbox | desmarcado, focus, marcado |
| Ícones sociais e de contato | default, hover, focus, pressed (alvo de 44px) |
| Chevron | default, hover, focus, oculto após rolagem |
| Imagens | carregando (placeholder com `aspect-ratio`), erro (cor de fundo de reserva) |
| Modal ou faixa de aviso | aberto, foco preso, fechado |
| Formulário | idle, editing, validating, submitting, erro, sucesso |

Foco visível: anel de 2px com contraste mínimo de 3:1 **tanto sobre o navy quanto sobre o creme**. Um anel dourado serve nos dois fundos, mas deve ser medido.

### 9.4 Excise e fluxo

| Tipo | Hoje | Correção |
|---|---|---|
| Navegacional | CTA do hero pula todo o conteúdo e vai ao fim | CTA leva à oferta; CTA por card leva ao formulário |
| Memória | Reselecionar no formulário o serviço já escolhido | Pré-seleção |
| Cognitiva | "Book Now" abre um pedido de contato | Um rótulo honesto: "Request a spot" |
| Visual | Texto pequeno e de baixo contraste | Tipografia e contraste (seção 1) |
| Modal | Aviso em modal no carregamento (se ocorrer) | Faixa discreta |

**Interações no caminho principal:** hoje até 8 (CTA, serviço, nome, e-mail, telefone, mensagem, checkbox, enviar). Proposta: 4 (CTA no card com serviço já escolhido, nome, e-mail, enviar), com telefone, mensagem e checkbox opcionais.

### 9.5 Arco narrativo e regra pico-fim

O usuário é o herói. A página é a ferramenta. Mapeando a página como história de origem (da descoberta ao primeiro contato):

| Ponto da história | Hoje | Proposta |
|---|---|---|
| Exposição | Hero vago ("Discover Yourself") | H1 que diz o quê e onde |
| Incidente inicial | Ausente: a página não reconhece o problema do usuário | Uma linha que o reconhece, por exemplo "Feeling wound up at the end of the day?" |
| Ação crescente | Filosofia, ofertas e benefícios, sem passo a passo | "O que acontece numa sessão" em 3 passos |
| Crise | Preço, segurança e "quem é essa pessoa?" não são respondidos | Bio de quem conduz, FAQ, aviso de segurança, política de cancelamento |
| Clímax | Ausente | Respiração guiada de 1 minuto e um depoimento forte e específico |
| Ação decrescente | Estado de sucesso do formulário não verificado | Confirmação, próximos passos, preparação |
| Fim | Footer com links mortos e aviso de demonstração | Assinatura de marca e contato real |

**Pico-fim:** as pessoas julgam a experiência pelo seu melhor momento e pelo final. Hoje a página não tem pico e termina em rodapé e aviso legal. Invista no clímax e na tela de confirmação.

### 9.6 Movimento

- Hover e pressed: 100 a 200 ms. Revelações ao rolar: 200 a 300 ms com ease-out. Nenhuma animação bloqueia a entrada do usuário.
- `prefers-reduced-motion`: desligar revelações, rolagem suave, o pulso do chevron e a animação da respiração (mantendo texto e contagem).
- Sem parallax nem vídeo com autoplay no hero. Contradizem o tema de calma e custam performance.
- Ritmos lentos (4 a 6 s) só em elementos opcionais, ligados ao tema da respiração.

### 9.7 Toque, gestos e teclado

- Alvos de no mínimo 44×44 px: nav mobile, ícones sociais, checkbox e seu rótulo.
- Menu mobile com botão visível, `aria-expanded`, fecha com ESC ou toque fora, foco devolvido ao botão.
- Se os depoimentos viram carrossel no mobile: controles visíveis e swipe como atalho, nunca como único caminho.
- Link de pular para o conteúdo; ordem de foco igual à ordem visual; Enter envia o formulário; botões com rótulo explícito.

### 9.8 Prioridades de interação

| Sev. | Item |
|---|---|
| 3 | CTA do hero leva à oferta; CTA por card com pré-seleção do serviço |
| 3 | Desenhar e verificar os estados do formulário: enviando, erro de campo, erro de envio, sucesso |
| 2 | Estado ativo na nav (scrollspy) e header sólido ao rolar |
| 2 | Foco visível, ordem de foco e navegação por teclado (**testar**) |
| 2 | Validação ao sair do campo; aceitar variações de telefone |
| 2 | Modal de aviso: trocar por faixa ou limitar a uma vez por sessão |
| 2 | Menu mobile e CTA fixo no mobile (**testar**) |
| 1 | Chevron como botão acessível |
| Oportunidade | Respiração guiada de 1 minuto como clímax da página |

## 10. Reescritas de copy (em inglês)

Regras aplicadas: botões em sentence case com 2 a 4 palavras, verbo + objeto, H3 em sentence case, H2 em title case.

| Elemento | Atual | Proposta |
|---|---|---|
| H1 | Discover Your Breath, Discover Yourself | Breathwork Sessions and Retreats in Sedona |
| Apoio do hero | Immersive breathwork practice in harmony with nature | Small groups, private coaching, and retreats. No experience needed. |
| Tagline | BE MORE YOU (hero e footer) | Remover do hero; manter só no footer como assinatura |
| CTA do hero | Begin Your Journey | Explore sessions |
| CTA de nav, meio da página e formulário | Book Now / Start Your Practice Today / Send Inquiry | **Request a spot** (os três iguais) |
| H2 filosofia | The Power of Conscious Breathing | What Happens in a Session |
| Parágrafo | Breathwork is more than an exercise—it's a return to… | Breathwork uses guided breathing to help you slow down and notice your body. [Name], a [certification], leads every session step by step. |
| Selo "Evidence-Based" | Grounded in ancient wisdom and modern science | Led by [name], [credential] |
| H2 oferta | Pathways to Inner Peace | Choose Your Practice |
| Card grupo | Experience the power of collective breath… | **Group sessions.** Breathe together in a small group. Weekly, all levels. CTA: "Join a group" |
| Card privado | One-on-one personalized breathwork… | **Private sessions.** One-on-one, built around your goals. CTA: "Book a session" |
| Card retiro | Immersive 3-7 day retreats… | **Retreats.** 3 to 7 days in Sedona. Lodging and meals included. CTA: "See retreats" |
| Card online | Access breathwork guidance from anywhere… | **Online programs.** Live classes and a video library, wherever you are. CTA: "Start online" |
| Preços | $45 /session, $850 /3 days | $45 per session, $850 for 3 days |
| H2 benefícios | Transform Your Life Through Breath | How Breathwork Can Help |
| Benefício 1 | Reduce Stress & Anxiety (cortisol, parasympathetic…) | **Feel calmer.** Slow breathing can help your body wind down. |
| Benefício 2 | Enhance Mental Clarity (oxygen flow to the brain…) | **Focus more easily.** Many people feel clearer after a session. [validar] |
| Benefício 3 | Emotional Release (trauma, energetic blockages) | **Make space for feelings.** Notice tension in a guided, supported setting. |
| Benefício 4 | Boost Energy Levels (cellular oxygenation) | **Feel more energized.** |
| Benefício 5 | Improve Sleep Quality (circadian rhythm) | **Wind down at night.** Evening practices can help you rest. |
| Benefício 6 | Strengthen Immunity | Cortar, ou citar fonte |
| Aviso novo | (não existe) | Breathwork isn't medical treatment. If you're pregnant or have a heart, lung, or seizure condition, talk to your doctor first. [revisão jurídica] |
| Texto do CTA do meio | Ready to experience these benefits for yourself? | Not sure where to start? Tell us what you need. |
| H2 depoimentos | Stories of Transformation | What Participants Say |
| Depoimento | "…life-changing… forever grateful." | Quote específica + nome, cidade, serviço, prazo ("After 6 weeks…") |
| H2 formulário | Begin Your Breathwork Journey | Request Your Spot |
| Intro | Take the first step toward transformation. Fill out the form below… | Tell us what you're interested in. We reply within 24 hours. [só se cumprido] |
| Label do serviço | Interested In * | **Service** *, opção padrão "Choose a service" |
| Message | Placeholder longo | Label "Message" + apoio: "Optional. Tell us what you hope to get from breathwork." |
| Phone | Phone Number | Phone Number + apoio: "Optional. Only for scheduling." |
| Placeholders | Your name / your@email.com | Remover o de nome; email: name@example.com |
| Checkbox | I'd like to receive updates about workshops, retreats, and breathwork tips (12 palavras) | Send me news about workshops and retreats (7) |
| Erro inline | (não verificado) | "Enter your name." / "Email must include @." / "Choose a service." |
| Erro de sistema | (não verificado) | "Couldn't send your request. Connection lost. Try again, or email hello@bluetoneretreats.com." |
| Sucesso | (não verificado) | "Request sent. We'll reply within 24 hours." |
| Redes sociais | Ícones sem texto | Rótulos acessíveis: "Instagram", "Facebook", "YouTube" |
| Footer | © 2025 | © 2026 (dinâmico) |

## 11. Plano de ação por prioridade

### Severidade 3 (corrigir antes de publicar)

1. Renomear "Book Now" e unificar todos os CTAs em "Request a spot".
2. Apontar o CTA do hero para a oferta e dar CTA a cada card, com serviço pré-selecionado.
3. Subir tamanho de fonte e contraste e medir com WCAG.
4. Reescrever benefícios sem jargão nem alegações sem fonte; adicionar aviso de segurança.
5. Criar "quem conduz", "o que esperar" e FAQ curto.

### Severidade 2

6. Reordenar: resultados antes da oferta; alinhar rótulos de nav e seção.
7. Simplificar o hero e remover o tagline duplicado.
8. Limpar placeholders do formulário e desenhar estados de erro e sucesso.
9. Substituir iniciais por depoimentos específicos, com foto e contexto.
10. Corrigir links `#`, canonical/OG e o modal em português.

### Severidade 1

11. Unificar color grading, remover o gradiente mostarda, ano do © dinâmico.

### Validar com usuários

- Teste de 5 segundos no hero: "o que fazem e onde?".
- Teste de rótulos da nav e das seções, antes de mexer na ordem da IA.

### Adições: imagens e interação

**Severidade 3**

- Trocar o collage decorativo por fotos que informam: sessão real, retiro (espaço, hospedagem, refeições), quem conduz e rostos dos depoentes.
- CTA do hero para a oferta; CTA por card com pré-seleção do serviço.
- Desenhar e verificar os estados do formulário (enviando, erro de campo, erro de envio, sucesso).

**Severidade 2**

- Fotos que remetam a Sedona e mostrem breathwork de fato; corrigir os alt texts para descrever o que se vê.
- Scrim atrás do texto do hero e medição de contraste.
- Imagens otimizadas (WebP/AVIF, `srcset`, `aspect-ratio`, `fetchpriority` no hero).
- Estado ativo na nav, header sólido ao rolar, foco visível e navegação por teclado.
- Validação ao sair do campo e substituição do modal de aviso por uma faixa.

**Severidade 1**

- Color grading unificado nas fotos, recorte do hero, conferência da imagem de compartilhamento (OG).

**Oportunidade**

- Respiração guiada de 1 minuto como clímax da página, validada com quem conduz as sessões.
