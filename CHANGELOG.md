# Histórico de versões

## 1.14.26 — Rodapé de Condições, Armas e Armaduras e compêndio de Condições

- **Rodapé da aba Atributos e Habilidades em 3 colunas:** os quadros **Condições**, **Armas** (equipadas) e **Armaduras** (equipadas, com o selo **Total** no cabeçalho) passam a aparecer lado a lado abaixo das Habilidades em todas as fichas do módulo.
- **Ações rápidas na aba principal:** armas equipadas mostram miniatura com indicador de rolagem de ataque, pílula clicável do slot (`Mão esq.`, `Mão dir.`, `Ambas`) e bônus de dano; armaduras mostram miniatura, slot (`Corporal`, `Interna`) e proteção efetiva; ambos contam com botões de chat e edição e atualizam automaticamente ao equipar, desequipar, quebrar ou reparar.
- **Compêndio Condições:** novo compêndio com 47 itens em português distribuídos em 6 pastas (*Debilitação*, *Ferimentos Incapacitantes*, *Frenesi*, *Compulsões*, *Perigos ao Sangue* e *Poderes e Equipamentos*), com textos conferidos pelo Manual Básico, Companion e Guia do Jogador, bônus mecânicos do sistema e integração direta na lupa de Condições e na criação automática de Debilitações.

## 1.14.25 — Quadro de Perdição e Compulsão compacto

- **Compactação do quadro no cabeçalho:** `.cs-bane-compulsion` deixa de usar largura fixa de `260 px` e passa a ajustar ao conteúdo (`width: fit-content; max-width: 270 px`) com preenchimento interno reduzido (`3 px 8 px`), rótulos em `10 px`, valores e seletor em `11 px` e alinhamento vertical centralizado em `.cs-header-topright`.
- **Linha única sem quebra apertada:** o nome da Perdição do Clã (como `Perspectiva Fraturada` ou `Características Bestiais`) permanece em uma única linha com reticências apenas se exceder o limite, enquanto o seletor de Compulsão usa `min-width: 112 px` e `text-overflow: ellipsis` para manter o quadro compacto sem comprimir o texto nem deslocar o cabeçalho.

## 1.14.24 — Atributos e Habilidades sem cabeçalhos de coluna

- **Remoção dos títulos de coluna:** removidos os rótulos "Físicos", "Sociais" e "Mentais" acima das colunas de Atributos e de Habilidades em todos os tipos de ficha.
- **Formatação e enquadramento:** o título **Habilidades** passa a usar o mesmo estilo com adornos (`✦ ... ✦`) de Atributos e Condições, a borda oculta de `.stats-container` foi zerada para alinhar as 3 colunas às linhas divisórias e o espaçamento vertical entre os blocos e títulos ficou uniforme (`20 px` entre seções, `10 px` abaixo dos títulos).

## 1.14.23 — Sem Rolagens Personalizadas

- **Seção removida:** a aba Atributos e Habilidades não tem mais a seção "Rolagens Personalizadas" (com o "+" e a lupa) em nenhum tipo de ficha. Ela só guardava paradas de dados prontas, o que a rolagem normal da ficha já faz. Rolagens que já existam numa ficha continuam guardadas, apenas deixam de aparecer.

## 1.14.22 — Campo de dinheiro inteiro

- **Dinheiro sem corte:** o campo Dinheiro em Mãos, na aba Equipamento, cortava valores a partir de 5 dígitos (50000 aparecia como "5000"). Agora o campo ocupa a largura do quadro e o valor fica alinhado à esquerda, junto do $.

## 1.14.21 — Dinheiro e XP no cabeçalho

- **Dinheiro e XP à vista:** o cabeçalho das fichas de Vampiro, Carniçal, Mortal, Caçador e Lobisomem mostra, à direita das trilhas, o Dinheiro em Mãos ($ 5.000) e o XP restante/total (XP 35/120). Passar o mouse mostra o que é cada valor. Os valores continuam sendo editados nas abas Equipamento e Experiência.
- **Sem sobreposição:** sem espaço para os dois lado a lado (ficha com trilhas muito longas ou valores muito altos), o XP desce para baixo do dinheiro; numa janela mais estreita que o padrão, os dois passam para uma linha própria. Conferido com 28 combinações de valores em 11 fichas de teste, inclusive a ficha máxima.

## 1.14.20 — Quadros de Vantagens e Defeitos independentes

- **Cada quadro com a própria altura:** Qualidades, Defeitos, Antecedentes e Favores viraram quadros separados, com borda própria. Um quadro vazio fica recolhido em "Nenhum item." em vez de esticar até a altura do maior.
- **Nomes sem quebra no meio da palavra:** nomes longos (Fome de Conhecimento, Aliados (Confiabilidade)) quebram só entre palavras. Numa janela mais estreita que o padrão, os quadros passam para 3 colunas em vez de espremer os nomes.

## 1.14.19 — Ficha mais estreita

- **Ficha mais junta:** as fichas de Vampiro, Carniçal e Mortal abrem com 1100 px de largura em vez de 1400. A caixa da Perdição e os botões de Checagem de Sangue e Frenesi continuam na borda direita, agora mais perto das trilhas do cabeçalho, e as colunas de Atributos e Habilidades ficam menos espalhadas. A janela continua podendo ser esticada.

## 1.14.18 — Aba Equipamento reorganizada

- **Sem o botão "Abrir compêndio":** a aba Equipamento não tem mais o botão no topo. Itens continuam sendo criados pelo "+" de cada tipo ou arrastados do compêndio.
- **Quadros por tipo:** Armadura, Arma e Equipamento viraram quadros no mesmo estilo de Disciplinas, com cabeçalho escuro, contador de itens e "+" à direita. Os itens ficam em linhas separadas por divisória, e um tipo sem itens mostra "Nenhum item.".
- **Barra lateral:** Dinheiro em Mãos e Notas de Equipamento usam o mesmo enquadramento, sem a moldura extra que havia nas notas.

## 1.14.17 — Alvos certos nas automações e módulo mais leve

- **Dano e condições no token certo:** as automações de ataque com arma, resistência a Disciplinas e Proteções identificavam o alvo só pelo ator. Num token não vinculado (o caso comum de antagonista arrastado do compêndio), as condições (Em Chamas, Estacado etc.) iam para o ator da barra lateral, e os botões de dano podiam pegar outro token do mesmo ator. Agora o alvo é o token atingido. Cartões antigos no chat continuam funcionando.
- **Sem condições duplicadas com dois Mestres:** com Mestre e Assistente conectados, os dois criavam a mesma condição (Debilitada, Frenesi, poderes passivos). Agora só o Mestre ativo faz isso.
- **Tradução:** a dica do botão de suspender condição aparecia em inglês; agora diz "Suspender/Reativar Condição".
- **Módulo mais leve:** as fotos de equipamento foram reduzidas para 512 px e as 37 que nenhum item usava foram removidas. A pasta de imagens caiu de 26,6 MB para 200 KB.
- **Menos carga no compêndio:** recarregar carregador e escolher clã ou tipo de predador leem só o tipo de item necessário, não o compêndio inteiro.

## 1.14.16 — Checagem de Sangue na linha do poder

- **Checagem de Sangue ao lado do nome:** poderes sem parada de dados que custam sangue (como Favor do Domitor) ganham uma gota vermelha na coluna de rolagem, à esquerda do nome. O clique faz a Checagem de Sangue, igual ao botão dentro da descrição.
- **Poderes automatizados acessíveis pela ficha:** Tenacidade e Poderio mostram a gota (faz a Checagem e aplica o efeito na cena), e Amedrontar e Olhos da Besta mostram um botão de ligar e desligar. Antes eles ficavam sem botão na tabela de Disciplinas.
- Poderes passivos ou gratuitos sem teste (como Resiliência, Mente Inescrutável e Racionalizar) continuam sem botão.

## 1.14.15 — Rolagens dos poderes e regras das Proteções

- **Cabeçalho das Disciplinas:** saíram os botões de rolagem da Disciplina e "Mostrar no chat"; fica só o "+" para criar poder (e a lixeira quando a Disciplina não tem poderes).
- **Rolagem na linha do poder:** o dado fica numa coluna fixa à esquerda do nome. Aparece só nos poderes que têm rolagem, e o espaço reservado mantém os nomes alinhados.
- **Paradas que faltavam:** 17 poderes pedem rolagem de quem os usa, mas vinham sem parada e por isso sem o dado: Conector, Lista de Amigos, Rumor, Mandagloire, Hieros Gamos Profano, Personalidade Tóxica, Amaranto Florido, Comando do Mensageiro, Feras Tenazes, Dementação, Diretriz Submersa, Desaparecer, Disfarce do Impostor, Servo das Sombras e os Rituais Verdade do Sangue, O Chamado de Dagon e Andarilho do Fogo. As paradas seguem o texto de cada poder. Ao abrir o mundo, o Mestre preenche essas paradas no compêndio e nas fichas (só onde a parada está vazia).
- **Proteções e Círculos de Proteção:** os oito Rituais só remetiam às "regras padrão" do Manual Básico (p. 275). Agora o texto de cada um traz essas regras (rolagem, dano, como tocar de novo, Círculos com três Checagens, duração e disputa contra a Força de Vontade). Corrigido também o fim cortado dos ingredientes do Círculo de Proteção contra Cainitas. As cópias já nas fichas recebem o texto novo ao abrir o mundo.
- Revisão completa: as 82 paradas já cadastradas no compêndio conferem com o texto dos poderes.

