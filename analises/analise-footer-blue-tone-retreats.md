# Análise UX/UI — Footer | Blue Tone Retreats

**Perspectiva:** Design Sênior / UX/UI  
**Base:** screenshot enviado, 1534 × 556 px  
**Escopo:** composição, hierarquia, conteúdo, navegação, acessibilidade e recomendações de redesign.

> Esta avaliação é visual. Links, estados de interação, responsividade, leitores de tela e destinos reais precisam ser testados no projeto.

---

## 1. Diagnóstico geral

O footer tem uma boa base visual. A composição em azul-marinho, o logotipo serifado, os ícones sociais circulares e a divisão em três colunas mantêm a identidade visual do restante do site.

Porém, ele ainda parece mais um rodapé institucional de template do que o encerramento de uma experiência premium de wellness.

O principal problema está na distribuição da informação: existe bastante espaço disponível, mas faltam informações importantes para o visitante. O footer apresenta a marca e links de navegação, porém não facilita o acesso a contato, localização, políticas e informações práticas.

### Pontos positivos

- Paleta consistente com o restante do site.
- Boa separação entre conteúdo principal e área inferior.
- Logotipo e assinatura reforçam a identidade.
- Ícones sociais possuem boa presença visual.
- O divisor horizontal organiza a transição para o rodapé inferior.
- A descrição da marca explica rapidamente o serviço e a localização.

### Principais oportunidades

1. Reorganizar o espaço entre as três colunas.
2. Substituir links ambíguos por rótulos objetivos.
3. Adicionar contato e informações práticas.
4. Reduzir a repetição da assinatura “BE MORE YOU”.
5. Melhorar o contraste de textos secundários e elementos interativos.
6. Dar ao aviso de demonstração uma posição mais coerente.
7. Definir uma versão mobile intencional, em vez de apenas empilhar colunas.

---

## 2. Análise por elemento

### 2.1 Identidade da marca

O logo está bem posicionado e o símbolo dourado cria um ponto de reconhecimento. A descrição abaixo é objetiva:

> Guided breathwork sessions and retreats in Sedona, Arizona. Small groups, private coaching, and online programs.

Ela comunica serviço, localização e formatos oferecidos. É uma boa decisão manter uma descrição curta no footer.

O problema está na assinatura **“BE MORE YOU”**. Ela repete uma mensagem já utilizada no hero e não acrescenta informação nova no encerramento da página.

**Recomendação:** substituir por uma frase de fechamento mais conectada ao propósito da marca, por exemplo:

*Make space to breathe. Make time for yourself.*

A frase é uma proposta de direção, não uma informação factual sobre o serviço.

### 2.2 Quick Links

A coluna tem hierarquia simples, mas os links apresentam problemas de nomenclatura:

- **Your Session:** ambíguo. Não fica claro se leva aos serviços, à reserva ou ao formulário.
- **Benefits:** compreensível, mas genérico.
- **Practices:** não deixa claro o conteúdo de destino.
- **Stories:** funciona, mas “Participant Stories” seria mais contextualizado.
- **Contact:** direto e adequado.

Os rótulos devem corresponder aos títulos ou às intenções das seções da página. Isso reduz a distância entre o que o usuário espera encontrar e o que realmente encontra.

**Nomenclatura recomendada:**

- Our Approach
- Experiences
- Benefits
- Participant Stories
- Contact

Se a seção “Our Approach” não existir na versão final, não criar um link para uma âncora inexistente. Os links devem corresponder à arquitetura de informação publicada.

### 2.3 Redes sociais

A disposição horizontal funciona bem e os círculos criam uma área de interação visualmente organizada.

**O que melhorar:**

- Incluir nomes acessíveis para cada link, mesmo que visualmente apareçam apenas ícones.
- Implementar estados de hover, active e focus-visible.
- Confirmar que os links levam aos perfis reais.
- Garantir tamanho de alvo adequado para toque.
- Verificar o contraste dos ícones com o círculo e do círculo com o fundo.

Os ícones podem continuar circulares. Não há necessidade de adicionar nomes extensos visualmente ao lado de cada um.

### 2.4 Área inferior

