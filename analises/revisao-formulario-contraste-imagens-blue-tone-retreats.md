# Revisão da seção de contato, contraste e imagens — Blue Tone Retreats

**Base:** screenshot desktop enviado (613 × 2048 px)  
**Objetivo:** substituir a seção atual de formulário, revisar a paleta e orientar a troca de imagens.

> **Limite técnico:** as cores abaixo foram estimadas por amostragem do screenshot comprimido. As razões de contraste são cálculos entre essas aproximações, não uma medição do CSS real. Antes de publicar, conferir os valores finais diretamente no projeto e testar os estados de hover, foco, erro e desabilitado.

---

## 1. Substituição da seção de formulário

### Conceito: Find Your Practice

Substituir a seção atual — formulário tradicional com nome, e-mail, telefone, serviço, mensagem e checkbox — por uma experiência curta de seleção em duas etapas.

A intenção é transformar o primeiro contato em uma orientação simples. Primeiro, a pessoa indica qual experiência procura. Depois, informa como pode ser contatada.

### Copy sugerida (em inglês)

**Eyebrow**  
YOUR NEXT STEP

**Título**  
Find the experience that feels right for you.

**Texto de apoio**  
Not sure where to start? Tell us a little about what you're looking for. We'll help you find the right place to begin.

**Etapa 1 — What kind of experience are you looking for?**

Opções em cards selecionáveis:
- **Group sessions** — Practice in a small group.
- **Private sessions** — A session focused on you.
- **Nature retreats** — A longer experience in nature.
- **Online programs** — Practice from anywhere.
- **I'm not sure yet** — Help me choose.

**Etapa 2 — How can we reach you?**
- Name — obrigatório.
- Email address — obrigatório.
- Message — opcional, pode ser omitido na primeira versão.

**CTA**  
Find my experience

**Microcopy**  
No commitment. Just a first conversation.

### Comportamento recomendado

1. A pessoa seleciona uma opção na primeira etapa.
2. O botão “Continue” habilita a segunda etapa.
3. A segunda etapa mostra nome e e-mail.
4. Ao enviar, o sistema registra a opção escolhida junto dos dados.
5. O estado de sucesso explica o próximo passo e o prazo real de retorno.

Se a pessoa chegou por um CTA de um serviço específico, a opção correspondente já deve estar selecionada.

### Estados e acessibilidade

- Opções selecionáveis devem ser controles reais (radio group ou botões com estado selecionado), não apenas cards decorativos.
- Indicar seleção com borda, ícone e texto; não depender somente da cor.
- Mostrar erro junto ao campo e associá-lo com `aria-describedby`.
- Anunciar erro geral e sucesso com `aria-live`.
- Manter os dados preenchidos se houver falha.
- Bloquear envio duplicado.
- Garantir foco visível e operação por teclado.
- Não adicionar checkbox de marketing obrigatório. Se houver consentimento de marketing, deve ser separado e desmarcado por padrão.
- Não prometer retorno em 24 horas sem garantia operacional.

### Composição visual sugerida

- Fundo creme, em vez de repetir uma seção azul longa.
- Coluna esquerda: título, texto de apoio e uma fotografia vertical do espaço ou facilitador.
- Coluna direita: seleção de experiência e dados de contato.
- Cards com fundo branco, borda neutra e estado selecionado em azul/dourado.
- CTA dourado com texto azul-marinho.
- Uma faixa azul-marinho curta abaixo pode trazer e-mail, localização e prazo de resposta.

Essa composição cria uma pausa visual depois dos depoimentos e reduz a sensação de formulário pesado. Se a identidade exigir uma seção azul, manter o formulário em um card creme/branco com texto azul-escuro.

---

## 2. Análise de contraste

### 2.1 Paleta estimada do screenshot

| Cor | Hex aproximado | Uso observado |
|---|---|---|
| Azul-marinho | `#26466E` | Seções de benefícios, contato e footer |
| Creme | `#E8EBD8` | Fundo das seções claras |
| Branco | `#FFFFFF` | Cards e campos |
| Dourado | `#DDA863` | Botões e detalhes |
| Azul-escuro de texto | `#1F2D3D` | Texto principal recomendado |