## 1.14.14 — Rolagem de Rituais e revisão de rolagens

- **Rituais com rolagem:** os Rituais de Feitiçaria de Sangue sem parada própria ganham o dado de rolagem: Inteligência + Feitiçaria de Sangue com Dificuldade = nível do Ritual + 1 (Manual Básico, p. 275). Quando o item não informa custo, a ficha mostra "Uma Checagem de Sangue" e o botão de Checagem, como manda a regra geral dos Rituais.
- **Rituais no grupo certo:** "Despertar com o Frescor do Anoitecer" (nível 1) e "Círculo de Proteção contra Carniçais" (nível 2) estavam cadastrados como poderes comuns de Feitiçaria de Sangue. Ao abrir o mundo, o Mestre corrige automaticamente esses itens nas fichas e no compêndio do módulo.
- **Vantagens e Defeitos:** saíram os números ao lado dos títulos das colunas, e os itens voltam a ocupar uma linha só quando há espaço.
- **Disciplinas:** colunas um pouco mais largas, para o cabeçalho de "Feitiçaria de Sangue" não cortar os botões; bolinhas centralizadas na linha.
- Revisão: as paradas de dados dos poderes de Disciplina conferem com o Manual Básico, e Méritos, Defeitos, Antecedentes e Favores não têm rolagem própria.

## 1.14.13 — Cabeçalho da ficha mais compacto

- **Trilhas do cabeçalho juntas:** Vitalidade, Humanidade, Potência do Sangue, Força de Vontade, Fome e Ressonância deixam de ocupar um terço da largura cada; as colunas ficam do tamanho das trilhas e alinhadas entre as duas linhas. Cada trilha fica numa linha só, então até Vitalidade 13 (Vigor 5 + 3 + Fortitude 5 com Resiliência) cabe sem quebrar.
- **Retrato menor (52 px em vez de 76 px)** e **botões Checagem de Sangue e Testar Frenesi menores (60 px em vez de 80 px)**; a caixa da Perdição e Compulsão e as margens do cabeçalho ficaram mais justas. O cabeçalho do Vampiro caiu de 135 px para 110 px de altura.
- Vale para todas as fichas do módulo (Vampiro, Carniçal, Mortal, Caçador e Lobisomem). Com tudo no máximo, a ficha precisa de cerca de 950 px de largura para as trilhas não serem cortadas; ela abre com 1400 px.

## 1.14.12 — Disciplinas em tabela

- **Disciplinas em tabela:** cada Disciplina vira uma coluna com moldura, lado a lado, no mesmo estilo de Vantagens e Defeitos. O cabeçalho tem o nome, as bolinhas e os botões (criar poder, rolar, chat) sempre visíveis; cada poder ocupa uma linha com o nível, o nome, o custo logo abaixo e os ícones à direita. Clicar no poder continua abrindo a descrição.
- Saíram os botões "Adicionar Disciplina" e "Abrir compêndio". Para uma Disciplina aparecer na ficha, arraste um poder dela do compêndio.
- **Vantagens e Defeitos em ficha estreita:** a tabela passa para 2 colunas (ou 1, em janelas muito estreitas) e os nomes não ficam mais espremidos letra por letra.
- Vale para todas as fichas do módulo que têm essas abas.

## 1.14.11 — Vantagens e Defeitos em tabela

- **Vantagens e Defeitos em tabela:** Qualidades, Defeitos, Antecedentes e Favores ficam numa tabela com moldura e divisórias entre as colunas. Cada coluna tem cabeçalho com o número de itens e o botão "+", e cada item ocupa uma linha separada (nome à esquerda; bolinhas e ícones à direita). Coluna vazia mostra "Nenhum item.".
- Clicar no nome continua abrindo a descrição do item.
- Saiu o botão "Abrir compêndio" desta aba; o compêndio continua acessível pela barra lateral do Foundry.
- Vale para todas as fichas do módulo.

## 1.14.10 — Revisão de espaçamentos da ficha

- **Atributos e Habilidades:** o mesmo espaço antes de cada bloco (Atributos, Habilidades, Condições, Rolagens Personalizadas) e entre cada título e o seu conteúdo. Os botões de busca e "+" de Condições e de Rolagens Personalizadas viraram botões maiores, separados entre si e da lista.
- **Vantagens e Defeitos:** o nome ocupa a primeira linha do cartão inteira, sem cortes ("Segredo S..."), e as bolinhas e os ícones ficam na segunda linha, sem quebrar.
- **Notas:** os quadros de Notas Públicas e Privadas ocupam a altura toda da aba, em vez de uma caixa pequena com rolagem.
- Vale para todas as fichas do módulo.

## 1.14.9 — Atributos e Habilidades alinhados

- **Atributos e Habilidades alinhados:** os quadros de Físicos, Sociais e Mentais agora têm a mesma largura e ficam exatamente sob os seus títulos. As colunas de Atributos e de Habilidades também ficam alinhadas entre si (antes cada coluna tinha a largura do nome mais longo, e títulos e quadros ficavam deslocados).
- Vale para todas as fichas do módulo.

## 1.14.8 — Editar Habilidade com o clique direito

- **Habilidades sem o botão de lápis:** a edição (especializações e descrição) agora abre com o **clique direito no nome da Habilidade**. Cada Habilidade passa a ocupar uma linha só, como os Atributos, e a aba fica mais compacta.
- O clique esquerdo no nome continua rolando a Habilidade, e o clique direito nas bolinhas continua removendo 1 ponto.
- O quadro da Habilidade (ao passar o mouse) mostra a dica do clique direito para quem pode editar a ficha.
- Vale para todas as fichas do módulo.

## 1.14.7 — Quadros do cabeçalho revisados pelo livro

- **Quadros novos em Vitalidade e Força de Vontade**, no cabeçalho de todas as fichas do módulo, com a regra de cada trilha (Manual Básico, p. 126–127 e 157–158): de onde vem o valor, como o dano é marcado, o que acontece com a trilha cheia e, na Força de Vontade, para que serve gastar pontos. A dica de clique (+1/−1 caixa) foi para dentro do quadro.
- **Quadros revisados com base no Manual Básico:**
  - **Humanidade:** as Máculas vêm de violar as Convicções da crônica (o texto antigo dizia que Humanidade baixa aumentava esse risco); teste de Remorso no fim da sessão; 1/3 da Humanidade somado à Força de Vontade ao resistir a frenesi; o que a Humanidade alta permite. Corrigidos também os quadros do Carniçal e do Mortal.
  - **Potência do Sangue:** o que melhora (Surto de Sangue, cura, dados em Disciplinas, repetir Checagens) e o preço (Gravidade da Perdição e alimentação que sacia menos Fome; sangue animal e de bolsa deixam de bastar).
  - **Fome:** dados de Fome, Crítico Bagunçado e Falha Bestial, Checagem de Sangue que falha, e a regra da Fome 5 (frenesi de fome com Dificuldade 4 se for forçado a fazer uma Checagem).
  - **Ressonância do Sangue:** os quatro temperamentos e o efeito das intensidades Efêmera, Intensa e Aguda (Discrasia).

## 1.14.6 — Descrições sem aviso de automação e ficha sem faixa de tipo

- **Removida a frase "Gerenciado automaticamente por vtm5e-automation."** do início das descrições que a automação cria (Mente Inescrutável, Resiliência e outros poderes automatizados, munição retirada e frenesi). As condições que já estão nas fichas são limpas sozinhas quando o Mestre carrega o mundo, inclusive as de tokens não vinculados nas cenas.
- **Escondida a faixa com o tipo de ficha** (Vampiro, Carniçal, Mortal, Caçador, Lobisomem) no rodapé das fichas do módulo, que só ocupava espaço.

## 1.14.5 — Condições: informações no nome

- **Clicar no nome de uma Condição abre um quadro com as informações dela** (ícone, nome e descrição), logo abaixo do nome. Fecha no X, com Esc, clicando fora, clicando no nome de novo ou fechando a ficha. Condições suprimidas mostram o aviso de que estão sem efeito.
- **Clicar no ícone continua mandando a condição para o chat**, como antes.
- **Linha da Condição reorganizada:** o nome fica a 10 px do ícone, em negrito, e fica vermelho ao passar o mouse; editar e excluir ficam no canto direito, e não mais no meio da linha. Condições suprimidas aparecem em cinza e riscadas.

## 1.14.4 — Linha do clã de volta ao lugar

- **Corrigida a linha vermelha abaixo do nome (Clã • Predador, Mestre do Carniçal) saindo do lugar na 1.14.3.** Ela herdava o alinhamento centralizado do wod5e e, com o nome em uma linha só, ia parar no meio ou na ponta direita do cabeçalho. Agora volta a começar alinhada ao nome, logo abaixo dele.

## 1.14.3 — Nome completo no cabeçalho da ficha