A divisão com uma linha fina funciona, mas a organização inferior pode melhorar.

Atualmente:
- Copyright à esquerda.
- Link “Showcase” à direita.
- Aviso de demonstração centralizado em uma linha separada.

O aviso de demonstração chama atenção por estar isolado e deslocado em relação à estrutura legal. Como é um projeto de portfólio, faz sentido mantê-lo, mas ele deve parecer uma nota de contexto da demonstração, não um elemento legal ou parte da marca.

**Recomendação:**
- Primeira linha inferior: copyright à esquerda e link de retorno ao showcase à direita.
- Segunda linha: aviso de demonstração em texto menor, alinhado ao centro ou à esquerda, com largura controlada.
- Em uma versão funcional, acrescentar Privacy Policy e Terms, se essas páginas realmente existirem.

O texto “This page is a demo template (mockup). It is not functional and is not associated with any real service.” é importante para evitar confusão sobre a natureza do projeto. Não remover enquanto a página continuar sendo uma demonstração.

---

## 3. Layout e distribuição

### O que a captura mostra

- O conteúdo ocupa aproximadamente 83% da largura total.
- A primeira coluna é mais larga e contém marca e descrição.
- A segunda coluna concentra os links.
- A terceira coluna contém apenas redes sociais.
- Há bastante espaço vertical entre os links.
- A região inferior possui uma linha divisória e duas áreas de informação.

### Problemas de composição

**Coluna social subutilizada:** há espaço horizontal e vertical suficiente para acrescentar informações úteis. Atualmente, a coluna contém apenas três ícones.

**Distribuição vertical dos links:** o espaçamento é generoso, mas os links ficam muito afastados uns dos outros. O conjunto perde unidade e aumenta a altura do footer sem necessidade.

**Falta de uma área de contato:** o footer não exibe e-mail, telefone ou endereço/localização como itens de contato. A localização aparece somente na descrição institucional. Para um serviço local, isso é uma oportunidade perdida.

**Ritmo da área inferior:** o aviso de demonstração parece desconectado do copyright e do link Showcase.

### Distribuição recomendada

Usar quatro áreas, sem necessariamente criar quatro colunas de mesma largura:

| Área | Conteúdo |
|---|---|
| Brand | Logo, descrição curta e assinatura |
| Explore | Links de navegação |
| Your Experience | E-mail, localização e contato |
| Follow Us | Redes sociais |

A coluna “Your Experience” pode ser chamada de “Get in Touch” se o conteúdo for apenas contato.

A distribuição deve preservar a primeira coluna como a mais larga e evitar que as redes sociais fiquem isoladas em um grande espaço vazio.

---

## 4. Contraste e acessibilidade visual

### 4.1 Cor de fundo

A cor de fundo visualmente identificada é próxima de `#26466E` (RGB 38, 70, 110). É um azul-marinho adequado para a identidade e oferece boa base para textos claros.

### 4.2 Cores amostradas e estimadas

| Elemento | Cor aproximada | Observação |
|---|---|---|
| Fundo principal | `#26466E` | Azul-marinho |
| Texto claro | `#FFFFFF` | Branco |
| Texto secundário | `#AEC0D3` | Azul acinzentado claro, aproximação |
| Dourado do símbolo | `#C2AA87` | Amostra aproximada do dourado |
| Linha divisória | `#4A6B90` | Azul mais claro, aproximação |
| Círculos sociais | `#5F698E` | Amostra aproximada, afetada por antialiasing/compressão |

As cores de texto e elementos pequenos foram aproximadas a partir da captura. Para uma avaliação definitiva, medir os valores exatos no CSS e nos pixels centrais dos elementos.

### 4.3 Razões de contraste calculadas

Referência WCAG 2.2 AA:
- Texto comum: mínimo de **4.5:1**.
- Texto grande: mínimo de **3:1**.
- Componentes gráficos e indicadores essenciais: mínimo de **3:1** em relação às cores adjacentes.

