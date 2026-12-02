# Status Report 4 — Execução, monitoramento e controle (FluxoPark)

| Campo | Informação |
|---|---|
| **Projeto** | FluxoPark |
| **Relatório** | Status Report 4, o último do projeto. Atualiza o SR3 com o período do backend e da demonstração final e serve de base ao termo de encerramento |
| **Data de status** | **02/12/2026** |
| **Corte dos números** | Horas até 02/12/2026 (S16). Escopo verificado pela gestão no repositório da PSW em 02/12, no último commit (01/12, 19:26) |
| **Período coberto** | S1 a S16 (17/08 a 02/12/2026). Desde o SR3: 16/11 a 02/12/2026 |
| **Linha de base** | A aprovada na AV1 (plano, dicionário e termo v2.0), com o plano v2.1 (16/11), ajustada pela M-10 (prazo) e pela SC-06 (escopo). O plano v3.0 (02/12) consolida essa linha de base final |
| **Mudanças** | **M-10:** M2 em **01/12/2026**, declarada pelo professor em aula. **SC-06:** escopo reduzido; G07 a G11 (parceiros, piloto, usabilidade e relatório do piloto) foram eliminadas do projeto. **SC-01 e SC-02 foram retiradas** pela gestão, porque a PSW manteve o escopo do produto e retomou o trabalho. SC-03 a SC-05, M-01 a M-09 e a nova M-11 seguem sem decisão e vão para a ciência do termo de encerramento |
| **Patrocinador** | Prof. Diogo Silveira Mendonça |
| **Elaborado por** | Equipe de gestão: Ana Clara (gerente), Beatriz, Juan, Manuela e Maria Luisa |
| **Evidências** | Histórico do repositório da PSW (github.com/DanDezerto/FluxoPark, 31 commits, consultado em 02/12); código e manuais do último commit; demonstração final de 01/12; atas P-01 a P-14 e G-01 a G-07; correção da AV1; SR1 a SR3 |

## 1. Respostas às perguntas do controle

| Pergunta | Resposta | Número |
|---|---|---|
| A pessoa está na posição planejada? | **Em parte.** | 2 das 4 partes que continuaram no escopo estão na posição planejada. A PSW voltou a liderar a execução: Fernando, Daniel e Ricardo fizeram 11 commits entre 19/11 e 01/12. Walter continua sem participação. Parceiros e motoristas saíram do escopo com a SC-06 (seção 5) |
| O recado chegou a quem devia? | **Em parte.** | Com a PSW, sim: a oferta de redução de escopo de 16/11 chegou, a PSW respondeu com trabalho a partir de 19/11, e as perguntas da gestão em 23/11 e 01/12 tiveram resposta em até 3 minutos (P-12 e P-13). Mas só Fernando e Ricardo responderam. As decisões pedidas ao patrocinador no SR1, no SR2 e no SR3 não tiveram resposta escrita (seção 6) |
| A resposta ocorreu e reduziu o risco? | **Em parte.** | Três riscos novos do SR3 não se confirmaram (RN01, RN03 e RN04). RG01, RG06 e RG07 fecham com a redução de escopo (SC-06). Os 19 itens do registro estão fechados (seção 7) |
| O caminho crítico entregou o M2 em 01/12? | **Sim, com escopo parcial.** | A demonstração final foi em 01/12, na data da M-10, e o professor deu o trabalho como finalizado (ainda sem registro escrito). Das 8 atividades de backend, 4 cumprem o critério do dicionário e 4 estão parciais; nenhuma ficou sem começar (seção 3) |
| O valor agregado mostra ritmo e custo planejados? | **Não.** | **IDP = 208 ÷ 352 = 0,59** e **IDC = 208 ÷ 426,9 = 0,49** (seção 4.5) |
| As horas que faltam cabem? | **Não se aplica.** | O projeto encerra. As 144 h de trabalho planejado que não viraram valor saem como limitação conhecida, cada uma com a causa (seção 4.6 e termo de encerramento) |

## 2. Situação geral