- **O nome do personagem não é mais cortado com reticências no cabeçalho da ficha.** O campo ocupa toda a largura livre ao lado do retrato (antes parava em 230 px), diminui a fonte quando o nome é longo e, se ainda não couber, quebra em duas linhas. "Afonso de Alvarenga — Príncipe (Ventrue)" agora aparece inteiro. O ajuste acompanha o redimensionamento da janela, e Enter continua confirmando o nome.
- A linha abaixo do nome (Clã • Predador, Mestre do Carniçal etc.) acompanha a altura do nome.
- O campo Mestre do Carniçal usa o espaço livre em vez de 160 px fixos, então nomes como "Leandro Torres (Nosferatu)" não são mais cortados.
- Vale para todas as fichas do módulo: Vampiro, Mortal, Carniçal, Caçador e Lobisomem.

## 1.14.2 — Condições automáticas sem cópias duplicadas

- **Corrigida a Resiliência (e outras condições automáticas) entrando duas vezes na ficha.** Quando uma mesma mudança disparava duas sincronizações ao mesmo tempo (por exemplo, a criação automática de personagem comprando Fortitude 3 com XP), as duas viam a ficha sem a condição e cada uma criava a sua. Uma Salubri com Vigor 3 e Fortitude 3 ficava com Vitalidade 11 em vez de 9. Agora as chamadas para a mesma condição do mesmo personagem esperam uma pela outra.
- Fichas que já têm a condição repetida se corrigem sozinhas: na próxima vez que a condição for aplicada, as cópias extras são apagadas.

## 1.14.1 — Resumos e Características Fomorianas nos Antagonistas de Lobisomem

- **Os 79 PdNs de Lobisomem ganharam uma frase de apresentação**, marcada como "Resumo do módulo", como os do Caçador. Ela é escrita a partir do texto do livro e diz em uma linha o que é cada espírito, fomor, agente ou criatura; o texto completo continua na página indicada.
- **Quadro "Outras Características Fomorianas" (p. 266–267)** nas notas dos 6 fomori da seção (Brucutu, Retalhador Desfigurado, Homem Oco, Sangue-ruim, Sereia Ecoativista e Gafanhoto Voraz): À Prova de Queimaduras, Arroubo da Morte, Colapso Explosivo, Delírio, Garras, Grito Estridente, Imenso, Incubadora, Marca da Espiral, Ressurreição, Tenacidade, Tentáculos, Troca de Rostos e Vômito Cáustico, conferidos na imagem da página (o OCR lia "temor" no lugar de "fomor").

## 1.14.0 — Antagonistas de Lobisomem: O Apocalipse

- **Nova pasta "Lobisomem: O Apocalipse" no compêndio Antagonistas, com 79 PdNs** do cap. 9 "Aliados e Antagonistas" do Livro Básico de Lobisomem (p. 245–293), conferidos na imagem de cada página:
  - **Espíritos (25):** Asclépida, Furor Mordaz, Gestalt Dissonante, Drattosi, Furmasete, Ooralath, Psicomaquia, Bando Necrófago, Esguio, Haríolo, Buraco Wyrmiano, Nexorreptante, Aranha-do-Padrão, Espírito-Máquina, Espírito de Máquina Pensante, Eco, Inominável, Serpentino, Elemental, Engrete, Espírito-Animal, Filho da Clareira, Luno, Ligerete e Vândalo.
  - **Humanos possuídos, fomori e mortais (34):** Asclépida, Gestalt, Drattosi (Monte de Lixo), Furmasete (Animal possuído), Massa Cendrada (Infeliz), Ooralath (Turba), Psicomaquia, Bando Necrófago (Infeliz), Esguio, Nexorreptante (Trambolho), Brucutu, Retalhador Desfigurado, Homem Oco, Sangue-ruim, Sereia Ecoativista, Gafanhoto Voraz, Capataz de Fazenda Industrial, Integrante da Seleção 23, Diretora Executiva Munroe, Especialista em Contramedidas, Guarda de Segurança da Panorama, Especialista em Caixa Letal e Técnico em Vigilância (IAO), Atirador de Elite do Projeto Crepúsculo, Policial da Ronda, Investigador de Polícia, Policial do Choque, Criminoso, Clero, Vlad Vaporzinho, Conde Orlok, Mago, Fantasma Irrequieto e Feérico Irracional.
  - **Garous (10):** Batedor Sorrateiro, Saqueador de Caerns, Cantor de Nênias (Dançarinos da Espiral Negra), Ragabash Gaiato, Theurge Vingativo, Ahroun Berserk, Philodox que Busca o Caminho, Licantropo Degenerado, Fera Amaldiçoada e Resquício Faminto.
  - **Metamorfos insólitos (2):** Metamorfo Corvo e Metamorfo Aranha.
  - **Animais (8):** Lobo, Ave de Rapina, Cão de Guarda, Cavalo, Grande Felino, Morcego (Grande), Rato e Urso.
- Espíritos usam a ficha de espírito: o **Poder** fica na ficha com o valor mais baixo da faixa do livro (a faixa está nas notas), e as Paradas Excepcionais com número absoluto (Briga 5, Percepção 8 etc.). Os bônus "+N" das Paradas Excepcionais ficam nas notas. Humanos, animais e garous usam a ficha de PdN, com Dificuldade Geral, Paradas de Dados Padrão e Excepcionais, Vitalidade e Força de Vontade. Os Dons ficam nas notas. Os dois vampiros (Vlad Vaporzinho e Conde Orlok) usam a ficha de PdN do tipo Vampiro, como os do Caçador.
- As notas trazem as características de cada bloco (Notas / Outras Características) com as correções do OCR, e a página de origem. As descrições narrativas dos espíritos e dos grupos (p. 245–293) não foram copiadas; as páginas estão na fonte.
- **Números que o OCR tinha errado:** o OCR lia **S** no lugar de **5** em 14 paradas e atributos (ex.: "Mentais S", "Força de Vontade S", "Vitalidade S" e "Vitalidade (Ampliada) S"); lia **l** no lugar de **1** em "Sociais l" (Cão de Guarda e Cão de Ataque); e lia **+S** no bônus máximo do Gafanhoto Voraz (o certo é +5). Os valores conferidos na imagem são os usados. Também "+O" no lugar de "+0" nas notas de dano.
- **Ordem das pastas dos Antagonistas:** o compêndio passa a abrir com as pastas na ordem dos livros (Manual Básico, Guia do Jogador, Lobisomem, Caçador), e não em ordem alfabética. O Foundry guarda o modo de ordenação como preferência de cada usuário; o módulo só define o modo manual se a pessoa ainda não tiver escolhido um, e o botão de ordenar do compêndio continua funcionando.

## 1.13.0 — Antagonistas de Caçador: A Revanche

- **Nova pasta "Caçador: A Revanche" no compêndio Antagonistas, com 33 PdNs** do Livro Básico de Caçador, conferidos na imagem das páginas:
  - **Ameaças Sobrenaturais (cap. 6, p. 169–208):** Efraín, o Vampiro Luminoso; La Celestina, o Manequim Sangrento; Vampiro Hari, Humano Hari e Mastim Caçador; Presa Lascada; Almofadinha (Sharp); Armeria (Derek Kopell); Kieren Gray; os Coiotes de Coyotizán; a Garota Perdida de Little Baguio; a Assombração da Casinha; os Fantasmas do Santan Plaza; Will Foster, o Capitão Ardente; e Johnny Sweets.
  - **Antagonistas das Orgs (cap. 7, p. 268–270):** Operativo da Divisão de Assuntos Especiais, Comando do IAO, Executivo de Aquisição de Ativos da Monster-X, Procurador do Arcanum, Projecionista do Projeto Orfeu, Radical do SOG e Mão de Pântano.
  - **Outros Antagonistas Comuns (p. 271–273):** Investigador de Polícia, Criminoso, Clérigo, Carniçal e 7 animais.
- Ficha de PdN com a **Dificuldade Geral** do livro (Normal / Mais Forte), as Paradas de Dados Padrão e Excepcionais, a Vitalidade e a Força de Vontade. As notas trazem as regras do bloco (Notas/Outras Características, Trunfos), as especializações das Paradas Excepcionais, as características gerais de vampiro e de lobisomem (p. 169 e 179) onde se aplicam, a página e onde ler metas, aparência e ganchos. Uma frase de apresentação, marcada como "Resumo do módulo", abre cada ameaça.
- Lobisomens com duas formas (Presa Lascada e Almofadinha) usam os valores da forma de batalha; os da outra forma ficam nas notas.

## 1.12.5 — Antagonistas do Manual Básico sem retratos

- **Os retratos da 1.12.4 saíram.** Foram reprovados; os 23 PdNs do Manual Básico voltam ao ícone padrão até haver retratos aprovados. Os 5 do Guia do Jogador continuam com os seus.

## 1.12.4 — Retratos dos Antagonistas do Manual Básico

- **Retratos (ficha e token) para os 23 PdNs do Manual Básico** no compêndio Antagonistas, no mesmo estilo pintado dos 5 do Guia do Jogador, em `assets/antagonistas/` (WebP de 512 px). Gerados localmente com Qwen-Image 2512 (Apache 2.0); são imagens feitas para o módulo, não arte dos livros. Os 28 Antagonistas agora têm retrato.

## 1.12.3 — Antagonistas do Manual Básico