| Combinação estimada | Contraste | Resultado |
|---|---:|---|
| Branco `#FFFFFF` sobre azul `#26466E` | 9.62:1 | Passa AA e AAA |
| Azul-claro `#AEC0D3` sobre azul `#26466E` | 5.17:1 | Passa AA |
| Dourado `#C2AA87` sobre azul `#26466E` | 4.30:1 | Não passa AA para texto comum; passa para texto grande |
| Dourado `#C2AA87` sobre branco `#FFFFFF` | 2.24:1 | Não passa |
| Linha `#4A6B90` sobre azul `#26466E` | 1.74:1 | Contraste baixo para componente essencial |

**Interpretação:**

- O texto branco sobre o azul está excelente.
- Um texto secundário próximo de `#AEC0D3` pode funcionar bem, desde que o CSS use realmente esse valor.
- O dourado do logo é aceitável como detalhe gráfico, mas não deve ser usado em textos pequenos ou links essenciais.
- A linha divisória pode continuar discreta se for apenas decorativa. Se for necessária para identificar uma área ou estado, aumentar o contraste.
- O fundo dos círculos sociais deve ser avaliado junto com os ícones, não apenas isoladamente.

### 4.4 Recomendações de contraste

- Manter títulos e textos principais em branco.
- Usar `#AEC0D3` ou outra cor validada para textos secundários.
- Reservar o dourado para símbolo, pequenos detalhes e decoração.
- Para links dourados, testar uma tonalidade mais clara que atinja 4.5:1 sobre o azul, ou usar branco/azul-claro para os links.
- Não reduzir opacidade de textos para criar hierarquia sem medir o resultado.
- Criar um estado de foco bem visível e independente do hover.

### 4.5 Tokens sugeridos

```css
:root {
  --footer-bg: #26466E;
  --footer-text: #FFFFFF;
  --footer-text-muted: #AEC0D3;
  --footer-accent: #C2AA87;
  --footer-divider: #4A6B90;

  --footer-link-hover: #FFFFFF;
  --footer-focus: #FFFFFF;
}
```

Os tokens são uma proposta inicial. O dourado não deve ser usado como cor de texto pequeno sobre o fundo azul sem novo teste de contraste.

---

## 5. Copywriting recomendado

### Brand

**Blue Tone Retreats**

Guided breathwork sessions and retreats in Sedona, Arizona.  
Small groups, private sessions, and online programs.

*Make space to breathe. Make time for yourself.*

A descrição mantém o serviço e a localização em destaque. “Private sessions” é mais consistente com a nomenclatura dos cards do que “private coaching”, a menos que coaching seja realmente o serviço oferecido.

### Explore

- Our Approach
- Experiences
- Benefits
- Participant Stories
- Contact

### Get in Touch

- Sedona, Arizona
- Email: endereço real da marca
- Phone: telefone real da marca, se houver atendimento telefônico

Não publicar dados fictícios ou placeholders como se fossem contatos reais.

### Follow Us

Instagram · Facebook · YouTube

Os nomes podem ficar apenas nos atributos acessíveis dos links se a opção visual continuar sendo somente ícones.

### Bottom bar

`© 2026 Blue Tone Retreats. All rights reserved.`

`Privacy Policy` · `Terms` · `← Back to Showcase`

Só incluir links de políticas se as páginas existirem. “Back to Showcase” é mais explícito do que apenas “Showcase”, mas pode continuar sendo “Showcase” se o contexto visual já deixar claro o destino.

### Demo notice

`Demo concept only. This page is a non-functional portfolio mockup and is not affiliated with a real service.`

Essa versão é mais concisa. Usar apenas se continuar sendo verdade sobre a página.

---

## 6. Interações e comportamento

| Elemento | Comportamento esperado |
|---|---|
| Logo | Leva ao início da página |
| Links de navegação | Rolam até a seção correta |
| Social links | Abrem o perfil correto |
| Hover dos links | Mudança perceptível, sem depender apenas de cor |
| Focus-visible | Contorno claro e visível |
| Showcase | Abre a página do portfólio |
| Privacy Policy / Terms | Abrem páginas existentes |
| Mobile | Colunas reorganizadas com ordem de leitura lógica |

### Acessibilidade técnica