As amostras do screenshot mostram o azul-marinho próximo de `#26466E` e o creme próximo de `#E8EBD8`. O dourado é aproximado a partir dos botões. A compressão e o overlay das fotografias podem alterar os pixels.

### 2.2 Razões de contraste estimadas

Referência WCAG 2.2 AA:
- Texto comum: pelo menos **4.5:1**.
- Texto grande: pelo menos **3:1**.
- Componentes gráficos e indicadores visuais importantes: pelo menos **3:1** em relação às cores adjacentes.

| Combinação | Razão estimada | Avaliação |
|---|---:|---|
| Azul `#26466E` sobre creme `#E8EBD8` | 7.93:1 | Passa AA e AAA para texto comum |
| Branco sobre azul `#26466E` | 9.62:1 | Passa AA e AAA |
| Dourado `#DDA863` sobre branco | 2.08:1 | Não passa para texto comum nem texto grande |
| Dourado `#DDA863` sobre creme | 1.71:1 | Não passa |
| Azul `#26466E` sobre dourado `#DDA863` | 4.51:1 | Passa AA por margem pequena |
| Azul mais escuro `#243D5C` sobre dourado `#DDA863` | 5.20:1 | Passa AA com margem melhor |
| Azul-escuro `#1F2D3D` sobre creme `#E8EBD8` | 11.53:1 | Passa AA e AAA |
| Azul-claro `#AAB8C7` sobre azul `#26466E` | 4.76:1 | Passa AA para texto comum, se o valor for realmente esse |

### 2.3 O que precisa ser corrigido

**Dourado sobre creme ou branco**  
Não usar o dourado claro como texto de preço, label, descrição ou link em fundo claro. Ele pode continuar em bordas, ícones decorativos e pequenos detalhes, desde que a informação também seja comunicada por forma ou texto com contraste suficiente.

**Texto secundário sobre azul**  
Os textos menores da seção de benefícios parecem claros e finos. Usar branco ou um tom claro que mantenha pelo menos 4.5:1. Não presumir que um azul acinzentado claro passa: medir a cor real.

**Texto nos cards brancos**  
Usar azul-escuro para títulos, descrições, preços e labels. Evitar cinza muito claro e dourado como única forma de destaque.

**Hero sobre fotografia**  
O contraste muda conforme a imagem. Aplicar um overlay/gradiente escuro atrás do conteúdo e testar o ponto mais claro da área onde o texto aparece. Não validar contraste usando apenas uma amostra média da fotografia.

**Botões dourados**  
Usar texto azul-marinho escuro. Evitar texto branco no botão dourado. A combinação estimada `#243D5C` sobre `#DDA863` oferece cerca de 5.20:1.

**Inputs**  
Labels devem permanecer visíveis. Placeholder não substitui label e não deve ser usado como texto principal. Borda e foco precisam ser perceptíveis sobre o fundo do campo.

### 2.4 Tokens recomendados para teste

```css
:root {
  --color-navy: #26466E;
  --color-navy-deep: #243D5C;
  --color-cream: #E8EBD8;
  --color-white: #FFFFFF;
  --color-gold: #DDA863;

  --color-text-on-light: #1F2D3D;
  --color-text-on-dark: #FFFFFF;

  --color-border-light: #C8CCBA;
  --color-focus: #DDA863;
}
```

Esses tokens são uma proposta inicial. O dourado pode funcionar bem como fundo de botão com texto escuro, mas não como texto pequeno sobre superfícies claras. Validar também o indicador de foco, pois contraste de texto e contraste de componente são verificações diferentes.

---

## 3. Lista de possíveis trocas de imagens

A troca deve priorizar imagens que expliquem a experiência real, e não apenas imagens bonitas de natureza. A página precisa mostrar o que a pessoa fará, quem estará presente e onde a experiência acontece.