- **O compêndio "Antagonistas do Guia do Jogador" passa a se chamar "Antagonistas"** e agora tem uma pasta por livro. O id interno do pacote não mudou, então links e mundos que já usam o compêndio continuam funcionando.
- **Pasta "Manual Básico", com 23 PdNs novos** (cap. Ferramentas, p. 370–377), conferidos na imagem do livro: 7 mortais (Detetive da Polícia, Criminoso, Clérigo, Caçador da Fé, Investigador da Inquisição, Inquisidor Delta e Carniçal), 7 animais (Morcego, Urso, Ave de Rapina, Cão de Guarda, Cavalo, Rato e Lobo), 5 vampiros (Harpia de Elísio, Revolucionário Anarch, Bispo Nodista, Xerife Sanguinário e Criatura) e 4 criaturas de horror (Lobisomem, Mago, Feérico e Espectro). Mortais e animais usam a ficha de PdN com as Paradas de Dados Padrão e Excepcionais; vampiros e criaturas de horror usam a ficha de Vampiro, porque o livro dá Atributos, Habilidades e Disciplinas completos. Textos, regras especiais e página de cada um ficam nas notas da ficha.
- **Pasta "Guia do Jogador":** os 5 Atores que já existiam (Szlachta, Vozhd, Cadáver sem Mente, Cadáver Agressivo e Servo Homuncular), sem mudanças.
- **Correção — "Criar Ficha Automática" usada por jogador:** quando a pasta da ficha ainda não existia (a "… — Criação Automática" ou a escolhida no campo Pasta), a criação falhava, porque no Foundry só Assistente ou Narrador cria pastas. Isso valia para todos os tipos, inclusive o novo gerador de Vampiros da 1.12.0. Agora o jogador recebe a ficha fora de pasta e o Narrador pode movê-la depois; se a pasta já existe, ela é usada normalmente. Para Narrador e Assistente nada muda.

## 1.12.2 — Exemplos genéricos nas configurações da crônica

- As dicas das configurações "Crônica: nome" e "Crônica: cidade" usam exemplos genéricos ("Noites de Sangue", "São Paulo") e dizem o que acontece quando o campo fica vazio. Todas as configurações da crônica são opcionais: em branco, o gerador funciona para qualquer crônica (cidade "sua cidade", ano atual, Princípios Humanistas do Manual Básico).

## 1.12.1 — Mortais e Carniçais por arquétipos

- **Mortais e Carniçais jogadores** passam a usar os mesmos 12 arquétipos dos Vampiros (`chargen/scripts/auto-mortal.js`): Atributos e Habilidades pelas prioridades do arquétipo, Força de Vontade mínima de 4, Vantagens em pacotes e Defeitos comuns entre mortais (Inimigo, Malquisto, Dependência, Segredo Sombrio, Perseguidores, Infâmia), sempre dentro das pastas permitidas e das exclusões. As regras da ficha não mudam: cotas do Manual Básico, Especializações gratuitas, Humanidade 7, 7 pontos de Vantagens e 2 de Defeitos.
- **Convicções e Pilares** no campo certo, com os Princípios da Crônica do mundo; os textos de Vampiro (Abraço, senhor, túmulo...) ficam de fora.
- **Carniçal:** domitor com nome e clã, 1 ponto numa Disciplina do clã escolhida pelo arquétipo e um poder de nível 1 sem Amálgama não cumprido. A idade real passa da aparente pelos anos de serviço, e a biografia conta o Laço de Sangue.
- Todas as abas preenchidas, como nos Vampiros. O diálogo mostra Arquétipo, Gênero e Pasta também para Mortal e Carniçal.
- **Pilares:** o nome segue o gênero do parentesco também em palavras acentuadas ("irmã", "avó"), e a idade segue a descrição ("veterano", "antigo chefe", "estudante").
- Personagem do Narrador continua no modelo simplificado.

## 1.12.0 — Criação automática de Vampiros por arquétipos

O gerador de Vampiros fazia fichas válidas, mas incoerentes: tudo era sorteado de forma independente (um Brujah com Determinação 1 e Força de Vontade 3, Vantagens espalhadas em sete itens de 1 ponto) e várias abas ficavam vazias. Ele foi refeito (`chargen/scripts/auto-vampire.js`).

- **12 arquétipos** (`chargen/scripts/auto-archetypes.js`): Briguento de rua, Investigador, Acadêmico do oculto, Artista boêmio, Herdeiro da elite, Hacker e explorador urbano, Profissional de saúde, Andarilho da natureza, Criminoso profissional, Jornalista, Trabalhador da noite e Místico e religioso. O arquétipo orienta a ordem dos Atributos e das Habilidades, as Disciplinas de clã preferidas, o Tipo de Predador, os pacotes de Vantagens (ex.: Refúgio Base •• + Biblioteca •), os Defeitos, as Especializações, o equipamento e os textos. A Força de Vontade nunca fica abaixo de 4.
- **Mar do Tempo** (Manual Básico pp. 137 e 151): Cria, Neófito (15 XP) ou Ancião (35 XP, 10ª–11ª Geração, +1 de Potência do Sangue, +2 de Vantagens, +2 de Defeitos e −1 de Humanidade). O XP é gasto pela loja de XP e aparece no histórico da aba Experiência. As datas de nascimento e de Abraço e as idades real e aparente seguem o ano da crônica.
- **Todas as abas preenchidas:** conceito, ambição, desejo, senhor, Convicções com seus Pilares (a idade do Pilar segue o parentesco), Princípios da Crônica, aparência, biografia, equipamento (itens do compêndio e itens próprios), dinheiro conforme os Recursos, notas públicas com o resumo da ficha e notas privadas com um gancho para o Narrador.
- **Diálogo da macro:** novos campos opcionais para Clã, Arquétipo, Mar do Tempo, Gênero e Pasta. A API `autoCreate()` e `autoCreateCharacter()` aceita os mesmos campos (`clan`, `archetype`, `age`, `gender` e `folder`).
- **Configurações da crônica** (Configurações do Mundo): nome, cidade, ano, Princípios da Crônica e nomes reservados. Os nomes dos Atores do mundo e os reservados não são usados em personagens, senhores nem Pilares, o que evita colidir com NPCs do cenário.
- As Especializações genéricas dos Tipos de Predador ganham um rótulo concreto: "Empatia com Animais (Cães)" em vez de "(Animal Específico)".

### Correções de regras (valem também para o assistente e a loja de XP)

- **Amálgamas e pré-requisitos dos poderes.** Um poder só é oferecido se o Amálgama e o pré-requisito estiverem cumpridos (ex.: Vicissitude exige Dominação 2; Olhos da Serpente, Proteanismo 1). Antes, o sorteio e a lista do assistente ofereciam qualquer poder do nível. A loja de XP conta o que já está no carrinho. A auditoria da criação passou a apontar poderes sem pré-requisito.
- **Vantagens e Defeitos exclusivos.** Influência não combina com Malquisto nem Desprezado; Status com Suspeito ou Segregado; Recursos com Destituído; Fama com Infâmia; Belo, Deslumbrante, Feio e Repulsivo entre si; Refúgio Base com Nenhum Refúgio; Analfabeto com Linguística. O assistente mostra o conflito, a auditoria o aponta e os geradores (Vampiro, Mortal, Carniçal e PdN) não o compram.
- **Ritual gratuito de Feitiçaria de Sangue** (Manual Básico p. 271): quem começa com Feitiçaria de Sangue recebe um Ritual de nível 1.
- **Convicções e Princípios da Crônica nos campos certos.** O assistente gravava as Convicções no campo que a ficha chama de "Princípios da Crônica". Agora a etapa de Pilares tem um campo de Convicções e Pilares (um par por linha) e outro de Princípios da Crônica, preenchido com a configuração do mundo.

## 1.11.1 — Ícones das Folhas de História do Manual Básico

- **25 ícones novos** para as Folhas de História do Manual Básico, no mesmo estilo pintado das 7 do Guia do Jogador (um objeto sobre fundo escuro, 512×512). Cada um usa um objeto da ilustração ou do texto da Folha: o cálice da Heresia Cainita, os óculos de Theo Bell, o sol de olhos fechados da Golconda, a máscara dividida das Voerman, o crânio de morcego de Xaviar etc. Os 125 itens deixam de usar o ícone padrão do sistema.
- Gerados localmente com Qwen-Image-Edit 2511 (Apache 2.0), a partir de um ícone já existente do módulo para manter o mesmo fundo, luz e enquadramento.

## 1.11.0 — Sem o compêndio Caminhos

- **O compêndio "Caminhos" saiu do módulo.** Ele vinha vazio desde o começo (herdado do VtM5e Tools) e o V5 não tem Caminhos de Iluminação com regras: a Golconda e Os Bahari são Folhas de História e estão em "Folhas de História" desde a 1.10.0. Se você guardou algo seu dentro de "Caminhos", exporte para um compêndio do mundo antes de atualizar, porque o pacote é apagado na atualização.
- **README:** a linha do Equipamento descrevia o compêndio como "ainda em inglês"; os 163 itens estão em português há várias versões.

## 1.10.4 — Fonte dos itens criados na ficha

- A Ressonância criada pela ficha (ao alimentar-se ou editar a Ressonância) e a condição Humanidade Debilitada criada pela automação passam a gravar a fonte como "V5 Core Rulebook", igual aos compêndios (antes "Livro Básico" e "Corebook"). As páginas não mudam (226–229 e 209). Itens que já estão nas fichas ficam como estão.

## 1.10.3 — Fonte do Equipamento