| Área | Situação | Número | Justificativa |
|---|---|---|---|
| Escopo | **AMARELO** | 59% do valor planejado entregue (208 de 352 h, já sem G07 a G11). M1: 3 de 7 pacotes aceitos, mais a base técnica. Backend: 4 de 8 atividades cumprem o critério e 4 são parciais | O núcleo do M2 (API Express, banco, perfis com 403 e frontend sem `json-server`) foi entregue e demonstrado. Ficaram de fora o gateway em *sandbox*, o cancelamento por tolerância, a trava de 90% e a avaliação própria. Parceiros, piloto e usabilidade saíram do escopo (SC-06) |
| Prazo | **VERDE** | M2 demonstrado em 01/12/2026, a data da M-10. Termo de encerramento em 02/12 | A data aprovada foi cumprida. Contra a linha de base original (08/11), o atraso é de 23 dias, já aprovado pela M-10 |
| Custo | **AMARELO** | Custo realizado de 426,9 h (R$ 7.684,20) contra 416 h da linha de base ajustada pela SC-06 (+2,6%), dentro do orçamento total; IDC 0,49 | A contingência não cobriu tudo: a gestão passou 64 h do seu plano reduzido, e a PSW passou do calendário na reta final (Fernando fez cerca de 25 h na S14, contra 5 h previstas) |
| Partes interessadas | **AMARELO** | 2 de 4 partes no escopo na posição planejada | A PSW saiu de neutra para líder na reta final. O patrocinador não respondeu por escrito. Walter não participou. Parceiros e motoristas saíram do escopo |
| Comunicações | **AMARELO** | 3 conversas com a PSW no período (P-12 a P-14), 2 iniciadas pela gestão; 3 entregas ao patrocinador (SR3, demonstração e SR4 com o termo) | A PSW passou a responder rápido e a avisar a gestão do que fazia. O canal continuou o grupo de mensagens, sem reunião nem e-mail, e nenhuma decisão foi registrada: a troca de banco foi só informada (P-12) |
| Riscos | **FECHADOS** | 19 itens encerrados: 9 ameaças ocorreram, 6 não ocorreram, 2 não puderam ser medidas e 2 oportunidades foram encerradas | Nenhum risco fica aberto. Os que ocorreram têm desfecho e lição registrados (seção 7) |
| Qualidade | **AMARELO** | 2 defeitos críticos do SR3 fechados (Q-12 e Q-23). Achado novo: no modo PostgreSQL, a tela não cria reserva nova, porque o pagamento fica desligado (Q-31) | Pela definição de pronto, os pacotes do backend sobem pelo manual e não têm defeito crítico. Só um *merge* foi feito por outro aluno (PR #5), e nenhuma revisão por par foi registrada |

## 3. Escopo: atualização do SR3

**O que mudou desde o SR3.** A PSW recusou a redução de escopo em 16/11 (P-11) e retomou o trabalho em 19/11. A gestão retirou a SC-01 e a SC-02 e eliminou G07 a G11 (SC-06): a equipe desistiu dos parceiros nesta fase, e a demonstração não ficou pronta a tempo de testes com usuários. A correção da AV1 passou a valer como o aceite parcial do M1, e isso liberou o backend. Pelo histórico do repositório:

| Data | Quem | Commit | O que entrou |
|---|---|---|---|
| 19/11 | Fernando | Migração – json server para express | API Express no lugar do `json-server`; frontend apontado para a API própria |
| 21/11 | Fernando | Integração com Banco de Dados | PostgreSQL com Prisma (migrações e importação do `db.json`); avaliação só de reserva concluída; job que conclui reservas vencidas |
| 29 e 30/11 | Daniel | 5 commits | Busca pelo Google Places perto do destino, notas do Google, chave do Maps no Render; validações, *hash* de senha, sessões JWT e acesso negado (403) por perfil |
| 01/12 | Ricardo | Implementa fluxo demonstrativo de pagamentos | Simulador com estados pendente, pago, falha e expiração em 15 minutos; QR Pix fictício; manual de operação atualizado |
| 01/12 | Daniel | PRs #5 e #6 | Integração das *branches* de Daniel e Ricardo na principal, antes da demonstração |

Walter não tem nenhum commit no projeto e trancou o curso. A data do trancamento não ficou registrada.

**Escolha de banco sem pedido de mudança (M-11).** O plano e o termo previam MongoDB. A PSW usou PostgreSQL com Prisma. Fernando informou a troca à gestão em 23/11 (P-12), mas ninguém abriu pedido de mudança: nem a PSW, nem a gestão. A troca não muda o critério de aceite, porque os dados persistem e o frontend não acessa o banco. O termo de encerramento pede a ratificação.

**Versão final declarada pela PSW.** Em 02/12, Fernando avisou que a AV2 estava terminada e que a `main` reflete o estado final do projeto (P-14). Conferido: o último commit continua sendo o de 01/12, às 19h26.

### 3.1 Pacotes do M1, situação final

| Pacote | SR3 | Situação final (02/12) | O que ficou de fora |
|---|---|---|---|
| 1.4.1 Painel do parceiro | Pendente | **Não passou** | A tela não remove estacionamento (só a API arquiva) e o parceiro não vê as reservas recebidas (Q-01, Q-02) |
| 1.4.2 Perfis | Aceito | **Aceito** | — |
| 1.4.3 Busca | Pendente | **Parcial**: agora busca perto do destino (até 4 km), com preço, distância e horário | Disponibilidade não aparece na lista; locais do Google não têm preço nem reserva (Q-03) |
| 1.4.4 Reserva e pagamento | Aceito pelo professor | **Aceito** | Tolerância não aparece ao motorista (Q-05) |
| 1.4.5 Avaliação e histórico | Pendente | **Parcial**: histórico funciona | Não há tela de avaliação; a nota da busca vem do Google (Q-07) |
| 1.4.6 Frontend no `json-server` | Aceito | **Aceito** e superado pela API própria | — |
| 1.4.7 Demonstração do M1 | Não demonstrado | **Não cumprido**: superado pela demonstração do M2 | Roteiro e documento de limitações do M1 (Q-08) |
| 1.3.1 e 1.3.2 Base técnica | Aceita | **Aceita** | — |

### 3.2 Pacotes do M2, verificados no código em 02/12

| Pacote | Situação | Evidência e o que falta |
|---|---|---|
| 1.3.3 API Express | **Passou** | API sobe pelo manual (19/11); o frontend não acessa o banco |
| 1.3.4 Banco de desenvolvimento | **Passou, com mudança** | PostgreSQL com Prisma (M-11); o registro sobrevive ao reinício da API |
| 1.3.5 Gateway e mapas | **Parcial** | Chave do Google Maps configurada (30/11). Sem credenciais de gateway em *sandbox* |
| 1.5.1 API de estacionamento e vaga | **Passou** | Vaga exige estacionamento válido; remoção é arquivamento e some da busca |
| 1.5.2 API de perfis e controle de acesso | **Passou** | Perfil sem permissão recebe 403 (30/11) |
| 1.5.3 API de busca | **Parcial** | A busca por destino é feita no navegador, pelo Google Places e pelos parceiros do banco; a disponibilidade não aparece na lista |
| 1.5.4 Reserva: bloqueio, trava e cancelamento | **Não passou** | O bloqueio da vaga é conferido só no navegador, sem checagem no servidor (Q-32). Sem trava de 90%. Sem cancelamento por tolerância: o job só conclui reservas vencidas |
| 1.5.5 Gateway com *webhook* e simulador | **Parcial** | Simulador completo (01/12), mas só no modo arquivo. Sem *sandbox* nem *webhook* |
| 1.5.6 Avaliações e histórico | **Parcial** | A API grava avaliação de reserva concluída e recusa as outras (21/11). Sem tela e sem nota média própria na busca |
| 1.5.7 Dados persistidos | **Passou** | Estacionamento, vaga, reserva e avaliação no PostgreSQL |
| 1.6.1 Frontend na API, sem `json-server` | **Passou** | 19/11 |
| 1.6.2 Fluxos persistidos no banco | **Parcial** | Cadastros, alterações e cancelamentos persistem no PostgreSQL. Reserva nova pela tela só funciona no modo arquivo, com o simulador (Q-31) |
| 1.6.3 Erros tratados | **Parcial** | Há mensagem para vaga ocupada, acesso negado, pagamento não configurado e alteração com menos de 24 h. Não existe o caso "tolerância excedida" |
| 1.6.4 Demonstração final | **Passou** | 01/12, dada como finalizada pelo professor; registro escrito pendente |
| 1.7.1 Testes | **Parcial** | 5 arquivos de teste automatizado (API, senhas, pagamento, rotas de pagamento e Prisma). Resultado da execução não registrado |
| 1.7.2 Defeitos tratados ou registrados | **Passou** | Defeitos e limitações listados neste relatório e no termo |
| 1.7.3 Instruções de execução | **Passou** | Manuais de instalação, operação e usuário atualizados até 01/12. Nas avaliações de PSW, o professor instala e usa o sistema no próprio notebook, sem a equipe, como na demonstração de 01/12 |
| 1.7.4 Relatório do piloto | **Eliminado** do escopo (SC-06) | Sem piloto (G07 a G11) |
| 1.7.5 Termo e lições | **Entregue em 02/12** | Aguarda a ciência do patrocinador |

## 4. Cronograma, caminho crítico e valor agregado

### 4.1 Calendário

| Semana | S13 | S14 | S15 | S16 |
|---|---|---|---|---|
| Datas | 09–15/11 | 16–22/11 | 23–29/11 | 30/11–**01/12** (M2) e 02/12 (termo) |

### 4.2 Cronograma das atividades, situação final

As datas reais saem dos commits e das entregas. "Responsável" é quem presta contas do pacote no plano (seção 5.7); "Executou" mostra os autores dos commits que entregaram a atividade. Walter aparece como responsável de D05, D08, D13 e D15, mas não tem nenhum commit: essas atividades foram feitas pelos colegas. O commit de Daniel de 06/10 ("Pending changes exported from your codespace") mexe em quase todas as telas do M1, então a autoria de D04 a D09 é compartilhada.

| ID | Atividade | Responsável | Início plan. | Fim plan. | Início real | Fim real | Executou | Situação final |
|---|---|---|---|---|---|---|---|---|
| D01 | Protótipo HTML e CSS | Ana Clara | 17/08 | 30/08 | 15/09 | 06/10 | Daniel (telas HTML, 15/09) | Parcial: telas existem, sem aprovação registrada |
| D02 | Modelo de dados e contratos | Ana Clara | 24/08 | 30/08 | 03/10 | 21/11 | Fernando | **Verificada**: o mesmo `db.json` serviu ao mock e foi importado para a API |
| D03 | React e `json-server` | Fernando | 31/08 | 06/09 | 03/10 | 06/10 | Fernando | **Aceita pelo professor** |
| D04 | Painel do parceiro | Fernando | 31/08 | 13/09 | 03/10 | — | Ricardo e Daniel | Parcial: sem remoção de estacionamento na tela e sem reservas recebidas |
| D05 | Perfis de acesso | Walter | 07/09 | 20/09 | — | 06/10 | Ricardo e Daniel | **Verificada** no SR1 |
| D06 | Busca e comparação | Ricardo | 14/09 | 27/09 | 03/10 | 30/11 | Fernando, Ricardo e Daniel | Parcial: busca perto do destino; sem disponibilidade na lista |
| D07 | Reserva e pagamento simulado | Daniel | 21/09 | 04/10 | 03/10 | 06/10 | Fernando, Ricardo e Daniel | **Aceita pelo professor**; fluxo refeito em 01/12 |
| D08 | Avaliação e histórico | Walter | 28/09 | 11/10 | 05/10 | — | Ricardo e Daniel | Parcial: histórico sim, avaliação não |
| D09 | Fluxos no `json-server` | Ricardo | 05/10 | 11/10 | — | 06/10 | Fernando, Ricardo e Daniel | **Aceita pelo professor** |
| D10 | Demonstrar o M1 | Daniel | 05/10 | 11/10 | 06/10 | 06/10 | PSW, na AV1 | Parcial: sem roteiro nem limitações; superada pelo M2 |
| **M1** | **Frontend aceito** | Patrocinador | — | 11/10 | — | correção da AV1 | — | **Aceito em parte** (3 de 7 pacotes e a base técnica) |
| D11 | Express e banco | Fernando | 12/10 | 18/10 | 19/11 | 21/11 | Fernando | **Verificada** (PostgreSQL, M-11) |
| D12 | APIs de estacionamento, vaga e perfis | Ricardo | 12/10 | 25/10 | 21/11 | 30/11 | Fernando e Daniel | **Verificada** |
| D13 | API de busca e reserva | Walter / Daniel | 19/10 | 01/11 | 21/11 | 30/11 | Fernando e Daniel | Parcial: sem checagem de conflito no servidor e sem trava de 90% |
| D14 | Frontend na API própria | Daniel | 19/10 | 01/11 | 19/11 | 01/12 | Fernando e Daniel | **Verificada** |
| D15 | Gateway em *sandbox* | Walter | 26/10 | 08/11 | 01/12 | 01/12 | Ricardo | Parcial: só o simulador, no modo arquivo |
| D16 | Cancelamento automático | Daniel | 02/11 | 08/11 | 21/11 | — | Fernando | Parcial: o job conclui reservas vencidas, mas não cancela por tolerância |
| D17 | API de avaliações | Fernando | 02/11 | 08/11 | 21/11 | 21/11 | Fernando | Parcial: API pronta, sem tela e sem média na busca |
| D18 | Integrar e demonstrar | Daniel | 02/11 | 08/11 | 29/11 | 01/12 | Daniel | **Verificada**: demonstrada em 01/12 |
| G01 | Caso de negócio e termo | Ana Clara | 17/08 | 30/08 | 05/09 | 04/10 | — | **Concluída** |
| G02 | Escopo, EAP, dicionário e requisitos | Ana Clara | 24/08 | 13/09 | 28/09 | 16/11 | — | **Concluída** |
| G03 | Cronograma e orçamento | Ana Clara | 07/09 | 27/09 | 28/09 | 04/10 | — | **Concluída** |
| G04 | Riscos, partes, comunicação e qualidade | Ana Clara | 14/09 | 04/10 | 28/09 | 16/11 | — | **Concluída** |
| G05 | Entregar a AV1 | Ana Clara | 28/09 | 11/10 | 03/10 | 05/10 | — | **Concluída** |
| G06 | Acompanhamento | Ana Clara | 17/08 | 08/11 | 17/08 | 02/12 | — | Parcial: 4 relatórios entregues, sem status semanal e com mudanças sem decisão |
| G07 | Parceiros e termo de adesão | Ana Clara | 17/08 | 27/09 | — | — | — | **Eliminada** do escopo (SC-06) |
| G08 | Piloto | Ana Clara | 28/09 | 08/11 | — | — | — | **Eliminada** do escopo (SC-06) |
| G09 | 1ª usabilidade | Ana Clara | 24/08 | 13/09 | — | — | — | **Eliminada** do escopo (SC-06) |
| G10 | 2ª usabilidade | Ana Clara | 05/10 | 08/11 | — | — | — | **Eliminada** do escopo (SC-06) |
| G11 | Relatório do piloto | Ana Clara | 12/10 | 08/11 | — | — | — | **Eliminada** do escopo (SC-06) |
| G12 | Encerramento | Ana Clara | 12/10 | 08/11 | 30/11 | 02/12 | — | Em andamento: termo entregue, aguarda ciência |
| **M2** | **Sistema integrado** | Patrocinador | — | **01/12** (M-10) | — | **01/12** | — | **Demonstrado**; aceite escrito pendente |

### 4.3 Caminho crítico realizado

O SR3 previa o M2 em 10/01/2027 para o escopo completo, que pedia 141,6 h de PSW. O M2 saiu em 01/12 por dois motivos:
- **a PSW concentrou o trabalho no núcleo do backend**, fora do horário de aula;
- **parte do escopo ficou de fora**: 91,2 h de trabalho planejado da PSW não viraram valor.

Esse trabalho passou do calendário individual: o plano (seção 8) previa 5 h por aluno por semana, e Fernando fez cerca de 25 h só na S14.

| Semana | O que andou no caminho crítico | Quem |
|---|---|---|
| S14 (16–22/11) | D11 e D14 (19/11); D12, D13, D16 e D17 começam (21/11) | Fernando |
| S15 (23–29/11) | Nenhum commit até domingo, 29/11, às 23h20. Começa a integração final (D18) e a busca pelo Google (D06) | Daniel |
| S16 (30/11–01/12) | Perfis com 403 e JWT (D12, 30/11); simulador de pagamento (D15, 01/12); *merge* das *branches* e demonstração (D18, 01/12) | Daniel e Ricardo |

**Folga real:** nenhuma. O último commit do produto entrou às 19h26 de 01/12, o próprio dia da demonstração. A S15 ficou parada até o domingo, e o trabalho que restou caiu no fim de semana e no dia do marco.

### 4.4 Valor agregado por atividade

**Regra de crédito** (a mesma do SR2 e do SR3):
- concluída e verificada pelo critério do dicionário, ou aceita pelo professor: 100%;
- parcial: **20/80**, ou seja, 20% com evidência de início e o restante só com o critério verificado;
- não iniciada ou não realizada: 0%.

**VP:** a M-10 mudou só a data do M2, e a SC-06 tirou G07 a G11 (124 h) da linha de base. Todo o trabalho que ficou estava planejado até a S12. Por isso, VP = ONT = 476 − 124 = **352 h**.

**Medição do CR:**
- **Carga regular de cada aluno de PSW, da S1 à S16:** Fernando e Ricardo a 3,5 h por semana, como declararam (ata P-09); **Daniel a 5 h por semana**, a carga do calendário, porque ele trabalhou no projeto do início ao fim (15 commits); Walter sem hora, porque não participou. No SR3, Daniel estava sem hora apontada; esta é a correção.
- **S14 a S16, PSW:** vale o maior valor entre a carga regular da semana e a **estimativa pelos commits**. Os commits foram poucos, mas grandes, então a estimativa vem do volume de código, não do número de commits:
  - 1 h para cada 100 linhas alteradas, um ritmo compatível com programação assistida por IA, que o termo de abertura previa;
  - ficam fora da contagem o `package-lock.json`, os dados de demonstração (`db.json` e mocks) e as migrações geradas pelo Prisma;
  - cada *merge* de integração vale 0,5 h.

| Pessoa | Commits de S14 a S16 | Linhas contadas | Estimativa pelos commits | Horas adotadas (S14 + S15 + S16) |
|---|---|---:|---:|---:|
| Fernando | Migração para o Express (19/11); integração com o banco (21/11) | 2.482 | 24,8 h na S14 | 24,8 + 3,5 + 3,5 = **31,8 h** |
| Daniel | 4 commits de busca e Google (29 e 30/11); validações, JWT e 403 (30/11); 2 *merges* (01/12) | 314 + 974 | 3,1 h na S15; 10,7 h na S16 | 5,0 + 5,0 + 10,7 = **20,7 h** |
| Ricardo | Fluxo demonstrativo de pagamento e 1 *merge* (01/12) | 1.087 | 11,4 h na S16 | 3,5 + 3,5 + 11,4 = **18,4 h** |
| Walter | Nenhum | 0 | 0 | **0 h** |
| **Total** | | **4.857** | | **70,9 h** |

As horas de Daniel, Fernando e Ricardo de S1 a S8 seguem a alocação do plano (seção 5.5), na proporção da carga de cada um. As horas sem commit nas S9 a S16 ficam como "sem atividade identificada".

A seção 4.5 mostra o efeito de outros ritmos (50 e 200 linhas por hora) e do método anterior, por sessões de commits.

- **Gestão, da S1 à S16: 2,5 h por semana por pessoa, fora da aula.** A carga de 5 h semanais incluía 2 ou 3 h de aula da disciplina, que não entram no custo do projeto; usamos a média de 2,5 h de aula. As S14 e S15 vão para G06 e a S16 para G12 (este relatório e o termo).
- **Correção do SR3:** o SR3 contou as 5 h inteiras da gestão. Por isso o CR acumulado da gestão até a S13 cai de 325 h para 162,5 h (Q-37). É uma correção do mesmo tipo da Q-28, que o SR3 fez sobre o SR2.
- **Ressalva:** a capacidade de 5 h semanais do plano também incluía a aula. Ao tirar a aula só do realizado, a comparação com o planejado fica favorável à gestão.

**PSW**

| ID | Atividade | Esforço plan. (h) | VP (h) | Horas gastas (h) | Regra e situação final | VA (h) |
|---|---|---:|---:|---:|---|---:|
| D01 | Protótipo | 20 | 20 | 18,0 | 20/80: sem aprovação registrada | 4,0 |
| D02 | Contratos | 8 | 8 | 6,0 | 100%: verificada | 8,0 |
| D03 | React e `json-server` | 10 | 10 | 6,5 | 100%: aceita pelo professor | 10,0 |
| D04 | Painel do parceiro | 22 | 22 | 13,7 | 20/80: parcial | 4,4 |
| D05 | Perfis | 10 | 10 | 5,2 | 100%: verificada | 10,0 |
| D06 | Busca | 26 | 26 | 20,4 | 20/80: parcial | 5,2 |
| D07 | Reserva e pagamento | 28 | 28 | 16,8 | 100%: aceita pelo professor | 28,0 |
| D08 | Avaliação e histórico | 10 | 10 | 6,5 | 20/80: parcial | 2,0 |
| D09 | Fluxos no `json-server` | 8 | 8 | 4,8 | 100%: aceita pelo professor | 8,0 |
| D10 | Demonstrar o M1 | 6 | 6 | 3,1 | 20/80: parcial | 1,2 |
| D11 | Express e banco | 8 | 8 | 8,7 | 100%: verificada | 8,0 |
| D12 | APIs de estacionamento, vaga e perfis | 14 | 14 | 15,7 | 100%: verificada | 14,0 |
| D13 | API de busca e reserva | 12 | 12 | 4,0 | 20/80: parcial | 2,4 |
| D14 | Frontend na API | 8 | 8 | 2,7 | 100%: verificada | 8,0 |
| D15 | Gateway | 10 | 10 | 10,9 | 20/80: parcial (simulador) | 2,0 |
| D16 | Cancelamento automático | 4 | 4 | 1,4 | 20/80: parcial | 0,8 |
| D17 | API de avaliações | 4 | 4 | 2,0 | 20/80: parcial | 0,8 |
| D18 | Integrar e demonstrar | 8 | 8 | 1,5 | 100%: demonstrada | 8,0 |
| — | Carga regular sem atividade identificada: S9 a S13 (Daniel, Fernando e Ricardo, 60 h) e semanas sem commit de S14 a S16 (19 h) | — | — | 79,0 | Sem valor | — |
| **Total PSW** | | **216** | **216** | **226,9** | | **124,8** |


**Gestão**

| ID | Atividade | Esforço plan. (h) | VP (h) | Horas gastas (h) | Regra e situação final | VA (h) |
|---|---|---:|---:|---:|---|---:|
| G01 | Caso de negócio e termo | 10 | 10 | 11,7 | 100% | 10,0 |
| G02 | Escopo, EAP e requisitos | 18 | 18 | 17,9 | 100% | 18,0 |
| G03 | Cronograma e orçamento | 18 | 18 | 15,0 | 100% | 18,0 |
| G04 | Riscos, partes, comunicação e qualidade | 12 | 12 | 10,3 | 100% | 12,0 |
| G05 | Entregar a AV1 | 12 | 12 | 11,6 | 100% | 12,0 |
| G06 | Acompanhamento | 50 | 50 | 121,0 | 20/80: o critério 1.1.2 pede status semanal e decisão em toda mudança | 10,0 |
| G07 a G11 | Parceiros, piloto, usabilidade e relatório do piloto | 0 (eram 124) | 0 | 0,0 | Eliminadas pela SC-06 | 0,0 |
| G12 | Encerramento | 16 | 16 | 12,5 | 20/80: termo entregue, sem ciência | 3,2 |
| **Total gestão** | | **136** | **136** | **200,0** | | **83,2** |

G07 a G11 saíram da linha de base com a SC-06. Quando o patrocinador der ciência ao termo, G12 passa a 100% (VA total de 220,8 h).

### 4.5 Totais, variações e índices

| Medida | PSW | Gestão | **Projeto** | Em R$ | De onde saiu |
|---|---:|---:|---:|---:|---|
| ONT | 216 h | 136 h | **352 h** | R$ 6.336,00 | Esforço planejado (plano 5.2), menos as 124 h de G07 a G11 (SC-06) |
| VP | 216 h | 136 h | **352 h** | R$ 6.336,00 | Todo o trabalho estava planejado até a S12 |
| VA | 124,8 h | 83,2 h | **208 h** | R$ 3.744,00 | Colunas "VA" da seção 4.4 |
| CR | 226,9 h | 200 h | **426,9 h** | R$ 7.684,20 | PSW: carga regular + commits; gestão: 5 pessoas × 2,5 h fora da aula × 16 semanas |
| VPr = VA − VP | −91,2 h | −52,8 h | **−144 h** | −R$ 2.592,00 | 208 − 352 |
| VC = VA − CR | −102,1 h | −116,8 h | **−218,9 h** | −R$ 3.940,20 | 208 − 426,9 |
| IDP = VA ÷ VP | 0,58 | 0,61 | **0,59** | — | 208 ÷ 352 |
| IDC = VA ÷ CR | 0,55 | 0,42 | **0,49** | — | 208 ÷ 426,9 |

**Leitura dos índices:**
- **IDP de 0,59:** de cada 100 h de trabalho planejado que ficou no escopo, 59 foram entregues e verificadas. No SR3 eram 32, com G07 a G11 ainda na base.
- **IDC de 0,49:** cada hora gasta gerou 0,49 h de valor verificado.
- **PSW (IDC 0,55):** gastou um pouco mais que o planejado (226,9 h contra 216 h) e entregou 58% do valor. Parte das horas é carga de aula sem entrega (79 h).
- **Gestão (IDC 0,42):** gastou 200 h fora da aula para 136 h planejadas. Quatro relatórios de status, as atas e as verificações de código foram além do que G06 previa (50 h), e o critério de G06 continua sem cumprir por completo.

**Sensibilidade do custo realizado:**

| Variação | CR | IDC | Em R$ | Contra a linha de base (416 h) |
|---|---:|---:|---:|---:|
| **Adotado** (100 linhas por hora) | 426,9 h | 0,49 | R$ 7.684,20 | +10,9 h |
| 50 linhas por hora | 473,6 h | 0,44 | R$ 8.524,80 | +57,6 h |
| 200 linhas por hora | 404,2 h | 0,51 | R$ 7.275,60 | −11,8 h |
| Método anterior, por sessões de commits (2 h antes do primeiro commit) | 392,7 h | 0,53 | R$ 7.068,60 | −23,3 h |
| Gestão com 3 h de aula em todas as semanas (2 h fora da aula) | 386,9 h | 0,54 | R$ 6.964,20 | −29,1 h |
| Gestão com 2 h de aula em todas as semanas (3 h fora da aula) | 466,9 h | 0,45 | R$ 8.404,20 | +50,9 h |

| Regra de crédito | VA | IDP | IDC |
|---|---:|---:|---:|
| **20/80 (adotada)** | 208 h | 0,59 | 0,49 |
| 0/100 | 172 h | 0,49 | 0,40 |
| 50/50 | 262 h | 0,74 | 0,61 |

O custo realizado fica entre 29 h abaixo e 58 h acima da linha de base, conforme o ritmo dos commits e as horas de aula. Em todas as variações, fica abaixo da linha de base original de 540 h.

### 4.6 Custo final

O projeto encerra, então não há estimativa para terminar: o custo final é o realizado.

**Linha de base ajustada pela SC-06:** as atividades caem de 476 h para 352 h; com a contingência de 64 h, a linha de base de custos fica em **416 h (R$ 7.488,00)**. A reserva gerencial (R$ 680,40) é do patrocinador e não foi recalculada, então o orçamento total fica em R$ 8.168,40.

| Item | Conta | Resultado |
|---|---|---:|
| **Custo final realizado** | CR no encerramento | **426,9 h (R$ 7.684,20)** |
| Diferença para a linha de base ajustada | 426,9 − 416 | **+10,9 h (+2,6%; +R$ 196,20)** |
| Diferença para o orçamento total | R$ 7.684,20 − R$ 8.168,40 | −R$ 484,20 (dentro do orçamento) |
| Diferença para a linha de base original | 426,9 − 540 | −113,1 h |
| Trabalho planejado que não virou valor | ONT − VA = 352 − 208 | **144 h**: 91,2 h de PSW e 52,8 h de gestão (G06 e G12 parciais) |
| Desembolso efetivo | — | R$ 0,00 |

**De onde vem a diferença:**
- **Gestão: +64 h** (200 h fora da aula contra 136 h). Relatórios, atas e verificações de código passaram do que G06 previa.
- **PSW: +10,9 h** (226,9 h contra 216 h), com 79 h de carga sem entrega associada e a reta final acima do calendário.

**Contingência e reserva:**
- As atividades gastaram 74,9 h acima das 352 h planejadas. A contingência de 64 h cobriu quase tudo; os 10,9 h restantes passam da linha de base.
- A reserva gerencial (R$ 680,40) não foi usada, e o custo fica R$ 484,20 abaixo do orçamento total.
- O consumo da contingência não foi registrado por evento, como o plano pedia (Q-30).
- O desembolso continua R$ 0,00: o custo é a valoração simulada das horas a R$ 18,00.

### 4.7 Recursos: horas por pessoa

| Pessoa | Grupo | Planejado total (com a SC-06) | Apontado até 02/12 | Diferença | Observação |
|---|---|---:|---:|---:|---|
| Daniel | PSW | 54 h | 85,7 h | +31,7 h | 5 h por semana de S1 a S13 (65 h) + 20,7 h de S14 a S16 |
| Fernando | PSW | 54 h | 77,3 h | +23,3 h | 45,5 h declaradas + 31,8 h de S14 a S16 |
| Ricardo | PSW | 54 h | 63,9 h | +9,9 h | 45,5 h declaradas + 18,4 h de S14 a S16 |
| Walter | PSW | 54 h | 0 h | −54 h | Não participou do projeto e trancou o curso |
| **Subtotal PSW** | | **216 h** | **226,9 h** | **+10,9 h** | |
| Ana Clara | Gestão | 27,2 h | 40 h | +12,8 h | 2,5 h fora da aula × 16 semanas |
| Beatriz | Gestão | 27,2 h | 40 h | +12,8 h | 2,5 h fora da aula × 16 semanas |
| Juan | Gestão | 27,2 h | 40 h | +12,8 h | 2,5 h fora da aula × 16 semanas |
| Manuela | Gestão | 27,2 h | 40 h | +12,8 h | 2,5 h fora da aula × 16 semanas |
| Maria Luisa | Gestão | 27,2 h | 40 h | +12,8 h | 2,5 h fora da aula × 16 semanas |
| **Subtotal gestão** | | **136 h** | **200 h** | **+64 h** | |

## 5. Partes interessadas: posição planejada contra posição final

As classificações seguem as da aula: desinformado, resistente, neutro, apoiador e líder.

| Parte | Posição planejada | Posição final (o que fez, com prova) | Classificação | Desvio e desfecho |
|---|---|---|---|---|
| **Patrocinador** | Líder: decide no prazo e aceita os marcos | Avaliou o M1 por escrito; declarou a M-10; assistiu à demonstração de 01/12 e deu o trabalho como finalizado. Não respondeu por escrito às decisões do SR1, do SR2 e do SR3 | **Apoiador** | Mudanças pendentes vão para a ciência do termo |
| **Equipe de gestão** | Líder | Entregou AV1, SR1, SR2, SR3, SR4 e o termo nas datas; ofereceu a redução de escopo em 16/11, retirou a SC-01 e a SC-02 quando a PSW retomou e reduziu o próprio escopo (SC-06). Não fez o alinhamento contínuo | **Apoiador** | Decidiu tarde a saída dos parceiros (L-06) |
| **Equipe PSW** | Líder: execução semanal, revisão de código, M2 demonstrável | Recusou o corte, retomou em 19/11 e entregou o backend e a integração até 01/12 (11 commits e 2 PRs) | **Líder** na reta final (era neutra no SR3) | Trabalho concentrado em 4 dias, sem folga (seção 4.3) |
| Daniel | Responsável por 1.4.4, 1.4.7 e 1.6 | Busca pelo Google, segurança (JWT, *hash* e 403), integração das *branches* e demonstração. Nenhuma mensagem no período | **Líder** | Comunicou só pelo repositório |
| Fernando | Responsável por 1.3, 1.4.1 e D11 | Migração para o Express e integração com o PostgreSQL; relatou o andamento em 23/11 e declarou a versão final em 02/12 (9 mensagens, P-12 e P-14) | **Líder** | Informou a troca de banco, mas sem pedido de mudança (M-11) |
| Ricardo | Responsável por 1.4.3, 1.4.6 e 1.5.1 | Simulador de pagamento e QR Pix fictício, assumindo a parte de Walter (D15); confirmou a entrega em 01/12 (4 mensagens, P-12 e P-13) | **Apoiador** | — |
| **Walter** | Responsável por 1.4.2, 1.4.5, 1.5.3 e 1.5.5 | Nenhum commit e nenhuma mensagem no projeto; trancou o curso | **Neutro** até sair | A parte dele foi absorvida pelos colegas |
| Estacionamentos parceiros | Apoiador: termo de adesão até a S6 | Nenhum contato | **Desinformado** | **Saiu do escopo** (SC-06): a equipe desistiu dos parceiros nesta fase |
| Motoristas | Apoiador: usabilidade nas S2–S4 e S11–S12 | Nenhuma sessão | **Desinformado** | **Saiu do escopo** (SC-06): a demonstração não ficou pronta a tempo de testes com usuários |
| Provedor de pagamento | Neutro | Nenhum contato; ficou só o simulador | Neutro (posição planejada) | Encerrado (RT01) |
| Google Maps Platform (fora do plano) | Não previsto | Chave configurada no Render em 30/11; a busca depende dela | — | A chave tem cobrança associada e precisa de dono depois do projeto (Q-34) |

**Na posição planejada: 2 das 4 partes que ficaram no escopo** (PSW como líder e o provedor como neutro). No SR3 era 1 de 6.

## 6. Comunicações: mensagem enviada e mensagem recebida

| Linha do plano | Enviado desde o SR3 (prova) | Recebido e resposta | Desvio |
|---|---|---|---|
| **Patrocinador** | SR3 (16/11), demonstração final (01/12), SR4 e termo (02/12) | Assistiu à demonstração e deu o trabalho como finalizado, de forma verbal. **Nenhuma decisão escrita** sobre D1 a D6 | A síntese por e-mail institucional proposta no SR3 não tem registro |
| **Gestão e PSW** | Oferta de redução de escopo em 16/11 (P-11); pergunta sobre o andamento em 23/11 (P-12); pergunta sobre a entrega em 01/12 (P-13); pergunta sobre o retorno do professor em 02/12 (P-14) | Respostas em até 3 minutos. Fernando relatou a integração com o PostgreSQL (23/11) e declarou a versão final (02/12); Ricardo confirmou a entrega (01/12). Daniel e Walter não responderam. Commits a partir de 19/11 e PRs #5 e #6 em 01/12 | A reunião conjunta com transcrição proposta no SR3 não aconteceu, e o canal seguiu sendo o grupo de mensagens. A gestão perguntou só duas vezes em duas semanas, e a S15 ficou sem commits até domingo, sem ninguém perceber a tempo |
| **Equipe de gestão** | Preparação do SR4 e do termo | Os 5 membros participam | Sem ata nova desde G-07 |
| **Provedor de pagamento** | Nenhum | — | Encerrado sem contato |
| **Parceiros e motoristas** | — | — | Saíram do escopo (SC-06) |

**Ruído do período:**
- O SR3 recomendou cortar o escopo (opção C), e a PSW decidiu o contrário. A gestão retirou a SC-01 e a SC-02 e acompanhou pelo repositório e pelo grupo. O desfecho mostrou que a PSW tinha capacidade de entrega fora da aula, o que nenhum apontamento tinha registrado (lição L-03 do termo).
- **23/11 (P-12):** a troca de MongoDB por PostgreSQL chegou à gestão como informação, não como pedido. A gestão também não pediu o registro (M-11).
- **02/12 (P-14):** a PSW confirmou que o professor ainda não tinha dado retorno sobre o M2, o que sustenta a pendência do aceite escrito (P-01 do termo).

## 7. Riscos: registro final

Nenhum risco fica aberto. O desfecho de cada um volta como lição no termo de encerramento.

| ID | Risco | Desfecho | Resposta executada | Efeito | Situação |
|---|---|---|---|---|---|
| RT01 | Gateway em *sandbox* atrasa | **Ocorreu**: nunca houve credenciais | Contingência (simulador) executada em parte, em 01/12, só no modo arquivo | Reserva com pagamento só no modo demonstrativo | Encerrado |
| RT02 | Contrato do mock diverge da API | **Não ocorreu** | O `db.json` do mock foi importado para o PostgreSQL e há migração de compatibilidade de API | Frontend migrado em 2 dias (19 a 21/11) | Encerrado |
| RT03 | Aprendizagem estoura o pacote | **Ocorreu** | O trabalho se concentrou no núcleo do backend | 4 atividades de backend parciais | Encerrado |
| RT04 | Código com IA defeituoso ou não explicável | **Ocorreu em parte** | Um *merge* feito por outro aluno (PR #5); nenhuma revisão por par registrada | Achados Q-31 e Q-32 | Encerrado |
| RT05 | Reserva simultânea exige retrabalho | **Aberto até o fim, não testado** | Conferência de conflito só no navegador | Risco de corrida fica como limitação (Q-32) | Encerrado como limitação |
| RG01 | Nenhum parceiro aceita o piloto | **Ocorreu** em 21/09 | A contingência virou decisão de escopo: a equipe desistiu dos parceiros nesta fase (SC-06) | Sem piloto; metas de negócio fora desta fase | Fechado pela SC-06 |
| RG02 | Aluno abaixo da carga | **Ocorreu** | Walter nunca participou e trancou o curso; os colegas absorveram a parte dele | 54 h planejadas sem hora | Encerrado |
| RG03 | Pedido fora da EAP | **Ocorreu** | M-01 a M-09 e M-11 registradas, sem decisão | Vão para ratificação na ciência do termo | Encerrado |
| RG04 | Artefato da AV1 rejeitado | **Não ocorreu** | Mitigação feita | Linha de base aprovada | Encerrado (SR3) |
| RG05 | Decisão do patrocinador atrasa | **Ocorreu** | Pedidos com prazo no SR2 e no SR3, sem resposta escrita; a PSW resolveu o impasse com entrega e a equipe reduziu o escopo | SC-01 e SC-02 retiradas; SC-06 adotada; as demais na ciência | Encerrado |
| RG06 | Regra de tolerância confusa | **Não medido** | Os testes com usuários saíram do escopo (SC-06); a tolerância não aparece ao motorista (Q-05) | Sem usuário, não há como medir | Fechado pela SC-06; Q-05 fica como limitação |
| RG07 | Dados do piloto insuficientes | **Ocorreu** | O piloto saiu do escopo (SC-06) | Metas do termo fora desta fase | Fechado pela SC-06 |
| RG08 | Dado pessoal real fora do acordo | **Não ocorreu** | `db.json` com dados fictícios; os locais do Google são dados públicos | — | Encerrado |
| OP01 | Reaproveitar o painel D04 | Não ocorreu | — | — | Encerrado (SR3) |
| RN01 | A PSW não trabalha fora da aula | **Não ocorreu** | A PSW recusou o corte e entregou de 19/11 a 01/12 | M2 demonstrado na data | Encerrado |
| RN02 | A decisão D1 sai tarde | **Ocorreu**, sem efeito | A PSW manteve o escopo; a gestão retirou a SC-01 | — | Encerrado |
| RN03 | A perda de reservas se repete na demonstração | **Não ocorreu** | O `json-server` saiu, e os dados foram para o PostgreSQL | Q-23 fechada | Encerrado |
| RN04 | O mapa não é demonstrável | **Não ocorreu** | Chave do Google configurada em 30/11 | Busca demonstrada | Encerrado |
| OP02 | Reaproveitar o plano de banco e os *payloads* | **Ocorreu em parte** | Os *payloads* do `db.json` foram reaproveitados; o banco mudou para PostgreSQL | D11 em 2 dias | Encerrado |

**Contagem:** 19 itens. Das 17 ameaças, 9 ocorreram (RT01, RT03, RT04, RG01, RG02, RG03, RG05, RG07 e RN02), 6 não ocorreram (RT02, RG04, RG08, RN01, RN03 e RN04) e 2 não puderam ser medidas e encerram como limitação (RT05 e RG06). Das 2 oportunidades, OP01 não ocorreu e OP02 foi aproveitada em parte.

**Risco que passa para quem fica com o sistema:** custo do Google Cloud. A chave do Maps está ativa no Render, e cada pesquisa consulta o Places e calcula até dez rotas, como diz o próprio manual de operação. Não é risco do projeto, que encerra, mas precisa de dono (Q-34).

## 8. Qualidade

### 8.1 Pacotes do M2 contra a definição de pronto

| Pacote | Critério do dicionário | Sobe pelo manual | Sem defeito crítico | Revisão por par | Na branch principal |
|---|---|---|---|---|---|
| 1.3.3 e 1.3.4 | Passou (com M-11) | Sim | Sim | Não registrada | Sim |
| 1.5.1 | Passou | Sim | Sim | Não registrada | Sim |
| 1.5.2 | Passou | Sim | Sim | Não registrada | Sim |
| 1.5.4 | Não passou | Sim | **Não** (Q-32) | Não registrada | Sim |
| 1.5.5 | Parcial | Só no modo arquivo | Sim | *Merge* por outro aluno (PR #5) | Sim |
| 1.5.6 | Parcial | Sim | Sim | Não registrada | Sim |
| 1.6.1 | Passou | Sim | Sim | Não registrada | Sim |
| 1.6.2 | Parcial | Sim | **Não** (Q-31) | Não registrada | Sim |
| 1.6.4 | Passou | — | — | — | — |

### 8.2 Defeitos no encerramento

| Classe | Defeito | Questão | Desfecho |
|---|---|---|---|
| Crítico (SR3) | 5 reservas sumiram da API sem `DELETE` | Q-23 | **Fechado**: o `json-server` saiu, e os dados foram para o PostgreSQL |
| Crítico (SR3) | Campo de horário coberto pelo seletor de veículo | Q-12 | **Fechado**: o fluxo de reserva foi refeito em 01/12 e demonstrado |
| Crítico (SR3) | Nota fixa no `db.json` apresentada como avaliação | Q-07 | **Fechado em parte**: a nota agora vem do Google, mas a tela não diz a fonte, e não existe avaliação própria |
| **Crítico (novo)** | No modo PostgreSQL, a tela não cria reserva nova: o pagamento fica "não configurado", e o simulador só liga no modo arquivo | Q-31 | Limitação conhecida |
| **Maior (novo)** | Conflito de reserva conferido só no navegador; o servidor aceita duas reservas na mesma vaga e período | Q-32 | Limitação conhecida |
| Maior | Tolerância não aparece ao motorista; sem cancelamento por tolerância | Q-05 | Limitação conhecida |
| Maior | Reserva no PostgreSQL nasce confirmada | Q-06 | Fechado em parte: o estado pendente existe no simulador |
| Maior | Parceiro sem reservas recebidas e sem remover estacionamento na tela | Q-01, Q-02 | Limitação conhecida |
| Maior | Busca sem disponibilidade na lista | Q-03 | Limitação conhecida |
| Menor | Resíduos de teste nos dados de demonstração ("(Teste)") | Q-10 | Limitação conhecida |
| Menor | Mensagem com `npm.cmd start` | Q-24 | **Fechado**: a mensagem saiu do código |

**Qualidade da gestão:**
- O SR4 e o termo saíram no dia seguinte à demonstração.
- As horas da PSW de S14 a S16 foram estimadas pelo volume dos commits, porque o apontamento proposto no SR3 não aconteceu (Q-36).

## 9. Questões e mudanças

### 9.1 Registro de questões, situação final

Nenhuma questão fica aberta como feita. Cada uma está fechada, convertida em limitação conhecida (o que o produto não faz, sem dono neste projeto) ou listada como pendência do encerramento, com dono e prazo.

| ID | Questão | Situação final |
|---|---|---|
| Q-01, Q-02 | Sem remoção de estacionamento na tela; parceiro sem reservas recebidas | Limitação conhecida |
| Q-03, Q-04 | Busca sem disponibilidade; mapa dependia de chave | Q-03: limitação conhecida. Q-04: **fechada** (chave em 30/11) |
| Q-05, Q-06 | Tolerância não informada; sem estado pendente | Q-05: limitação conhecida. Q-06: fechada em parte (simulador) |
| Q-07 | Avaliação inexistente; nota fixa que engana | Fechada em parte: nota real do Google, sem fonte na tela; avaliação própria é limitação conhecida |
| Q-08 | Demonstração do M1 sem roteiro | **Fechada sem efeito**: superada pela demonstração do M2 |
| Q-09 | Reverificação do M1 | **Fechada**: reverificado neste relatório (seção 3.1) |
| Q-10, Q-11 | Resíduos de teste; dado real no mock | Q-10: limitação conhecida. Q-11: **fechada** (dados fictícios) |
| Q-12 | Reserva não avançava | **Fechada** |
| Q-13 | Atraso no caminho crítico | **Fechada**: M2 demonstrado em 01/12, com escopo parcial |
| Q-14 | Custo acima do planejado | **Fechada como lição** (L-02): custo final de 426,9 h, +2,6% sobre a linha de base ajustada e dentro do orçamento total |
| Q-15 | Sem hora apontada | **Fechada**: Daniel passa a 5 h por semana; Walter não participou e trancou o curso; lição L-02 |
| Q-16 | PSW abaixo da carga | **Fechada**: a PSW retomou em 19/11; Walter fica registrado em RG02 |
| Q-17 | 35 h sem atividade identificada | **Fechada como lição**: horas sem valor |
| Q-18 | Backend bloqueado pela regra do aceite do M1 | **Fechada**: a correção da AV1 valeu como aceite parcial do M1 (SC-02 retirada) |
| Q-19 | Parceiros e usabilidade não iniciados | **Fechada pela SC-06**: G07 a G11 eliminadas do escopo |
| Q-20, Q-21 | G02 e G04; aceite do M1 | Fechadas no SR3 |
| Q-22 | M-10 só verbal | **Pendência do encerramento**: a ciência do termo confirma a M-10 por escrito |
| Q-23 | Reservas sumiram da API | **Fechada** |
| Q-24 | Mensagem com comando errado | **Fechada** |
| Q-25 | Nenhuma revisão por par | **Fechada como lição** (L-05) |
| Q-26 | Comunicação fora do canal do plano | **Fechada como lição** (L-04) |
| Q-27 | Matriz de engajamento não revisada | **Fechada**: revisada neste relatório (seção 5) |
| Q-28 | Correção do SR2 | Fechada no SR3 |
| Q-29 | Recado de 16/11 sobre escopo | **Fechada**: a PSW manteve o escopo e a gestão retirou a SC-01 |
| Q-30 | Gestão acima do planejado sem evento nomeado | **Fechada como lição** (L-02): 200 h fora da aula contra 136 h no encerramento |
| **Q-31** | Reserva nova bloqueada no modo PostgreSQL | **Nova**: limitação conhecida |
| **Q-32** | Conflito de reserva sem checagem no servidor | **Nova**: limitação conhecida |
| **Q-33** | Banco trocado sem pedido de mudança (M-11) | **Nova**: pendência do encerramento (ratificação) |
| **Q-34** | Chave do Google Maps com cobrança, sem dono depois do projeto | **Nova**: pendência do encerramento |
| **Q-35** | M2 dado como finalizado só de forma verbal | **Nova**: pendência do encerramento (aceite escrito) |
| **Q-36** | Horas da PSW de S14 a S16 estimadas pelo volume dos commits | **Nova**: fechada como lição (L-02) |
| **Q-37** | **Correção do SR3:** as horas da gestão incluíam 2 ou 3 h de aula por semana (325 h → 162,5 h até a S13) | **Nova**: fechada; o CR deste relatório já usa só as horas fora da aula |

### 9.2 Registro de mudanças, situação final

| ID | Mudança | Situação final |
|---|---|---|
| M-01 a M-07 | Funcionalidades fora da EAP (denúncias, aprovação de parceiros, cartões salvos, estorno, tarifas por faixa, veículos, cadastro de administrador) | Sem decisão; a recomendação da SC-05 vai para a ciência: manter fora do aceite, sem retirar o código |
| M-08 | TanStack Query, React Hook Form e Zod no lugar de Redux | Sem decisão; a SC-03 vai para a ciência com recomendação de aprovar (30/30 na AV1) |
| M-09 | Google Maps no lugar de Leaflet | Sem decisão; a SC-04 vai para a ciência. A chave foi obtida, e o mapa foi demonstrado |
| **M-10** | M2 em 01/12/2026 | **Aprovada** (verbal); incorporada; a ciência do termo confirma por escrito |
| **M-11** | **PostgreSQL com Prisma no lugar de MongoDB** (nova) | Feita sem pedido e informada à gestão em 23/11 (P-12); vai para a ciência com recomendação de ratificar, porque o critério de persistência foi cumprido |
| SC-01 | Reduzir o escopo do M2 | **Retirada** pela gestão: a PSW manteve o escopo e retomou em 19/11 |
| SC-02 | Backend antes do aceite completo do M1 | **Retirada**: a correção da AV1 valeu como aceite parcial do M1 |
| SC-06 | Eliminar G07 a G11 (parceiros, piloto, usabilidade e relatório do piloto) | **Adotada**: escopo reduzido, porque a equipe desistiu dos parceiros nesta fase e a demonstração não ficou pronta a tempo de testes com usuários. A ciência do termo registra a aprovação do patrocinador |

## 10. Situação das ações do SR3

| # | Ação | Dono | Prazo | Situação | Efeito |
|---:|---|---|---|---|---|
| 1 | Síntese ao professor por e-mail, com D1 a D6 | Ana Clara | 17/11 | Sem registro | Decisões sem resposta escrita |
| 2 | Contato direto com Walter | Ana Clara | 17/11 | Sem registro de resposta | Walter não participou e trancou o curso |
| 3 | Avisar a PSW que o escopo dependia da D1 | Juan | 17/11 | Superada | A PSW manteve o escopo; SC-01 retirada |
| 4 | Reunião conjunta com transcrição | Juan e Ana Clara | 18/11 | Não feita | O acompanhamento foi feito pelo repositório e por 3 conversas no grupo (P-12 a P-14) |
| 5 | Iniciar D11 | Fernando | 18/11 | **Feita em 19/11** | Backend começou; D11 concluída em 21/11 |
| 6 | Investigar a perda de reservas (Q-23) | Ricardo | 20/11 | **Superada** | A troca do `json-server` pelo PostgreSQL eliminou o defeito |
| 7 | Revisão cruzada da seção 9 do plano | Manuela | 18/11 | Sem registro | — |
| 8 | Apontamento semanal por pessoa e atividade | Todos | 20/11 e 27/11 | **Não feita** | Horas de S14 a S16 só pelos commits (Q-36) |
| 9 | Atualizar matriz de engajamento e riscos | Maria Luisa e Ana Clara | 20/11 e 27/11 | **Feita neste relatório** | Seções 5 e 7 |
| 10 | Alinhamento da gestão 2 vezes por semana, com ata | Ana Clara | A partir de 17/11 | Sem ata registrada | — |
| 11 | Sem retorno de Walter, comunicar e redistribuir | Ana Clara | 20/11 | **Feita em parte**: a redistribuição aconteceu (D15 com Ricardo) | O comunicado ao patrocinador não tem registro |
| 12 | Congelar o escopo e demonstrar | Daniel | 29/11 e 01/12 | **Feita**: demonstração em 01/12 | O congelamento só ocorreu no próprio dia (último commit às 19h26) |

## 11. Decisões pedidas ao patrocinador, no encerramento

Todas cabem na ciência do termo de encerramento e não custam horas:

1. **Aceite escrito do M2**, com a lista do que passou e do que ficou pendente (termo, seção 2).
2. **Confirmar por escrito a M-10.**
3. **Ratificar ou recusar as mudanças sem decisão:** M-08 (SC-03), M-09 (SC-04), M-01 a M-07 (SC-05) e M-11.
4. **Registrar a aprovação da redução de escopo** (SC-06): G07 a G11 eliminadas, e as metas de negócio do termo de abertura ficam para uma fase futura.

## 12. Próximas ações: encerramento

| # | Ação | Responsável | Prazo |
|---:|---|---|---|
| 1 | Enviar o termo de encerramento ao professor, por e-mail institucional, pedindo a ciência e as decisões da seção 11 | Ana Clara | 03/12 |
| 2 | Confirmar a demonstração de 01/12 no termo, como representante da PSW | Daniel | 03/12 |
| 3 | Decidir o destino da chave do Google Maps, do serviço no Render e do banco: desligar ou limitar o orçamento (Q-34) | Daniel | 04/12 |
| 4 | Publicar os documentos finais em `docsGerencia/`, com o índice (`README.md`) | Beatriz | 04/12 |

---

## Anexo — Evidências

| Evidência | Onde | O que comprova |
|---|---|---|
| Histórico do repositório da PSW | github.com/DanDezerto/FluxoPark, consultado em 02/12: 31 commits; Daniel 15, Fernando 6, Ricardo 5, Beatriz 5, Walter 0; último commit em 01/12, 19h26 | Datas reais, autoria, horas pelos commits e ausência de Walter |
| Código do último commit (`fbb346b`) | `backend/`, `frontend/`, `backend/prisma/schema.prisma` | Verificação dos pacotes do M2 (seção 3.2) e os achados Q-31 e Q-32 |
| Manuais | `MANUAL_INSTALACAO.md`, `MANUAL_OPERACAO.md`, `MANUAL_USUARIO.md` | Instruções de execução (1.7.3) e transição |
| Demonstração final | 01/12/2026, em aula | M2 dado como finalizado pelo professor (verbal) |
| Atas gestão–PSW P-01 a P-11 e atas da gestão G-01 a G-07 | [atas-gestao-psw-fluxopark.md](atas-gestao-psw-fluxopark.md) e [atas-gestao-interna-fluxopark.md](atas-gestao-interna-fluxopark.md) | Comunicação até 16/11, incluindo a oferta de redução de escopo |
| Atas gestão–PSW P-12 a P-14 | [atas-gestao-psw-fluxopark.md](atas-gestao-psw-fluxopark.md), feitas a partir do registro escrito das conversas | Andamento de 23/11, confirmação da entrega em 01/12, versão final declarada e ausência de retorno do professor em 02/12 |
| Correção da AV1 | Documento do professor | Aceite parcial do M1 |
| SR1, SR2 e SR3 | [status-report-1-fluxopark.md](status-report-1-fluxopark.md), [status-report-2-fluxopark.md](status-report-2-fluxopark.md) e [status-report-3-fluxopark.md](status-report-3-fluxopark.md), entregues em 12/10, 02/11 e 16/11 | Linha do tempo das decisões pedidas |
| Plano de projeto v3.0 (final) | [plano-de-projeto-fluxopark.md](plano-de-projeto-fluxopark.md) | Linha de base final, com a M-10 e a SC-06 incorporadas |