| Seção atual | Problema da imagem atual | Troca recomendada | Objetivo |
|---|---|---|---|
| Hero | Pessoa de costas diante de montanhas azuladas; transmite contemplação, mas não mostra breathwork nem confirma Sedona | Facilitador conduzindo um pequeno grupo em ambiente natural real de Sedona, com espaço negativo para o texto | Explicar a experiência e reforçar localização |
| Filosofia — imagem vertical | Mulher diante do mar; imagem bonita, mas sem relação evidente com o local informado | Participante em sessão guiada, sentada ou deitada, em ambiente real | Mostrar a prática |
| Filosofia — imagem superior direita | Cena interna que parece alongamento ou yoga | Facilitador orientando respiração de uma pessoa ou pequeno grupo | Diferenciar breathwork de yoga/meditação genérica |
| Filosofia — imagem inferior direita | Pessoa pequena meditando sobre rochas; pouco legível no collage | Fotografia de detalhe da sessão: postura confortável, mãos sobre o abdômen ou facilitador orientando | Aproximar o visitante da experiência |
| Group Sessions | Card sem imagem específica | Pequeno grupo real em círculo ou deitado durante a prática | Comunicar formato coletivo e escala |
| Private Sessions | Card sem imagem específica | Facilitador em atendimento individual, em ambiente tranquilo | Comunicar atenção individual |
| Multi-day Retreats | Card sem imagem específica | Foto do espaço de hospedagem e da paisagem real do retiro | Ajudar a avaliar uma compra de maior valor |
| Online Programs | Card sem imagem específica | Pessoa participando de uma sessão online em notebook/tablet, sem interface fictícia ou marcas falsas | Mostrar como funciona a experiência remota |
| Benefits | Ícones genéricos nos blocos | Manter ícones simples ou usar uma única fotografia contextual; evitar seis imagens decorativas | Não aumentar ruído visual |
| Testimonials | Iniciais em avatares | Retratos reais dos participantes, somente com autorização | Dar rosto e contexto à prova social |
| Contact / Find Your Practice | Gradiente ocupa espaço sem explicar a marca | Retrato do facilitador ou fotografia vertical do espaço real, com luz natural | Humanizar o contato |
| Location / Retreat | Imagens de mar e montanhas genéricas | Paisagem real de Sedona, com formações rochosas vermelhas, se essa for de fato a localização | Criar coerência geográfica |

### 3.1 Prioridade das substituições

**Prioridade alta**
1. Hero.
2. Imagem da seção de filosofia.
3. Imagens dos retiros.
4. Retrato do facilitador.

**Prioridade média**
5. Group Sessions.
6. Private Sessions.
7. Online Programs.
8. Contact.

**Prioridade baixa**
9. Imagens decorativas dos benefícios — podem ser removidas em vez de substituídas.
10. Detalhes adicionais de natureza — usar somente se acrescentarem contexto.

### 3.2 Direção fotográfica

- Preferir fotos reais da marca e dos locais onde as atividades acontecem.
- Se a operação for em Sedona, mostrar a paisagem local; não usar mar como se fosse parte da mesma experiência.
- Mostrar variedade de idade, corpos e perfis de participantes.
- Manter color grading consistente: tons naturais, sombras azuladas discretas e luz quente sem saturação excessiva.
- Evitar fotografias que pareçam yoga se o serviço vendido é breathwork.
- Evitar imagens de banco associadas a depoimentos ou a instalações que não pertencem à marca.
- Obter autorização de uso de imagem das pessoas fotografadas.

### 3.3 Alt text: exemplos

Descrever apenas o que a fotografia realmente mostra. Ajustar depois de selecionar os arquivos:

- `Small group seated in a guided breathing session outdoors.`
- `Breathwork facilitator guiding one participant during a private session.`
- `Retreat accommodation surrounded by the red rock landscape of Sedona.`
- `Participant joining an online breathwork session from home.`

Se a imagem for puramente decorativa e não acrescentar informação, usar `alt=""`.

---

## 4. Decisão recomendada

1. Substituir o formulário atual pelo fluxo curto **Find Your Practice**, em duas etapas.
2. Usar fundo creme com card branco e CTA dourado com texto azul-marinho.
3. Reservar o dourado para ação, bordas e detalhes — não para textos pequenos sobre branco/creme.
4. Priorizar fotos reais de breathwork, facilitador e retiro antes de adicionar imagens decorativas.
5. Manter a fotografia de Sedona somente se corresponder ao local real da experiência.
6. Conferir os valores finais no CSS e medir o contraste novamente após a implementação.

**Resultado esperado:** uma seção de contato menos burocrática, uma paleta mais legível e imagens que vendem a experiência real em vez de apenas reforçar uma estética genérica de wellness.