- **Campo de fonte do Equipamento padronizado (163 itens).** Antes, 58 itens traziam como "livro" o nome de documentos internos de conferência, sem página.
  - Itens dos livros: "V5 Core Rulebook" (Manual Básico) e "V5 Second Inquisition" (Segunda Inquisição), como nos outros compêndios, com a página de sempre.
  - Viga de aço / marreta (p. 304), Granada de fragmentação / de fuzil (Segunda Inquisição, p. 73) e Granada incendiária (Segunda Inquisição, p. 70) passam a apontar para a parte oficial que têm.
  - Os itens que não existem em livro dizem isso no campo de fonte: "Regra da casa (módulo PT-BR)" (20 itens, como Facão, Kukri e Revólver .38) ou "Item de apoio do módulo (por analogia)" (35 caixas e carregadores de munição), com "—" na página. O texto de cada item continua explicando a origem.

## 1.10.2 — Livro e página em todos os itens

- **Campo de fonte (livro e página) preenchido nos 337 itens que estavam sem ele:** 187 Disciplinas, 141 Vantagens e Defeitos, as 7 Potências de Sangue e 2 Tipos de Predador. Agora todos os itens de Vampiro informam de onde vêm.
  - Quando o texto já citava a página (Guia do Jogador ou Companion), ela foi usada.
  - Para os itens do Manual Básico, a página vem do índice do livro em inglês, que tem a mesma numeração do português, e foi conferida no texto de cada página.
- **Clãs:** Caitiff, Gangrel, Nosferatu, Toreador, Tremere e Sangues-Ralos ganharam a página que faltava (a da Perdição, como nos outros Clãs; Sangues-Ralos na p. 109).
- As Folhas de História do Manual Básico passam a usar o mesmo nome de livro dos outros itens do Manual Básico ("V5 Core Rulebook").

## 1.10.1 — Folhas do Manual Básico conferidas com o inglês

- **As 25 Folhas de História do Manual Básico foram conferidas frase a frase com o livro em inglês.** O texto oficial em português foi mantido; só mudaram 5 trechos em que a tradução muda a regra ou o sentido:
  - **Descendente de Helena ••••• (Franquia do Succubus Club):** voltou a frase que faltava: Helena lhe concedeu uma licença para abrir uma franquia do clube no seu domínio.
  - **Descendente de Tyler •• (Campeão da Causa):** são dois **pontos** de Status, não dois dados, e os rebeldes podem até acatar sua autoridade.
  - **Alto-Clã •••• (Abraçar para Governar):** os outros Altos-Clãs cedem e votam em você (o português dizia que eles "adiam" o voto).
  - **Ambrus Maropis ••••• (Totalmente em Outra Rede):** são duas identidades falsas, cada uma de dois pontos de Máscara.
  - **Veterano da Guerra das Seitas:** a Camarilla recuperou domínios no sul dos Estados Unidos, não na América do Sul.

## 1.10.0 — Folhas de História do Manual Básico

- **Folhas de História do Manual Básico** (pp. 382–406): as 25 que faltavam, cada uma em sua pasta, com um item por nível (125 itens). Entre elas Os Bahari, Golconda, Heresia Cainita, Theo Bell, Carna, Convenção de Thorns, A Trindade, os Descendentes (Hardestadt, Helena, Tyler, Zelios, Vasantasena, Karl Schrekt, Xaviar), Alto-Clã e Baixo-Clã. O texto é o oficial do livro em português, transcrito da imagem de cada página. O item de nível 1 traz a apresentação da Folha, e as exclusivas de clã dizem isso no início.
- Sacrifício dos Filhos (Os Bahari) já vem com a parada da errata 2.0 (Humanidade + Potência de Sangue), como no livro em português. Foram corrigidos erros evidentes de digitação do livro, como "Schreckt" por "Schrekt" e "Antoninus" por "Antonius".
- Os itens novos usam por enquanto o ícone padrão de Vantagem do wod5e.

## 1.9.1 — Alcateia e Célula

- **Criação automática: Grupo (Alcateia) e Grupo (Célula).** Criam a ficha de grupo do wod5e com o tipo certo, na pasta "Grupos — Criação Automática". Os livros não trazem regras de criação desses grupos (diferente da Coterie), então nada é sorteado: a biografia registra o que o livro diz — o Espírito Padroeiro da alcateia é escolhido em jogo com o Ritual de Apadrinhamento (Lobisomem, pp. 181–182); Desespero e Perigo da célula são definidos com o Narrador (Caçador, p. 125).

## 1.9.0 — Compêndios de Lobisomem e Caçador

- **Compêndios de Lobisomem e Caçador** na pasta "Vampiro a Máscara v5 PT-BR", para montar fichas à mão:
  - **Lobisomem: O Apocalipse** (177 itens): Tribos, Augúrios, Dons separados em Inatos, por Augúrio e por Tribo, Rituais e Vantagens e Defeitos (Qualidades, Antecedentes, Defeitos e Fichas de Conhecimento).
  - **Caçador: A Revanche** (125 itens): Credos, Ímpetos, Trunfos, Distinções separadas por Trunfo e Vantagens e Defeitos.
  - Os itens são os mesmos da criação automática: texto integral do livro, página, e nos Dons o custo e a parada fixa. São gerados dos catálogos `chargen/data/` por `ferramentas/build-livros.mjs`.

## 1.8.5 — Criar Ficha Automática

- **A macro passa a se chamar "Criar Ficha Automática"**, porque cria todos os tipos de ficha, não só PJs (arquivo `chargen/macros/Criar_Ficha_Automatica.js`). Quem já importou a macro antiga pode continuar usando: ela abre o mesmo diálogo.
- **Vampiros criados antes da 1.3.0:** ao avançar na etapa de Clã do assistente, os benefícios antigos (1 ponto de Disciplina de clã) são refeitos pela regra 2+1 do Manual Básico (p. 136), com o Suspeito dos Caitiff (p. 107). Personagens já no formato atual não mudam.

## 1.8.4 — Personagem do Narrador

- **Ficha de Personagem do Narrador** com as trilhas do cabeçalho de Vampiro: Vitalidade e Força de Vontade em caixas vermelhas, clique no nome para acrescentar uma caixa, botão direito para remover ou curar.
- **Correção:** o Personagem do Narrador gerado pela macro passa a usar a ficha de Mortal. A ficha de PdN do wod5e só mostra o formato simplificado (Manual Básico, p. 370), então os Atributos e Habilidades dos Modelos de Mortais (p. 185) ficavam escondidos e a ficha aparecia com Paradas 1/1/1.

## 1.8.3 — Cabeçalho do Vampiro nas outras fichas

- **Cabeçalho das fichas de Mortal, Carniçal, Caçador e Lobisomem** igual ao do Vampiro: Vitalidade e Força de Vontade em caixas vermelhas (sem dano), clique no nome para acrescentar uma caixa, botão direito para remover ou curar, e botão de rolar Força de Vontade. Mortal passa a mostrar a Humanidade no topo (Companion, p. 46), e Carniçal ganha o mesmo editor de Humanidade e Máculas do Vampiro.

## 1.8.2 — Parada de Dados dos Dons

- **Parada de Dados dos Dons** nas fichas de Lobisomem criadas automaticamente: quando o livro dá uma parada fixa (por exemplo, Carisma + Honra), ela já vem no Dom e pode ser rolada. Paradas variáveis, como "Renome (qualquer um)", continuam só no texto.

## 1.8.1 — Textos de Lobisomem e Caçador

- **Textos das regras de Lobisomem e Caçador** nas fichas criadas automaticamente: Tribos, Augúrios, Dons, Rituais, Credos, Ímpetos, Trunfos, Distinções e Vantagens e Defeitos trazem o texto integral do livro, conferido por amostragem com as páginas. Os Dons também preenchem os campos de Custo de Fúria e de Força de Vontade.

## 1.8.0 — Criação automática para todos os tipos de ficha

- **Criação automática com escolha do tipo de ficha:** a macro **Criar PJ Automático** abre um diálogo para escolher o tipo, com nome e semente opcionais.
  - **Mortal** (Companion, p. 44–46): Atributos e Habilidades como os vampiros, Especializações gratuitas, Humanidade 7, 7 pontos de Vantagens e 2 de Defeitos, sem Disciplinas nem Tipo de Predador.
  - **Carniçal** (Companion, p. 53–54): as regras do Mortal e um poder de nível 1 de uma Disciplina do clã do domitor.
  - **Personagem do Narrador** (Manual Básico, p. 185): os quatro Modelos de Mortais (Fraco, Comum, Talentoso e Mortal).
  - **Grupo (Coterie)** (Manual Básico, p. 195; Guia do Jogador): um dos 21 Tipos de Coterie, com seus pré-requisitos e 1 ponto de reserva por personagem jogador; o que faltar fica registrado como contribuição das Vantagens dos personagens.
  - **Lobisomem** (Lobisomem: O Apocalipse, p. 83): Tribo, Augúrio, Renome (2 no Espírito Padroeiro e 1 em outro), um Dom Inato, um de Augúrio e um de Tribo, um Ritual, Fúria 2, Harano e Hauglosk vazios, Vantagens e Defeitos do próprio livro.
  - **Caçador** (Caçador: A Revanche, p. 53): Credo, Ímpeto, 2 Trunfos ou 1 Trunfo e 2 Distinções, Vantagens e Defeitos do próprio livro; Desespero e Perigo ficam com a célula.
  - Os itens de Lobisomem e Caçador trazem nome, livro e página, ainda sem o texto das regras (os dados ficam em `chargen/data/`).