- Usar `<footer>` para o rodapé global.
- Agrupar links de navegação em `<nav aria-label="Footer">`.
- Para cada rede social, usar um nome acessível, por exemplo `aria-label="Instagram"`.
- Garantir foco por teclado.
- Não usar ícones como único conteúdo sem nome acessível.
- Manter os alvos de toque confortáveis, idealmente próximos de 44 × 44 px.
- Evitar que o foco fique escondido por overflow.
- Garantir que o contraste dos estados hover e focus também seja suficiente.

---

## 7. Responsividade

A captura fornecida é desktop. O comportamento em telas menores precisa ser testado no navegador.

### Tablet

- Reduzir o espaço entre colunas.
- Manter a marca em uma área maior.
- Posicionar links e redes sociais lado a lado, se houver largura suficiente.
- Evitar que a coluna social fique isolada.

### Mobile

Ordem recomendada:
1. Logo e descrição.
2. Links de navegação.
3. Contato/localização.
4. Redes sociais.
5. Linha divisória.
6. Copyright, políticas e Showcase.
7. Aviso de demonstração.

No mobile, os links podem ser organizados em duas colunas se a largura permitir. Se ficarem em uma coluna, usar espaçamento consistente e menor que o desktop.

Evitar:
- textos excessivamente pequenos;
- ícones sociais muito próximos;
- aviso de demonstração com linhas muito longas;
- colunas com alinhamentos inconsistentes;
- grandes espaços vazios causados por alturas fixas.

---

## 8. Redesign recomendado

### Estrutura final

**Coluna 1 — Brand**
- Logo
- Descrição em duas linhas
- Assinatura curta

**Coluna 2 — Explore**
- Our Approach
- Experiences
- Benefits
- Participant Stories
- Contact

**Coluna 3 — Get in Touch**
- Sedona, Arizona
- E-mail
- Telefone, se real

**Coluna 4 — Follow Us**
- Instagram
- Facebook
- YouTube

**Barra inferior**
- Copyright
- Privacy Policy
- Terms
- Back to Showcase

**Aviso de demonstração**
- Faixa ou linha separada, com tipografia discreta, mas legível.

### O que preservar

- Azul-marinho como fundo.
- Logotipo e símbolo.
- Ícones sociais circulares.
- Linha divisória.
- Layout limpo e sem excesso de decoração.

### O que mudar

- Eliminar repetição de “BE MORE YOU”.
- Substituir “Your Session”.
- Adicionar contato e localização como itens próprios.
- Aproximar os links verticalmente.
- Reorganizar o aviso de demonstração.
- Criar uma barra inferior mais completa.
- Revisar contraste de dourado e linha divisória.

---

## 9. Priorização

| Prioridade | Ajuste | Motivo |
|---|---|---|
| P0 | Garantir nomes acessíveis para ícones sociais e foco visível | Acessibilidade e navegação por teclado |
| P1 | Adicionar contato real e localização | Confiança e utilidade |
| P1 | Renomear “Your Session” | Clareza de navegação |
| P1 | Corrigir links e destinos | Evitar navegação quebrada |
| P1 | Revisar contraste dos links dourados e linha | Legibilidade |
| P2 | Reduzir espaçamento vertical dos links | Melhorar ritmo e densidade |
| P2 | Reorganizar área inferior | Hierarquia e consistência |
| P2 | Substituir assinatura repetida | Evitar redundância de copy |
| P2 | Criar layout mobile específico | Melhorar uso em telas pequenas |
| P3 | Refinar hover e microinterações | Acabamento visual |

---

## 10. Veredito final

O footer já tem uma identidade visual consistente e não precisa de uma reformulação radical. O que falta é intenção na organização do conteúdo.

Hoje, a área é visualmente limpa, mas pouco funcional. A coluna de redes sociais está subutilizada, os links têm nomenclatura inconsistente e faltam formas diretas de contato.

**Minha recomendação é manter o estilo visual e redesenhar a arquitetura do footer.** Adicionar uma coluna de contato, tornar os links mais objetivos, reduzir espaços desnecessários e organizar melhor a área inferior dará mais maturidade ao projeto sem comprometer a estética minimalista.

O footer deve fechar a experiência com a mesma clareza que a página precisa transmitir no restante da navegação.