- **Analfabeto** não é mais sorteado para quem tem Erudição ou Ciência acima de 1, nem junto com Linguística.

## 1.7.15 — Osíris na criação automática

- **Criação automática:** o Tipo de Predador Osíris passa a ser sorteado. Os 2 pontos de Defeito do Osíris viram Inimigo e Defeitos Míticos reais do compêndio, concedidos pelo Predador e fora dos 2 Defeitos livres. No assistente manual, o jogador continua escolhendo os Defeitos Míticos.

## 1.7.14 — Macro no compêndio

- **Compêndio Macros** na pasta "Vampiro a Máscara v5 PT-BR", com a macro **Criar PJ Automático**: não é mais preciso colar o código numa macro nova.

## 1.7.13 — Atualização parcial e controles das fichas

- Condições que alteram grupos de características atualizam as seções afetadas. A atualização parcial funciona também quando a alteração começa em outro cliente que usa a ficha nativa.
- Lançamentos e compras de XP salvam cada registro separadamente, preservando o histórico e o saldo já existentes.
- As cinco fichas voltam a oferecer o atalho de edição de Habilidades. Caçadores e Lobisomens recuperam os controles de criação e edição nas abas de Trunfos e de Dons e Ritos.

## 1.7.12 — Layout e instruções da Criação de Personagem

- O assistente ocupa toda a largura da janela após a remoção do painel Registro da Criação. O cabeçalho exibe os nomes das etapas centralizados, sem números, e se reorganiza em duas linhas em larguras menores.
- Instruções revisadas em Qualidades, Defeitos e Antecedentes, Pilares e Convicções e Toques Finais. A lista Adquiridos exibe as bolinhas de pontos gratuitos em vermelho.

## 1.7.11 — Pontos de Qualidades, Defeitos e Antecedentes

- Na Criação de Personagem, os itens de custo fixo exibem bolinhas que marcam ou desmarcam o custo inteiro com um clique. Itens de nível variável continuam permitindo escolher o nível.
- A lista de Adquiridos também exibe os pontos como bolinhas preenchidas e distingue os pontos gratuitos, que permanecem bloqueados.

## 1.7.10 — Criação de Personagem

- **Atributos e Habilidades** — Começam zerados em fichas novas para permitir a distribuição dos pontos. O assistente também corrige rascunhos antigos com pontos pré-marcados fora dos limites de distribuição.
- **Habilidades** — Os cartões mostram os níveis em números, e a seção de Especializações gratuitas explica como preencher os campos com exemplos.
- **Clã e Tipo de Predador** — Instruções simplificadas. Os cartões de Tipo de Predador agora centralizam as imagens e ajustam os títulos à largura disponível.

## 1.7.9 — Controles das abas e saldo de Experiência

- **Rolagens Personalizadas** — A lupa encontra itens nos compêndios acessíveis, o lápis abre a edição e alterações atualizam apenas a lista.
- **Disciplinas** — A aba oferece botões para adicionar uma Disciplina e abrir o compêndio, mesmo quando está vazia. Também é possível criar e editar poderes na ficha.
- **Vantagens e Defeitos** — Atalho para o compêndio, botão de criação por categoria e edição dos itens.
- **Equipamento** — Atalho para o compêndio, criação e edição de itens e correção dos atalhos duplicados de Equipar e Reparar. Salvar as notas atualiza somente a aba.
- **Experiência** — A ficha mostra o saldo combinado com o XP legado e esclarece o efeito de excluir um lançamento. A Loja de XP bloqueia confirmações simultâneas no mesmo cliente e interrompe a compra antes da cobrança se o item do compêndio estiver ausente.

## 1.7.8 — Compêndio de Condições e atualização localizada da ficha

- **Compêndio de Condições** — A lupa abre a janela nativa de Condições do wod5e. Arraste um item do compêndio para a ficha ou use o botão + para criar uma condição em branco.
- **Atualização da ficha** — Adicionar, editar ou remover uma condição atualiza sua lista. Quando a condição afeta outra parte da ficha, essa parte também é atualizada.
- **Outros elementos** — Mudanças em itens como poderes, Vantagens e Equipamento atualizam apenas as respectivas seções, preservando as outras abas.

## 1.7.7 — Ajustes nos cliques das trilhas de Vampiro

- **Vitalidade e Força de Vontade** — Clique direito em uma caixa vermelha remove uma caixa da trilha. Em uma caixa com dano, o clique direito cura a marca.
- **Fome e Potência de Sangue** — O clique direito reduz o valor até zero. Os botões 0 foram removidos.
- **Humanidade** — O clique esquerdo preenche a caixa em vermelho, depois marca uma Mácula e então limpa a caixa. O clique direito limpa direto.

## 1.7.6 — Controles da ficha e busca de Condições

- **Condições** — A lupa lista itens de Condição nos compêndios acessíveis, incluindo o do wod5e. O botão de edição abre a condição aplicada. A debilitação importada e a automática não duplicam a penalidade.
- **Atributos e Habilidades** — Clique direito em um círculo para retirar um ponto até chegar a zero.
- **Fome e Potência de Sangue** — Clique direito em um círculo para retirar um ponto. O botão 0 zera a trilha.
- **Vitalidade e Força de Vontade** — Clique esquerdo no nome aumenta a trilha em uma caixa. Clique direito diminui em uma. As caixas mantêm os controles de dano.

## 1.7.5 — Trilhas, rolagens e regras da ficha de Vampiro

- **Trilhas da ficha** — Caixas disponíveis de Vitalidade e Força de Vontade em vermelho, edição direta de Humanidade e Máculas e botão visível para zerar Fome e Potência de Sangue.
- **Ressonância do Sangue** — Escolha de tipo e intensidade pelo cabeçalho, com opção para limpar. Ressonâncias intensas e agudas geradas pelo módulo expiram ao atingir a Fome máxima.
- **Checagem de Sangue e Frenesi** — Checagem usa os modificadores correspondentes. O teste de Frenesi aceita cancelamento e oferece aos Brujah a opção de aplicar a Perdição ao resistir à fúria.
- **Clãs e Tipos de Predador** — Correções nas restrições e concessões de criação, repetição da Compulsão de Clã para Caitiff e Sangues-Ralos e escolha de paradas alternativas de caça para seis Tipos de Predador. Cancelar uma escolha necessária no assistente reverte as concessões daquela tentativa.

## 1.7.4 — Correções no cabeçalho da ficha de Vampiro

- **Clã e Tipo de Predador:** os seletores abrem os compêndios correspondentes e adicionam à ficha o item confirmado. Clicar no nome de um item já preenchido abre a ficha dele.
- **Perdição do Clã:** o cabeçalho reconhece nomes traduzidos como Malkavianos e Ministério e orienta a selecionar um clã quando o campo está vazio.
- **Compulsão:** o seletor volta a mostrar a seta de abertura e exibe a compulsão ativa, com a opção Nenhuma para limpá-la.

## 1.7.3 — Ícones pintados

- **Ícones:** os 96 ícones desenhados da 1.7.2 foram trocados por 95 ícones pintados no estilo dos ícones do Foundry (equipamentos, pastas de Vantagens e Defeitos, Tipos de Predador, Potência do Sangue, Folhas de História, Oblivion e Cerimônias de Oblivion). Lança-chamas, lança-granadas e lançador incendiário descartável usam ícones do próprio Foundry. São 299 itens atualizados.
- Itens já arrastados para fichas mantêm o ícone antigo; arraste de novo do compêndio para atualizar.

## 1.7.2 — Ícones próprios nos compêndios

- **Ícones:** 347 itens que usavam um ícone genérico (o padrão do sistema, o de Disciplina, o de Sangue-Ralo fora dos Sangues-Ralos ou a caveira do Foundry) ganharam ícone próprio. São 96 ícones originais no mesmo estilo: equipamentos, pastas de Vantagens e Defeitos, Tipos de Predador, níveis de Potência do Sangue, Folhas de História, Oblivion e Cerimônias de Oblivion. Outros 34 equipamentos usam ícones do próprio Foundry. As Vantagens e Defeitos de Sangue-Ralo do Guia do Jogador usam o símbolo de Sangue-Ralo.
- **Caitiff:** o símbolo do clã era um WebP salvo como .png; o arquivo agora tem a extensão certa.
- Itens já arrastados para fichas mantêm o ícone antigo; arraste de novo do compêndio para atualizar.

## 1.7.1 — Botões de dano no empate bilateral

- **Empate bilateral:** o dano aplicado pelos botões fica registrado na mensagem; recarregar a página não permite aplicá-lo de novo. Cada botão fica sob o personagem certo, mesmo quando um dos lados já tem a trilha toda Agravada. Os botões não somem mais ao recarregar a página.

## 1.7.0 — Combate pelas regras dos livros e compêndio de Equipamentos revisto

- **Dano de armas:** o valor da arma entra no dano (margem + valor + bônus da munição). A armadura converte dano Agravado em Superficial, 1 por ponto, em vez de subtrair dano. O dano Superficial de ataques é dividido por 2, arredondando para cima. Armas de fogo e afiadas causam Agravado a mortais; a pistola de choque é exceção.
- **Trilha de Vitalidade cheia:** o dano que excede a trilha converte Superficial em Agravado (Livro Básico, p. 127). O cartão avisa quando a trilha fica toda Agravada (torpor, coma ou morte).
- **Munições e tags especiais:** incendiárias e Sopro de Dragão causam Agravado a todos (Sopro de Dragão segue o texto em inglês: 1 Agravado por rodada; nota de tradução na descrição). Flash-bang não causa dano e deixa o alvo Cego ou Desorientado. Estaca de madeira com ataque localizado ao coração e 5 ou mais de dano deixa um vampiro Estaqueado. "Automática" passa a ser +1 dado opcional e não esvazia o carregador. Ponta oca está marcada como regra da casa.
- **Ataque e defesa:** paradas padrão das armas pelo livro; modificadores opcionais de fora de alcance, tiro dentro do corpo a corpo, arma longa no corpo a corpo e ataque localizado (−2 sucessos). A janela de defesa tem cobertura e o botão "Alvo parado (Dificuldade 1)".
- **Empate bilateral:** em empate com parada própria, os dois lados sofrem dano como margem 1.
- **Compêndio de Equipamentos:** de 113 para 163 itens, em 6 pastas (Armas Brancas, Armas de Fogo, Explosivos e Especiais, Armaduras, Munição, Equipamento e Veículos). Nomes genéricos em português, com os modelos reais como exemplo e o nome original em inglês na descrição, para busca. Cada item traz o selo Oficial, Analogia ou Proposta (regra da casa) e a fonte. Valores corrigidos pelo Livro Básico e pela Segunda Inquisição; itens duplicados fundidos; armas de veículo e drone sem contador de munição; carregadores estendidos fundidos no carregador padrão; cartucho de fósforo branco removido.
- **Munição:** "Abrir Caixa" só reabastece carregadores do mesmo calibre e tipo de munição. Novas caixas de ponta oca 9 mm, perfurante 5,56 mm e Sopro de Dragão calibre 12.
- **Fichas existentes:** itens já arrastados para personagens não são alterados. Para usar os novos valores, arraste o item de novo a partir do compêndio.

## 1.6.7 — Botão da Coterie na aba de Atores

- **Coterie:** novo botão "Coterie" (com coroa) no topo da aba de Atores, ao lado de "Criar Ator" e "Criar Pasta". Antes a coroa só aparecia em pastas com personagens de jogadores, e a Coterie ficava sem acesso quando os personagens estavam fora de pastas (como o personagem criado automaticamente para o jogador). As coroas das pastas continuam.

## 1.6.6 — Fechar "Selecione a Rolagem" sem erro

- **Rolagens:** fechar a janela "Selecione a Rolagem" pelo X deixava um erro no console (falha do wod5e 5.3.15, que só reconhece o botão Cancelar). O módulo agora trata isso como cancelamento; as rolagens continuam iguais.

## 1.6.5 — Fichas de Caçador e Lobisomem

- **Caçador e Lobisomem:** as fichas não abriam no wod5e 5.3.15 (o cabeçalho usava um template que não existe mais no sistema). Voltam a abrir, com Ímpeto, Credo, Aflição, Tribo e Auspício.
- **Nomes nas fichas de ator:** nomes longos não ficam mais cortados, nem nas fichas de personagem do módulo nem nas de PdN e grupo do wod5e; a fonte diminui só quando o nome não cabe.
- **Textos:** "Plumário" padronizado também em Sistemas de Coterie; exemplo do campo Tipo de Coterie com "Gangue de Presas"; o tipo de item do Ímpeto do Caçador aparecia como "Veículo".

## 1.6.4 — Ficha de PdN dos Antagonistas

- **Antagonistas:** a ficha de PdN do wod5e (Szlachta, Vozhd e os demais) recebia por engano o estilo da ficha de vampiro do módulo, e o nome aparecia cortado ("S…", "V…"). O estilo do módulo agora vale só para as fichas de personagem; a de PdN voltou ao visual do sistema, com o nome inteiro sobre o retrato.

## 1.6.3 — Nomes longos na ficha de item

- **Ficha de item:** nomes longos, como os das Folhas de História e "Potência de Sangue 0 (zero): Sangue-Ralo", ficavam cortados no campo de nome. Agora a fonte diminui só quando o nome não cabe; nomes curtos continuam do mesmo tamanho.

## 1.6.2 — Correções dos testes no Foundry

- **Ataques com arma** voltam a funcionar sem o módulo Argon (enhancedcombathud): a rolagem não abria e dava erro no console.
- **Poderes passivos** (como Resiliência) aplicam o bônus de novo, sem erro, no Foundry 13.
- **Coterie:** Chasse, Lien, Portillon e os Antecedentes compartilhados voltam a gravar. A janela abre para jogadores mesmo sem permissão de criar diários.
- **Criação de personagem:** clicar duas vezes em "Avançar" não aplica mais o Clã em dobro nem pula o Tipo de Predador. Novo atalho "Criação de Personagem" no menu do cabeçalho da ficha.
- **Loja de XP:** compra de Rituais, Cerimônias e Fórmulas (nível × 3). Especialização só em Habilidade com ponto. Alquimia Sangue-Ralo só para Sangues-Ralos, que agora a veem na loja.
- **Textos:** as notas de regra de 48 poderes, que apareciam em inglês no cartão de teste resistido, foram traduzidas. "Sucesso por" e "Falha por" voltam a mostrar a margem. O resumo da criação automática não mostra mais tags HTML e diz "12ª". Concordâncias corrigidas ("+2 pontos", "1 sucesso", "1 ponto"), e "Feitiçaria de Sangue" sem maiúscula indevida. Notas do Ceifador em português.
- **Referências corrigidas:** "Tabu Folclórico" (Variante Tzimisce), "Destituído" (Dunsirn) e "Erudição" (exemplo de Projeto).
- **Tipos de Coterie:** nomes padronizados como "Plumário" e "Gangue de Presas"; o quadro geral ganhou rolagem horizontal.
- **Equipamento:** 98 ícones que não existem no Foundry 13 foram trocados por ícones do núcleo.

## 1.6.1 — Política editorial e fontes dos Clãs

- **Clãs do Guia do Jogador** (Banu Haqim, Hecata, Lasombra e Ministério): as descrições continuam resumidas. O rodapé agora diz "Descrição resumida não oficial — Guia do Jogador (Players Guide, Renegade Game Studios, 2023), p. N". Perdição, Compulsão e Disciplinas não mudaram.
- **Clãs do Manual Básico:** os 9 ganharam o rodapé "Fonte: Vampiro: A Máscara — Manual Básico, p. N", como os do Companion já tinham.
- **README:** nova seção "Política editorial". As regras necessárias para jogar aparecem completas; o texto narrativo novo entra resumido, e todas as fontes ficam identificadas.

## 1.6.0 — Guia do Jogador conferido com o original em inglês

- **Todo o conteúdo do Guia do Jogador no módulo foi conferido frase a frase com o Players Guide em inglês:** Clãs, Tipos de Predador, Folhas de História, Disciplinas, Vantagens e Defeitos e as entradas do Diário (Carniçais, Mortais, Sistemas e Tipos de Coterie, Memoriam e Projetos). Foram 92 campos corrigidos nos compêndios e 24 páginas no Diário. O texto oficial do Companion foi mantido.
- **Tipos de Predador:** os 6 do Guia ganharam a Parada de Predador, que faltava.
- **Folhas de História:** voltaram benefícios omitidos, como os 2 pontos de Máscara dos Dunsirn e os 2 sucessos automáticos em Cerimônias de Tenochtitlan.
- **Vantagens, Defeitos e Disciplinas:** frases, exemplos e regras omitidas foram restaurados. "Saúde" virou Vitalidade em todos os textos.
- **Tipos de Coterie:** as epígrafes de cada tipo voltaram, e o quadro foi corrigido em vários pontos (Pilares, Recursos, Chasse). Em Campeões, o quadro impresso repete por engano os requisitos do Culto de Sangue; o módulo segue a descrição.
- **Carniçais:** o quadro "Usando Vitae" ficou fiel ao original, e as referências cruzadas passaram para a Nota do módulo.
- **Szlachta:** a nota da ficha passa a dizer Olhos da Besta (Proteanismo); na 1.5.0 dizia "Metamorfose".

## 1.5.0 — Revisão bilíngue e retratos dos Antagonistas

- **Diário conferido frase a frase com o Players Guide em inglês** (p. 195–212 e 241–243): 16 correções de fidelidade em Convicções e Pilares (8), Crônicas e Tipos de Jogo (7) e Antagonistas (1). Exemplos: o Pilar "amigo que também é inimigo" (*frenemy*), "casas noturnas" em vez de "boatos", a pergunta sobre o sono diurno, a recomendação de regras rápidas só quando a aventura precisa terminar numa sessão. Os textos oficiais do Companion (Servos Carniçais, Szlachta, Vozhd) foram mantidos.
- **Rodapés corrigidos** nas páginas Servos Carniçais, Szlachta e Vozhd, que desde a 1.4.0 mostravam "241uia do Jogador, p. G".
- **Nota do Vozhd corrigida** no Diário e na ficha: o Guia diz que ele não precisa comer nada além do sangue do mestre, uma vez por mês (a nota anterior dizia "muito alimento", erro da tradução automática).
- **Szlachta pronto para jogo:** Olhos da Besta (Metamorfose) e Sentir a Besta (Animalismo), Disciplinas do clã Tzimisce, e Briga 8 como Parada de Dados Excepcional. A nota da ficha explica a escolha; o ID e as características continuam os mesmos.
- **Retratos dos 5 Antagonistas** (ficha e token), gerados para o módulo, em `assets/antagonistas/`.

## 1.4.2 — Correções na tradução do sistema

- O módulo passa a corrigir cinco textos da tradução pt-BR do próprio wod5e, sem alterar o sistema: “Máculas de Oblívio” (era “Título das Máculas de Oblívio”), “Os efeitos de Oblívio…” (era “Oblivio” sem acento), “Rolar Checagem de Sangue” (era “Chegagem”) e a opção “Automatizar Máculas de Oblívio”, cuja explicação dizia “testes de despertar” em vez de Checagens de Sangue. Arquivo: `lang/pt-BR/wod5e-correcoes.json`.

## 1.4.1 — Termos de Crônicas e Antagonistas

- **Crônicas e Tipos de Jogo:** termos padronizados como “aventura de sessão única” (*one-shot*), “sessão gravada ou transmitida” (*actual play*), “RPG por postagens” (*play-by-post*) e “transbordamento emocional” (*bleed*), com Nota do módulo: são traduções próprias, conferidas com uma reprodução do original em inglês, não termos oficiais.
- **Antagonistas:** a primeira página passa a se chamar “Servos Carniçais” (título do Companion), com o subtítulo “Tzimisce”. Nota do módulo em Retornados: o termo designa cadáveres animados por Cerimônias de Oblívio, e os quatro nomes são traduções próprias.
- **Szlachta:** Nota do módulo na ficha sobre os dois poderes de nível 1 (escolha do Narrador, pendente no modelo) e a parada excepcional de 8 dados. Nenhuma característica mudou, e os IDs dos Atores foram mantidos.

## 1.4.0 — Fechamento das pendências do Guia do Jogador

- **Novo compêndio “Antagonistas do Guia do Jogador”** (Atores SPC): Szlachta e Vozhd (carniçais, com Disciplinas), Cadáver sem Mente, Cadáver Agressivo e Servo Homuncular. Szlachta e Vozhd usam as características do Companion oficial (p. 22–23), iguais às do Guia (p. 241–243).
- **Diário de Regras do Guia:** três entradas novas, Convicções e Pilares (p. 205–212), Crônicas e Tipos de Jogo (p. 195–204) e Antagonistas (p. 241–243).
- **Carniçais:** Vício Fatal corrigido (“a capacidade de adiar o envelhecimento sem carregar o fardo da Maldição”); quadro “Usando Vitae para Curar os Vivos” (Guia, p. 139) na página de Disciplinas e Vitalidade.
- **Notas do módulo:** Crimes de Guerra nas páginas Comando e Regência (citado sem descrição no livro, nenhum item criado); Cálice Secreto (proporção de 2 Checagens por ponto de Fome, sem custo total fixo); Variante da Perdição Tremere: Sangue Roubado (leitura sugerida, não é errata).

## 1.3.1 — Fonte do Companion nos clãs

- **Clãs do Companion no compêndio:** Ravnos, Salubri e Tzimisce passam a citar a fonte ("Fonte: Vampiro: A Máscara — Companion, p. N") na descrição e na Perdição. A Perdição do Salubri ganha a Nota do módulo que a ficha já mostrava: nos dois casos vale a Gravidade da Perdição do Salubri.

## 1.3.0 — Criação automática de PJ

- **Criação automática de PJ** por macro (`chargen/macros/Criar_PJ_Automatico.js`): um vampiro completo e sorteado, com semente reproduzível, as mesmas regras e a mesma auditoria do assistente, resumo privado no chat e exclusão do Ator em caso de erro.
- **Assistente de criação conforme o Manual Básico:**
  - Disciplinas de clã 2+1 (p. 136); Caitiff escolhe duas Disciplinas quaisquer.
  - Caitiff começa com o Defeito Suspeito e não compra Status na criação (p. 107).
  - Especializações gratuitas em Erudição, Ofícios, Performance e Ciência com pontos, mais uma livre (p. 136 e 145).
  - 7 pontos de Vantagens, sem o bônus por Defeitos; os pontos extras do Narrador (p. 150) ficam numa configuração de mundo.
  - Especialização do Tipo de Predador numa Habilidade sem pontos vira 1 ponto nessa Habilidade, sem a Especialização (p. 149). O ponto não conta na distribuição de Habilidades.
  - Vitalidade (Vigor + 3) e Força de Vontade (Autocontrole + Determinação) passam a ser gravadas na ficha (p. 136); antes ficavam no padrão 5 do sistema.
- **Pastas em português no compêndio de Vantagens e Defeitos:** a seção de Sangue-Ralo voltou a aparecer, e as Qualidades e Defeitos de Sangue-Ralo não aparecem mais na lista geral. Itens de Caitiff só ficam disponíveis para Caitiff.
- Especializações dos Tipos de Predador do Guia do Jogador (Montero, Extorsionista, Alçapão, Ceifador, Perseguidor e Ladrão de Túmulos) aparecem em português no assistente e na ficha.
- Diálogo de Disciplina informa "2 pontos" quando o Clã concede 2; o resumo do macro no chat usa os nomes em português.
- Os campos de texto do assistente não voltam mais ao topo da janela a cada alteração.

## 1.2.0 — Regras sem item no Diário
- **Diário "Regras do Guia do Jogador"** ganha 5 entradas: **Carniçais** e **Mortais** (texto oficial do Companion, com as mudanças do Guia do Jogador em notas), **Sistemas de Coterie** (mudança de coterie, Coteries Fortes, criação de Domínio expandida), **Memoriam e Projetos** (versões simplificadas do Guia) e **Regras Opcionais do Companion** (Compulsões em Críticos Bestiais, Pegar a Metade).
- **Notas do módulo** em Influenciar o Bando, Escamas de Górgona, Manto Estígio e Amaranto Florido, com uma leitura sugerida onde o livro não define a regra.
- Termos: "Pilar" (no lugar de "Pedra de Toque") e "crítico bestial" (no lugar de "crítico bagunçado"), como no Manual Básico.

## 1.1.2 — Revisão do Guia do Jogador
- **Leituras duvidosas do Guia** conferidas com o original em inglês: 96 trechos, com 10 correções. Entre elas: Aura de Decadência (o dano Superficial à Saúde não é reduzido pela metade), Lista de Amigos, Marcado por Palavras, Contato Contextual, Criptoleto e cinco páginas do Diário de Tipos de Coterie.
- **Divergências do próprio livro:** vale a descrição detalhada em Campeões, Sabotadores e Vigilantes (a tabela do Diário foi ajustada), e a linha de parada em Cinzas às Cinzas (Vigor + Medicina, ou Vigor + Fortitude).

## 1.1.1 — Companion
- **Companion (Guia Suplementar):** conferência dos textos de Ravnos, Salubri, Tzimisce, dos 10 poderes e da Potência de Sangue contra o livro. O texto confere, com uma correção em Aliviando a Alma Bestial.
- **Nomes oficiais do Companion** em 13 Vantagens e Defeitos do Guia do Jogador, por exemplo Táticas de Bando, A Todo Custo, Legados Vampíricos, Aura Imprópria e Maldição da Megaira. As regras e os pontos seguem o Guia do Jogador.

## 1.1.0 — Guia do Jogador
- **Clãs:** Banu Haqim, Hecata, Lasombra, Ministério, Ravnos, Salubri e Tzimisce, com Perdição e Compulsão na ficha e na automação.
- **Tipos de Predador:** Extorsionista, Ladrão de Túmulos, Ceifador, Montero, Perseguidor e Alçapão.
- **Disciplinas:** 88 itens novos. São poderes novos em todas as Disciplinas e a Disciplina **Oblívio** completa, com as **Cerimônias**. Também entram 12 Rituais e 10 Fórmulas.
- **Vantagens e Defeitos:** os 60 do Guia, entre gerais, de Refúgio, Caitiff, Carniçal e Sangue-Ralo, além de Favores e Dívidas.
- **Variantes da Perdição:** 14 regras opcionais, uma por clã.
- **Coterie:** 49 Qualidades e Defeitos (de Coterie, de Domínio, de Coterie por clã, Favores e Dívidas de Coterie) e o Diário **Regras do Guia do Jogador**, com os 21 Tipos de Coterie.
- **Folhas de História:** as 7 Linhagens Hecata do Apêndice.
- **Erratas:** Hieros Gamos Profano passa ao nível 3. Osíris e Sacoleiro permitem Feitiçaria de Sangue também a Banu Haqim.
- **Correção:** a criação de personagem não aplicava o ponto de Feitiçaria de Sangue concedido por Clã ou Tipo de Predador. Agora o ponto é aplicado e o poder é escolhido.

## 1.0.0 — Manual Básico
- Compêndios do Manual Básico em português, validados contra o livro, e as ferramentas (ficha, criação de personagem, loja de XP, automação, cartões de rolagem e coterie).
