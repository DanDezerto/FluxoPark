# Status Report 3 — Execução, monitoramento e controle (FluxoPark)

| Campo | Informação |
|---|---|
| **Projeto** | FluxoPark |
| **Relatório** | Status Report 3. Consolida o SR1 (escopo) e o SR2 (cronograma e valor agregado), atualizados, e acrescenta partes interessadas, comunicações, riscos, qualidade e mudanças |
| **Data de status** | **16/11/2026** |
| **Corte dos números** | Horas até o fim da S13 (15/11/2026). Valor agregado pelo que estava verificado em 16/11 |
| **Período coberto** | S1 a S13 (17/08 a 15/11/2026). Desde o SR2: 03/11 a 16/11/2026 |
| **Linha de base** | A aprovada na AV1 (plano, dicionário e termo v2.0). O plano v2.1 (16/11) só completa G02 e G04 e não muda escopo, prazo nem custo |
| **Mudanças aprovadas** | **M-10:** M2 em **01/12/2026**, declarada pelo professor em aula; é limite rígido pelo fim do período letivo. M-01 a M-09 continuam sem decisão, então vale o plano original nessas partes |
| **Patrocinador** | Prof. Diogo Silveira Mendonça |
| **Elaborado por** | Equipe de gestão: Ana Clara (gerente), Beatriz, Juan, Manuela e Maria Luiza |
| **Evidências** | [Atas gestão–PSW](atas-gestao-psw-fluxopark.md) (P-01 a P-11); [atas da gestão](atas-gestao-interna-fluxopark.md) (G-01 a G-07); histórico do repositório da PSW (consultado em 16/11); correção da AV1 da PSW feita pelo professor |

## 1. Respostas às perguntas do controle

| Pergunta | Resposta | Número |
|---|---|---|
| A pessoa está na posição planejada? | **Não.** | Só 1 de 6 partes está na posição planejada, o provedor de pagamento, que já era planejado como neutro. A PSW está **neutra** desde a AV1, contra **líder** planejado. Parceiros e motoristas continuam **desinformados** (seção 5) |
| O recado chegou a quem devia? | **Em parte.** | Das 5 linhas de comunicação do plano, 2 funcionaram e 3 nunca começaram (parceiros, motoristas, provedor). Na PSW, 2 de 4 alunos respondem; Walter nunca respondeu. O canal usado não é o do plano (seção 6) |
| A resposta ocorreu e reduziu o risco? | **Não.** | **8 de 13** ameaças ocorreram, e nenhuma contingência foi executada por completo (seção 7) |
| O caminho crítico entrega o M2 em 01/12? | **Não.** | Com o escopo completo, o M2 sai em **10/01/2027**, 40 dias depois. A opção C do SR2 também não cabe (50 h para 40 h); só um M2 de até 40 h de PSW cabe (seções 4.3 e 11) |
| O valor agregado mostra ritmo e custo planejados? | **Não.** | **IDP = 154,4 ÷ 476 = 0,32** e **IDC = 154,4 ÷ 416 = 0,37** (seção 4.5) |
| As horas que faltam cabem até o M2? | **Não.** | PSW: **40 h** de capacidade para **141,6 h** restantes. Gestão: **50 h** para **180 h**, ou 56 h se a SC-06 for aprovada (seção 4.7) |

## 2. Situação geral

| Área | Situação | Número | Justificativa |
|---|---|---|---|
| Escopo | **VERMELHO** | 3 de 7 pacotes do M1 aceitos (1.4.2, 1.4.4 e 1.4.6), mais a base técnica (D03); 0 de 8 atividades do backend iniciadas; 0 commits de código desde 06/10 | A correção da AV1 aceitou reserva e pagamento e confirmou as outras falhas do SR1. Nada novo da PSW desde a AV1 |
| Prazo | **VERMELHO** | M2 previsto em 10/01/2027, contra 01/12/2026: +40 dias; IDP 0,32 | A aceitação de D03 e D07 compensou as duas semanas sem trabalho, mas o M2 completo continua fora do período letivo |
| Custo | **VERMELHO** | ENT de 737,6 h contra 540 h da linha de base (+36,6%); IDC 0,37 | 416 h gastas para 154,4 h de valor. O CR da PSW está subestimado, porque dois alunos não apontam horas |
| Partes interessadas | **VERMELHO** | 1 de 6 partes na posição planejada | PSW neutra, Walter sem participação comprovada; parceiros e motoristas nunca contatados |
| Comunicações | **AMARELO** | 2 de 5 linhas funcionando; 11 conversas com a PSW em 10 semanas, contra cerca de 39 alinhamentos previstos | As entregas ao patrocinador saíram no prazo, mas o canal com a PSW é informal e reativo |
| Riscos | **VERMELHO** | 8 de 13 ameaças ocorreram; 0 contingências completas | O conjunto não cabe no semestre sem corte de escopo |
| Qualidade | **VERMELHO** | 3 defeitos críticos abertos (Q-07, Q-12, Q-23); nenhuma revisão por par registrada | Pela definição de pronto do plano v2.1, só 1.4.2 está pronto: 1.4.4 e 1.4.6 foram aceitos, mas têm defeito crítico aberto |

## 3. Escopo: atualização do SR1

**Correção da AV1 da PSW.** O professor avaliou o M1 por escrito. Notas: Daniel 92, Ricardo 92, Fernando 88, Walter 52. A parte comum ficou em 52/60:
- stack: 30/30;
- escopo: 22/30, com CRUD de estacionamento 4/5, CRUD de vaga 5/5, pesquisar destino 3/5, reserva e pagamento 5/5, gestão de reservas 5/5 e avaliação 0/5.

Essa avaliação concorda com o SR1 e muda três pontos:
- **Aceitas pelo professor:** reserva e pagamento (D07, nota cheia) e a base técnica (D03, stack 30/30). Pelo dicionário, 1.4.4 ainda pede tolerância visível e estado pendente; esses itens seguem como defeitos (Q-05, Q-06), mas o aceite é decisão do patrocinador.
- **Q-12 não foi reproduzido:** o professor completou a reserva (FP-980DBEC1). Ele achou a causa provável do botão "Revisar solicitação" que não avança: a lista de horas fica coberta pelo seletor de veículo, então o horário não é preenchido.
- **Defeito novo:** 5 reservas sumiram da API uma vez, sem nenhum `DELETE` no log (Q-23).

| Pacote | SR1 | Correção da AV1 | Situação em 16/11 | Questões |
|---|---|---|---|---|
| 1.4.1 Painel do parceiro | Falhou | Sem remoção de estacionamento; vaga com CRUD completo | **Pendente** | Q-01, Q-02 |
| 1.4.2 Perfis | Passou | — | **Verificado e aceito** | — |
| 1.4.3 Busca | Falhou | O texto do destino não filtra o resultado | **Pendente** | Q-03, Q-04 |
| 1.4.4 Reserva e pagamento | Falhou | 5/5: a reserva funciona, mas nasce confirmada | **Aceito pelo professor**; tolerância e estado pendente seguem como defeitos | Q-05, Q-06, Q-12, Q-23 |
| 1.4.5 Avaliação e histórico | Falhou | Histórico verificado; avaliação 0 | **Pendente** (avaliação) | Q-07 |
| 1.4.6 Frontend no `json-server` | Passou | API sobe na porta 3000 | **Verificado e aceito** | Q-23 (integridade) |
| 1.4.7 Demonstração | Não demonstrado | — | **Não demonstrado** | Q-08 |
| 1.3.1 e 1.3.2 Base técnica (D03) | — | Stack 30/30 | **Aceita pelo professor** | — |
| 1.3.3 a 1.6.4 (backend e integração) | — | — | **Não iniciados**: nenhum commit de código desde 06/10. O que existe é uma nota de 5 linhas sobre MongoDB (13/10, branch sem merge) | Q-13, Q-18 |
| 1.2.4 Regras de negócio | — | — | **Verificado em 16/11** (plano v2.1, um exemplo por regra) | Q-20 fechada |
| 1.1.4 e 1.1.5 Parceiros e usabilidade | — | — | **Falharam no prazo**; nada iniciado; cancelamento pedido (SC-06) | Q-19 |

## 4. Cronograma, caminho crítico e valor agregado

### 4.1 Calendário

| Semana | S12 | S13 | S14 | S15 | S16 (M2) |
|---|---|---|---|---|---|
| Datas | 02–08/11 | 09–15/11 | 16–22/11 | 23–29/11 | 30/11–**01/12** |

- Nenhuma terça (dia da aula de PSW) até 01/12 cai em feriado.
- O trabalho precisa acabar até 29/11. Os dias 30/11 e 01/12 ficam para verificar e demonstrar.

### 4.2 Cronograma das atividades

A duração restante vem do cronograma previsto da seção 4.3 (escopo completo). As datas planejadas são as da AV1; a M-10 alterou só a data do M2. Nas atividades do M1 (D01 a D10), a coluna "Situação" segue a correção da AV1 da PSW, que é a avaliação escrita do M1 feita pelo professor: entregas com nota cheia contam como aceitas pelo patrocinador.

| ID | Atividade | Responsável | Início plan. | Fim plan. | Início real | Fim real | Duração restante | Situação |
|---|---|---|---|---|---|---|---|---|
| D01 | Protótipo HTML e CSS | Ana Clara | 17/08 | 30/08 | não registrado | — | 2 sem. (S16–S17) | Em andamento: não avaliada na correção; sem aprovação registrada |
| D02 | Modelo de dados e contratos | Ana Clara | 24/08 | 30/08 | não registrado | — | 1 sem. (S16) | Em andamento: não avaliada na correção; verificação depende da API |
| D03 | React e `json-server` | Fernando | 31/08 | 06/09 | não registrado | 06/10 | 0 | **Aceita pelo professor**: stack 30/30 na correção da AV1, inclusive React e JSON Server |
| D04 | Painel do parceiro | Fernando | 31/08 | 13/09 | não registrado | — | 1 sem. (S14) | **Parcial**: CRUD de vaga 5/5; CRUD de estacionamento 4/5 (sem exclusão); reservas recebidas pelo parceiro não avaliadas |
| D05 | Perfis de acesso | Walter | 07/09 | 20/09 | não registrado | 06/10 | 0 | **Concluída e verificada** no SR1; a correção da AV1 não avaliou perfis |
| D06 | Busca e comparação | Ricardo | 14/09 | 27/09 | não registrado | — | 2 sem. (S14–S15) | **Parcial**: pesquisar destino 3/5 (o destino não filtra o resultado) |
| D07 | Reserva e pagamento simulado | Daniel | 21/09 | 04/10 | não registrado | 06/10 | 0 | **Aceita pelo professor**: reserva e pagamento 5/5. A régua da correção não cobra tolerância visível nem estado pendente, que seguem abertos em Q-05 e Q-06 |
| D08 | Avaliação e histórico | Walter | 28/09 | 11/10 | não registrado | — | 2 sem. (S15–S16) | **Parcial**: histórico e cancelamento 5/5; avaliação 0/5 |
| D09 | Fluxos no `json-server` | Ricardo | 05/10 | 11/10 | não registrado | 06/10 | 0 | **Aceita pelo professor**: API em JSON Server e proxy do Vite 5/5; já verificada no SR1 |
| D10 | Demonstrar o M1 | Daniel | 05/10 | 11/10 | demonstração na AV1 | — | 1 sem. (S16) | Em andamento: não avaliada na correção; sem roteiro nem documento de limitações |
| **M1** | **Frontend aceito** | Patrocinador | — | 11/10 | — | avaliado na correção da AV1 | — | **Aceito em parte**: D03, D05, D07 e D09 aceitas; D04, D06 e D08 parciais; D01, D02 e D10 não avaliadas. Aceite do restante previsto no fim da S17 |
| D11 | Express e MongoDB | Fernando | 12/10 | 18/10 | — | — | 1 sem. (S18) | Não iniciada, atrasada |
| D12 | APIs de estacionamento, vaga e perfis | Ricardo | 12/10 | 25/10 | — | — | 2 sem. (S18–S19) | Não iniciada, atrasada |
| D13 | API de busca e reserva | Walter / Daniel | 19/10 | 01/11 | — | — | 1 sem. (S19) | Não iniciada, atrasada |
| D14 | Frontend na API própria | Daniel | 19/10 | 01/11 | — | — | 2 sem. (S19–S20) | Não iniciada, atrasada |
| D15 | Gateway em *sandbox* | Walter | 26/10 | 08/11 | — | — | 1 sem. (S20) | Não iniciada, atrasada |
| D16 | Cancelamento automático | Daniel | 02/11 | 08/11 | — | — | 1 sem. (S20) | Não iniciada, atrasada |
| D17 | API de avaliações | Fernando | 02/11 | 08/11 | — | — | 1 sem. (S20) | Não iniciada, atrasada |
| D18 | Integrar e demonstrar | Daniel | 02/11 | 08/11 | — | — | 1 sem. (S21) | Não iniciada, atrasada |
| G01 | Caso de negócio e termo | Ana Clara | 17/08 | 30/08 | 05/09 (G-02) | 04/10 | 0 | **Concluída** |
| G02 | Escopo, EAP, dicionário e requisitos | Ana Clara | 24/08 | 13/09 | 28/09 (G-04) | **16/11** | 0 | **Concluída** (exemplos das regras) |
| G03 | Cronograma e orçamento | Ana Clara | 07/09 | 27/09 | 28/09 (G-04) | 04/10 | 0 | **Concluída** |
| G04 | Riscos, partes, comunicação e qualidade | Ana Clara | 14/09 | 04/10 | 28/09 (G-04) | **16/11** | 0 | **Concluída** (plano de qualidade) |
| G05 | Entregar a AV1 | Ana Clara | 28/09 | 11/10 | 03/10 (G-05) | 05/10 | 0 | **Concluída** |
| G06 | Acompanhamento | Ana Clara | 17/08 | 08/11 | não registrado | — | 8 sem. (S14–S21) | Em andamento |
| G07 | Parceiros e termo de adesão | Ana Clara | 17/08 | 27/09 | — | — | 2 sem. (S14–S15) | Não iniciada, atrasada; cancelamento pedido (SC-06) |
| G08 | Piloto | Ana Clara | 28/09 | 08/11 | — | — | 3 sem. (S16–S18) | Não iniciada, atrasada; cancelamento pedido (SC-06) |
| G09 | 1ª usabilidade | Ana Clara | 24/08 | 13/09 | — | — | 2 sem. (S15–S16) | Não iniciada, atrasada; cancelamento pedido (SC-06) |
| G10 | 2ª usabilidade | Ana Clara | 05/10 | 08/11 | — | — | 2 sem. (S18–S19) | Não iniciada, atrasada; cancelamento pedido (SC-06) |
| G11 | Relatório do piloto | Ana Clara | 12/10 | 08/11 | — | — | 1 sem. (S19) | Não iniciada, atrasada; cancelamento pedido (SC-06) |
| G12 | Encerramento | Ana Clara | 12/10 | 08/11 | — | — | 2 sem. (S20–S21) | Não iniciada, atrasada |
| **M2** | **Sistema integrado** | Patrocinador | — | **01/12** (M-10) | — | — | — | **Previsto em 10/01/2027** |

### 4.3 Caminho crítico e data prevista do M2

**Premissas:**
- Esforço restante = planejado − VA, enquanto a PSW não reestima.
- Capacidade de 20 h de PSW por semana (calendário).
- O backend só começa depois do aceite do M1, regra da seção 8 do plano que nenhuma mudança alterou.
- D03 e D07 saem do retrabalho, porque o professor as aceitou.

**Caminho crítico:** D04 → D06 → D08 e D10 → D02 → D01 → aceite do M1 → D11 → D12 → D13 → D14, D15 e D16 → D18 → M2.

| Semana | Trabalho PSW previsto (h) | Acumulado |
|---|---|---:|
| S14 (16–22/11) | D04 17,6 + D06 2,4 | 20,0 |
| S15 (23–29/11) | D06 18,4 + D08 1,6 | 40,0 |
| S16 (30/11–06/12) | D08 6,4 + D10 4,8 + D02 6,4 + D01 2,4 | 60,0 |
| S17 (07–13/12) | D01 13,6 → aceite do M1 (6,4 h ociosas: o backend ainda não pode começar) | 73,6 |
| S18 (14–20/12) | D11 8,0 + D12 12,0 | 93,6 |
| S19 (21–27/12) | D12 2,0 + D13 12,0 + D14 6,0 | 113,6 |
| S20 (28/12–03/01) | D14 2,0 + D15 10,0 + D16 4,0 + D17 4,0 | 133,6 |
| S21 (04–10/01) | D18 8,0 → **M2** | 141,6 |

**M2 previsto: 10/01/2027**, 40 dias depois do limite de 01/12. É a mesma data do SR2: a aceitação de D03 e D07 tirou 30,4 h do retrabalho e compensou as duas semanas sem trabalho. No ritmo apontado (só Fernando e Ricardo, 7 h por semana), as 141,6 h levariam 21 semanas.

### 4.4 Valor agregado por atividade

**Regra de crédito** (a mesma do SR2):
- concluída e verificada pelo critério do dicionário, ou aceita pelo professor na correção da AV1: 100%;
- em andamento: **20/80**, ou seja, 20% com evidência de início e o restante só com o critério verificado;
- não iniciada: 0%.

**VP:**
- A M-10 mudou só a data do M2. A curva de VP continua a da AV1, em que todo o trabalho estava planejado até a S12.
- Por isso, na S13, VP = ONT = 476 h.

**Medição do CR:**
- Não há apontamento por atividade em nenhuma semana. Em 16/11 o apontamento foi tentado, e a PSW informou que não trabalhou fora da aula.
- As horas foram reconstituídas pela carga declarada:
  - Fernando e Ricardo: 3,5 h por semana (ponto médio das 3–4 h declaradas na ata P-09), da S1 à S13;
  - **Daniel e Walter: sem hora apontada.** Nenhum dos dois declarou horas;
  - gestão: 5 h por semana por pessoa.
- Rateio:
  - S1 a S8: pela alocação do plano;
  - S9 a S13: a PSW fica sem atividade identificada, porque não há entrega;
  - a gestão vai para as atividades executadas, e nas S12 e S13 para G06.

**Correção do SR2:** o SR2 atribuiu 3,5 h por semana também a Daniel e Walter, que nunca declararam horas. Por isso o CR acumulado da PSW cai de 154 h (S1 a S11, no SR2) para 77 h nas mesmas semanas. Somadas as S12 e S13, chega a 91 h. A correção está registrada em Q-28.

**PSW**

| ID | Atividade | Esforço plan. (h) | VP até a S13 (h) | Horas gastas (h) | Esforço restante (h) | Regra e situação | VA (h) |
|---|---|---:|---:|---:|---:|---|---:|
| D01 | Protótipo | 20 | 20 | 10,5 | 16,0 | 20/80: sem verificação | 4,0 |
| D02 | Contratos | 8 | 8 | 3,5 | 6,4 | 20/80 | 1,6 |
| D03 | React e `json-server` | 10 | 10 | 3,5 | 0,0 | 100%: aceita pelo professor (stack 30/30) | 10,0 |
| D04 | Painel do parceiro | 22 | 22 | 7,7 | 17,6 | 20/80: falhou | 4,4 |
| D05 | Perfis | 10 | 10 | 4,2 | 0,0 | 100%: verificada | 10,0 |
| D06 | Busca | 26 | 26 | 8,4 | 20,8 | 20/80: falhou | 5,2 |
| D07 | Reserva e pagamento | 28 | 28 | 9,8 | 0,0 | 100%: aceita pelo professor (5/5) | 28,0 |
| D08 | Avaliação e histórico | 10 | 10 | 3,5 | 8,0 | 20/80: falhou | 2,0 |
| D09 | Fluxos no `json-server` | 8 | 8 | 2,8 | 0,0 | 100%: verificada | 8,0 |
| D10 | Demonstrar o M1 | 6 | 6 | 2,1 | 4,8 | 20/80 | 1,2 |
| D11 | Express e MongoDB | 8 | 8 | 0,0 | 8,0 | 0%: não iniciada | 0,0 |
| D12 | APIs de estacionamento, vaga e perfis | 14 | 14 | 0,0 | 14,0 | 0% | 0,0 |
| D13 | API de busca e reserva | 12 | 12 | 0,0 | 12,0 | 0% | 0,0 |
| D14 | Frontend na API | 8 | 8 | 0,0 | 8,0 | 0% | 0,0 |
| D15 | Gateway | 10 | 10 | 0,0 | 10,0 | 0% | 0,0 |
| D16 | Cancelamento automático | 4 | 4 | 0,0 | 4,0 | 0% | 0,0 |
| D17 | API de avaliações | 4 | 4 | 0,0 | 4,0 | 0% | 0,0 |
| D18 | Integrar e demonstrar | 8 | 8 | 0,0 | 8,0 | 0% | 0,0 |
| — | S9 a S13 sem atividade identificada (Fernando e Ricardo) | — | — | 35,0 | — | Sem valor | — |
| **Total PSW** | | **216** | **216** | **91,0** | **141,6** | | **74,4** |

**Gestão**

| ID | Atividade | Esforço plan. (h) | VP até a S13 (h) | Horas gastas (h) | Esforço restante (h) | Regra e situação | VA (h) |
|---|---|---:|---:|---:|---:|---|---:|
| G01 | Caso de negócio e termo | 10 | 10 | 23,3 | 0,0 | 100% (1.1.1) | 10,0 |
| G02 | Escopo, EAP e requisitos | 18 | 18 | 35,9 | 0,0 | 100%: 1.2.1 e 1.2.4 verificados em 16/11 | 18,0 |
| G03 | Cronograma e orçamento | 18 | 18 | 30,0 | 0,0 | 100% (linha de base aprovada na AV1) | 18,0 |
| G04 | Riscos, partes, comunicação e qualidade | 12 | 12 | 20,5 | 0,0 | 100%: plano de qualidade em 16/11 | 12,0 |
| G05 | Entregar a AV1 | 12 | 12 | 23,2 | 0,0 | 100% (entregue em 05/10) | 12,0 |
| G06 | Acompanhamento | 50 | 50 | 192,1 | 40,0 | 20/80: contínua | 10,0 |
| G07 | Parceiros | 36 | 36 | 0,0 | 36,0 | 0%; cancelamento pedido (SC-06) | 0,0 |
| G08 | Piloto | 34 | 34 | 0,0 | 34,0 | 0%; cancelamento pedido (SC-06) | 0,0 |
| G09 | 1ª usabilidade | 16 | 16 | 0,0 | 16,0 | 0%; cancelamento pedido (SC-06) | 0,0 |
| G10 | 2ª usabilidade | 20 | 20 | 0,0 | 20,0 | 0%; cancelamento pedido (SC-06) | 0,0 |
| G11 | Relatório do piloto | 18 | 18 | 0,0 | 18,0 | 0%; cancelamento pedido (SC-06) | 0,0 |
| G12 | Encerramento | 16 | 16 | 0,0 | 16,0 | 0% | 0,0 |
| **Total gestão** | | **260** | **260** | **325,0** | **180,0** | | **80,0** |

G07 a G11 seguem na linha de base até a decisão da SC-06, como manda a regra de mudanças pendentes. O CR de G06 inclui as S12 e S13 inteiras da gestão (50 h): entrega do SR2, preparação deste relatório e das atas. As horas de 16/11, quando G02 e G04 foram concluídos, não entram no corte.

### 4.5 Totais, variações e índices

| Medida | PSW | Gestão | **Projeto** | Em R$ | De onde saiu |
|---|---:|---:|---:|---:|---|
| ONT | 216 h | 260 h | **476 h** | R$ 8.568,00 | Esforço planejado das atividades (plano 5.2) |
| VP (S13) | 216 h | 260 h | **476 h** | R$ 8.568,00 | Todo o trabalho estava planejado até a S12 |
| VA | 74,4 h | 80 h | **154,4 h** | R$ 2.779,20 | Colunas "VA" das tabelas 4.4 |
| CR | 91 h | 325 h | **416 h** | R$ 7.488,00 | PSW: 2 alunos × 3,5 h × 13 semanas; gestão: 5 × 5 h × 13 semanas |
| VPr = VA − VP | −141,6 h | −180 h | **−321,6 h** | −R$ 5.788,80 | 154,4 − 476 |
| VC = VA − CR | −16,6 h | −245 h | **−261,6 h** | −R$ 4.708,80 | 154,4 − 416 |
| IDP = VA ÷ VP | 0,34 | 0,31 | **0,32** | — | 154,4 ÷ 476 |
| IDC = VA ÷ CR | 0,82 | 0,25 | **0,37** | — | 154,4 ÷ 416 |

**Leitura dos índices:**
- **IDP de 0,32:** de cada 100 h que o plano previa entregar até agora, 32 foram entregues e aceitas.
- **IDC de 0,37:** cada hora gasta gerou 0,37 h de valor.
- **IDC da PSW (0,82):** não é confiável. Metade da equipe não aponta horas, então o CR da PSW está subestimado.
- **Gestão:** gastou 325 h, 65 h acima do planejado, sem fazer as atividades de campo.
- **Se a SC-06 for aprovada:** G07 a G11 saem da linha de base, o ONT e o VP caem para 352 h, e o IDP sobe para 154,4 ÷ 352 = 0,44.

**Sensibilidade:**

| Variação | VA | CR | IDP | IDC | ENT |
|---|---:|---:|---:|---:|---:|
| **Adotado** | 154,4 h | 416 h | 0,32 | 0,37 | 737,6 h |
| Regra 0/100 | 126 h | 416 h | 0,26 | 0,30 | 766 h |
| Regra 50/50 | 197 h | 416 h | 0,41 | 0,47 | 695 h |
| Daniel e Walter a 3,5 h por semana | 154,4 h | 507 h | 0,32 | 0,30 | 828,6 h |

Em todas as linhas os índices ficam abaixo de 0,5 e a ENT passa de 540 h.

### 4.6 Previsão: ENT e EPT

| Item | Fórmula | Conta | Resultado |
|---|---|---|---:|
| **EPT** | ONT − VA | 476 − 154,4 | **321,6 h** (R$ 5.788,80) |
| **ENT** | CR + (ONT − VA) | 416 + 321,6 | **737,6 h** (R$ 13.276,80) |
| ENT por tendência (não adotada) | ONT ÷ IDC | 476 ÷ (154,4 ÷ 416) | 1.282 h |
| ENT se a SC-06 for aprovada | ENT − 124 h de G07 a G11 | 737,6 − 124 | 613,6 h (R$ 11.044,80) |

**Premissa:** o restante sai ao custo planejado. A fórmula por tendência não foi adotada porque a regra 20/80 deprime o IDC.

**Comparação:**
- Linha de base: 540 h (R$ 9.720,00). A ENT passa **197,6 h, +36,6% (R$ 3.556,80)**.
- Orçamento total: R$ 10.400,40. A ENT passa R$ 2.876,40.
- Com a SC-06, a ENT fica 73,6 h acima da linha de base.
- A ENT caiu em relação ao SR2 (805 h) por três motivos: a correção do CR de Daniel e Walter, o VA de G02 e G04 e a aceitação de D03 e D07. O ritmo de trabalho não melhorou.

### 4.7 Recursos: horas por pessoa e capacidade até o M2

| Pessoa | Grupo | Planejado total | Apontado até a S13 | Diferença | Capacidade S14–S15 |
|---|---|---:|---:|---:|---:|
| Daniel | PSW | 54 h | **sem hora apontada** | — | 10 h |
| Fernando | PSW | 54 h | 45,5 h | −8,5 h | 10 h |
| Ricardo | PSW | 54 h | 45,5 h | −8,5 h | 10 h |
| Walter | PSW | 54 h | **sem hora apontada** | — | 10 h |
| **Subtotal PSW** | | **216 h** | **91 h** | | **40 h** |
| Ana Clara | Gestão | 52 h | 65 h | +13 h | 10 h |
| Beatriz | Gestão | 52 h | 65 h | +13 h | 10 h |
| Juan | Gestão | 52 h | 65 h | +13 h | 10 h |
| Manuela | Gestão | 52 h | 65 h | +13 h | 10 h |
| Maria Luiza | Gestão | 52 h | 65 h | +13 h | 10 h |
| **Subtotal gestão** | | **260 h** | **325 h** | **+65 h** | **50 h** |

O planejado da gestão foi dividido igualmente entre as cinco pessoas, porque o plano não tem papéis individuais.

**As horas que faltam não cabem:**
- PSW: 141,6 h para 40 h de capacidade no calendário. No ritmo apontado, são só 14 h (Fernando e Ricardo, 3,5 h × 2 semanas).
- Gestão: 180 h para 50 h. Com a SC-06, restam 56 h (G06 e G12), ou 24 h com o acompanhamento limitado às duas semanas, e isso cabe.

## 5. Partes interessadas: posição planejada contra atual

As classificações seguem as definições da aula:
- **desinformado:** não recebeu o recado previsto;
- **resistente:** recebeu e recusa;
- **neutro:** recebeu e não age;
- **apoiador:** faz a sua parte;
- **líder:** puxa a decisão ou a execução.

A posição planejada é a situação desejada da matriz do plano (seção 7.2), mais o que a parte já deveria ter feito pelas ações da 7.3.

| Parte | Posição planejada (o que faria) | Posição atual (o que fez, com prova) | Classificação | Desvio | Ação (dono, data) |
|---|---|---|---|---|---|
| **Patrocinador** | Líder: decide no prazo, aceita os marcos, responde às mudanças | Avaliou o M1 por escrito (correção da AV1); declarou a M-10 em aula; ajustou a composição da equipe no mesmo dia (G-01). **Não respondeu** às decisões do SR1 (desde 12/10) nem do SR2 (desde 02/11) | **Apoiador** | Decisões de mudança sem resposta (RG05) | Síntese por e-mail institucional com as decisões e o prazo (Ana Clara, 17/11) |
| **Equipe de gestão** | Líder: alinhamento 3 vezes por semana, status toda sexta, artefatos consistentes | Entregou AV1 (05/10), SR1 (12/10), SR2 (02/11) e SR3 (16/11) no prazo; dividiu os papéis em 28/09 (G-04); completou G02 e G04 em 16/11. Não fez as atividades de campo (G07 a G12) nem o alinhamento contínuo | **Apoiador** | Coordenação só perto dos prazos; dois membros relataram não entender o material (G-05, G-07) | Alinhamento de 15 min 2 vezes por semana até o M2, com ata (Ana Clara, a partir de 17/11) |
| Ana Clara | Gerente: coordena e registra | Aprova as entregas (G-05 a G-07); perguntou à PSW as horas (P-09) | Apoiador | Não registra riscos e matriz nas semanas previstas | Registro semanal de riscos e partes (20/11 e 27/11) |
| Beatriz | Executa a sua parte | Puxou as tarefas da AV1; redigiu termo, caso de negócio, rede, prazo e orçamento; 5 commits (14/10) | Apoiador | — | — |
| Juan | Executa a sua parte | Escopo e EAP; revisa e entrega AV1, SR1, SR2 e SR3; ponte com a PSW (P-06, P-08, P-11) | Apoiador | — | Avisar a PSW que o escopo depende da D1 (17/11) |
| Manuela | Executa a sua parte | Riscos e reserva; versão inicial do SR2 (G-07) | Apoiador | Relatou dificuldade com as instruções | Revisar a seção 9 do plano (18/11) |
| Maria Luiza | Executa a sua parte | Partes interessadas e cadência; revisões (G-02, G-05) | Apoiador | Relatou dificuldade com os arquivos | Atualizar a matriz de engajamento (20/11) |
| **Equipe PSW** | Líder: planejamento semanal, revisão de código, avisa impedimentos, M2 demonstrável | M1 entregue em 06/10 (3 de 7 pacotes aceitos pelo professor). **Nenhum commit de código desde 06/10.** Avisou antes da AV1 que o painel do parceiro não ficaria pronto (P-06). Em 16/11, a gestão ofereceu negociar com o professor a redução do escopo; a PSW, por Fernando, **não aceitou por enquanto** e disse que vai retomar o trabalho nesta semana. Daniel, Ricardo e Walter não responderam (P-11) | **Neutro** desde a AV1 | Saiu do ritmo: só tempo de aula e só 2 de 4 respondem | Reunião conjunta com transcrição e plano das duas semanas (Juan e Ana Clara, 18/11) |
| Daniel | Apoiador/líder; responsável por 1.4.4, 1.4.7 e 1.6 | 12 commits até 13/10, nota 92 na AV1; depois, só mensagens sobre o repositório (P-08, P-10); fechou o repositório sem aviso em 14/11; não declarou horas | **Neutro** | Sem código e sem resposta às perguntas de horas e andamento | Pedir horas e o plano do banco de dados (Juan, 18/11) |
| Fernando | Apoiador/líder; responsável por 1.3, 1.4.1 e D11 | 4 commits (03 a 06/10), nota 88; **quem mais responde** (39 mensagens); declarou horas; prometeu trabalhar nesta semana | **Apoiador** | Sem commits desde 06/10 | Confirmar o início de D11 (18/11) |
| Ricardo | Apoiador/líder; responsável por 1.4.3, 1.4.6 e 1.5.1 | 3 commits, incluindo o da entrega do M1, nota 92; 21 mensagens; declarou horas | **Neutro** | Só tempo de aula desde a AV1 | Assumir Q-23 (20/11) |
| **Walter** | Apoiador/líder; responsável por 1.4.2, 1.4.5, 1.5.3 e 1.5.5; contato com o provedor de pagamento | **0 commits**, nota 52 ("sem commit, e-mail nem arquivo"); **0 mensagens**; mencionado em 28/09 e 02/11 sem resposta | **Neutro** (recebe no grupo e não age) | Maior desvio individual | Contato direto com tarefa e prazo; sem retorno até 20/11, comunicar o patrocinador e redistribuir (Ana Clara, 17/11) |
| Estacionamentos parceiros | Apoiador: termo de adesão até a S6 | Nenhum contato | **Desinformado** | Total (RG01) | Cancelamento pedido na SC-06 (Ana Clara, decisão até 18/11) |
| Motoristas | Apoiador: usabilidade nas S2–S4 e S11–S12 | Nenhuma sessão | **Desinformado** | Total | Mesmo caso da linha anterior |
| Provedor de pagamento | Neutro: credenciais na S7 | Sem contato | Neutro (posição planejada) | Gatilho de RT01 disparou | Sem ação se a SC-01 adiar D15 |
| Google Maps (fora do plano) | Não previsto (o plano usa Leaflet) | A entrega depende de chave e faturamento; ninguém conseguiu a chave | — | Parte nova sem estratégia | Decidir a SC-04 (M-09) |

**Monitoramento previsto e não feito:** o plano (7.5) mandava revisar a matriz nas S6, S8 e S12. Nenhuma revisão foi registrada (Q-27).

## 6. Comunicações: mensagem enviada e mensagem recebida

| Linha do plano (7.3 e 7.4) | Previsto até a S13 | Enviado (prova) | Recebido e resposta | Desvio |
|---|---|---|---|---|
| **Patrocinador:** síntese de marco, decisão e risco; reunião e registro escrito; quinzenal e no fim das S8 e S12. Dono: Ana Clara | Cerca de 6 sínteses, mais os marcos | Entregas pela tarefa da disciplina: termo e caso de negócio (07/09), AV1 (05/10), SR1 (12/10), SR2 (02/11). Todas enviadas por Juan (G-02, G-05 a G-07) | Recebidas: o M1 foi avaliado (correção da AV1) e a M-10 declarada em aula. **Decisões sem resposta** | Sem síntese quinzenal à parte. O remetente foi Juan, não a dona da mensagem. A decisão vem enterrada no relatório longo |
| **Gestão e PSW:** tarefa, impedimento, aceite e horas; quadro e reunião conjunta; 3 vezes por semana e status de sexta. Dono: Ana Clara | Cerca de 39 alinhamentos e 13 status | **11 conversas escritas** no grupo de mensagens (P-01 a P-11), 10 delas iniciadas pela gestão | Fernando e Ricardo respondem; Daniel só sobre o repositório; Walter nunca. Atrasos: P-04 levou 6 dias, o acesso ao repositório 7 a 8 dias, e P-02 ficou sem retorno | Canal fora do plano, que o professor não aceita como prova; sem reunião conjunta, sem status e sem quadro. As horas só foram pedidas em 02/11 |
| **Equipe de gestão** (7.3): alinhamento 3 vezes por semana e revisão cruzada | Cerca de 39 alinhamentos | 7 conversas perto das entregas (G-01 a G-07); revisão cruzada antes de cada entrega (G-05 a G-07) | Os 5 membros participam | Comunicação reativa às entregas |
| **Estacionamentos parceiros:** contato direto desde a S1. Dono: gestão | Contatos nas S1–S2, S5–S6 e no piloto | Nenhum | — | Não ocorreu |
| **Motoristas:** roteiro guiado nas S2–S4 e S11–S12. Dono: gestão | 2 sessões | Nenhuma | — | Não ocorreu |
| **Provedor de pagamento:** pedido de credenciais na S7 e nas S11–S12. Dono: Walter | 1 pedido | Nenhum | — | Não ocorreu |

**Conteúdo errado ou ruído:**
- **16/11 (P-11), oferta de redução de escopo:**
  - A gestão lembrou que o último commit tinha um mês, perguntou se a PSW conseguiria entregar tudo e **ofereceu negociar com o professor a redução do escopo**.
  - A PSW, por Fernando, **não aceitou por enquanto**: disse que vai trabalhar no projeto nesta semana e tentar cumprir o prazo.
  - A gestão respondeu que o relatório registraria a intenção de seguir com o escopo completo e pediu aviso se ficar inviável.
  - Ajuste: deixar claro à PSW que manter ou cortar o escopo é decisão do patrocinador (D1) (Juan, 17/11).
- **14/11 (P-10):** o repositório foi fechado para a gestão sem aviso e reaberto no mesmo dia.

**Correção do plano de comunicação, a partir de 17/11:**
- Canal oficial: e-mail institucional para pedidos e decisões, e reunião no Meet com transcrição para o alinhamento gestão–PSW.
- O commit no repositório vale como prova do trabalho da PSW.
- A síntese ao patrocinador é enviada pela gerente, em até 5 linhas: data do M2, decisão pedida e risco geral.

## 7. Riscos

### 7.1 Registro linha a linha

| ID | Risco | Situação | Resposta executada | Efeito observado | Reserva |
|---|---|---|---|---|---|
| RT01 | Gateway em *sandbox* atrasa | **Ocorreu**: sem credenciais no início da S11 | Mitigação (pedir credenciais na S7) não feita; contingência (simulador) depende da SC-01 | Nenhum | 5 h, não consumida |
| RT02 | Contrato do mock diverge da API | Aberto | Conferência da S9 não feita (não há API) | A probabilidade sobe | 4 h |
| RT03 | Aprendizagem estoura o pacote | **Ocorreu** (S8: 5 pacotes abertos) | Contingência "concentrar no fluxo essencial" proposta no SR2, sem execução | Nenhum | 8 h, sem registro |
| RT04 | Código com IA defeituoso ou não explicável | **Ocorreu**: há defeitos críticos (Q-07, Q-12, Q-23), um agente de IA no repositório e os PRs foram mesclados pelo próprio autor | Revisão por par não registrada; contingência não feita | Nenhum | 4 h, sem registro |
| RT05 | Reserva simultânea exige retrabalho | **Prioridade sobe**: o professor viu reservas sumirem (Q-23) | Teste da S10 não existe | — | 3 h |
| RG01 | Nenhum parceiro aceita o piloto | **Ocorreu** em 21/09 | Contingência (escalar e replanejar com dados fictícios) só proposta no SR2, 6 semanas depois; fecha se a SC-06 for aprovada | Nenhum | 8 h, não consumida |
| RG02 | Aluno abaixo da carga | **Ocorreu**: PSW só em aula; Daniel e Walter sem horas; Walter sem nenhuma contribuição | Patrocinador comunicado (SR2); contato com Walter e redistribuição propostos neste relatório | Nenhum até agora | 6 h |
| RG03 | Pedido fora da EAP | **Ocorreu** (M-01 a M-09) | Registrado no SR1; decisão pendente | Parcial | 4 h |
| RG04 | Artefato da AV1 rejeitado | **Fechado**: linha de base aprovada; lacunas fechadas em 16/11 | Mitigação feita | Eficaz | 5 h, liberada |
| RG05 | Decisão do patrocinador atrasa | **Ocorreu**: SR1 sem resposta desde 12/10 e SR2 desde 02/11 | Pedido com prazo e opção no SR2; a contingência (escalar) ganha síntese por e-mail em 17/11 | Nenhum até agora | 3 h |
| RG06 | Regra de tolerância confusa | Aberto; probabilidade alta, porque a regra nem aparece (Q-05) | Não | — | 4 h |
| RG07 | Dados do piloto insuficientes | **Ocorreu** (sem parceiro) | Será "relatar só o que foi medido"; fecha se a SC-06 for aprovada | — | 5 h |
| RG08 | Dado pessoal real fora do acordo | Aberto: o mock usa dado comercial real sem acordo (Q-11), contra a regra 9 | Dados fictícios em parte | Parcial | 5 h |
| OP01 | Reaproveitar o painel D04 | **Fechada** (não ocorreu) | — | — | — |

### 7.2 Riscos novos (com causa)

| ID | Risco | Causa | Efeito | Resposta (dono, data) |
|---|---|---|---|---|
| RN01 | A PSW não trabalha fora da aula até o M2 | Duas semanas sem tempo extra (P-09, P-11); Daniel e Walter sem resposta | Nem o M2 mínimo (34 h) cabe; só 14 h no ritmo atual | Escalar ao patrocinador, que também é professor da PSW (D4) (Ana Clara, 17/11) |
| RN02 | A decisão D1 sai tarde | O patrocinador não respondeu ao SR1 nem ao SR2 | Cada semana sem decisão consome metade do prazo que resta | Síntese por e-mail com prazo de resposta em 18/11 (Ana Clara, 17/11) |
| RN03 | A perda de reservas se repete na demonstração | Defeito de persistência do `json-server` visto pelo professor (Q-23) | Demonstração do M2 falha | Investigar e montar o roteiro com dados conferidos (Ricardo, 20/11) |
| RN04 | O mapa não é demonstrável | Dependência de chave e faturamento do Google (M-09) | 1.4.3 continua sem aceite | Decidir a SC-04 (patrocinador, 18/11) |
| OP02 | Reaproveitar o plano de banco de dados do Daniel (13/10) e os *payloads* do `json-server` | Material existente | Acelera D11 e D12 | Explorar no início de D11 (Fernando, 18/11) |

### 7.3 Reserva e semáforo

- **Contingência (64 h):**
  - As fatias dos 8 riscos que ocorreram somam 43 h. O consumo não foi registrado, porque não há apontamento.
  - A gestão gastou 65 h acima do planejado sem evento nomeado. Pela regra do plano, isso não é consumo autorizado (Q-30).
- **Reserva gerencial:** 37,8 h (R$ 680,40), intacta.
- **O conjunto cabe no semestre?** Não. Com o escopo completo, o M2 vai para 10/01/2027.
- **Semáforo de risco: VERMELHO.** 8 de 13 ameaças ocorreram, nenhuma contingência foi executada por completo, e só um M2 de até 40 h de PSW cabe até 01/12.

## 8. Qualidade

O critério de qualidade é o do plano v2.1, seção 9: o critério de aceite do dicionário e a definição de pronto.

### 8.1 Pacotes do M1 contra a definição de pronto

| Pacote | Critério do dicionário | Sobe pelo manual | Sem defeito crítico | Revisão por par | Commit na branch principal |
|---|---|---|---|---|---|
| 1.4.1 | Falhou | Sim | Sim | Não registrada | Sim |
| 1.4.2 | **Passou** | Sim | Sim | Não registrada | Sim |
| 1.4.3 | Falhou | Sim, sem mapa | Sim | Não registrada | Sim |
| 1.4.4 | Falhou no dicionário (tolerância, estado pendente); **aceito pelo professor** | Sim | **Não** (Q-12, Q-23) | Não registrada | Sim |
| 1.4.5 | Falhou | Sim | **Não** (Q-07) | Não registrada | Sim |
| 1.4.6 | **Passou** | Sim | **Não** (Q-23, integridade dos dados) | Não registrada | Sim |
| 1.4.7 | Não demonstrado | — | — | — | — |

Os dois PRs do repositório foram mesclados pelo próprio autor. Nenhum pacote tem revisão por par registrada.

### 8.2 Defeitos abertos, pela classificação do plano

| Classe | Defeito | Questão |
|---|---|---|
| **Crítico** | 5 reservas sumiram da API sem `DELETE` (correção da AV1) | Q-23 |
| **Crítico** | Campo de horário coberto pelo seletor de veículo: o horário não é preenchido e a reserva não avança (causa provável do Q-12) | Q-12 |
| **Crítico** | Nota da busca fixa no `db.json`, apresentada como avaliação dos usuários (engana) | Q-07 |
| Maior | Reserva nasce confirmada, sem estado pendente | Q-06 |
| Maior | Tolerância não informada | Q-05 |
| Maior | Sem remoção de estacionamento; parceiro sem reservas recebidas | Q-01, Q-02 |
| Maior | Busca sem disponibilidade e sem filtro de destino | Q-03 |
| Maior | Mock com dado real e resíduos de teste | Q-10, Q-11 |
| Menor | Mensagem de erro manda rodar `npm.cmd start` | Q-24 |

**Qualidade da gestão:**
- G02 e G04 foram completados com 3 dias de atraso.
- O SR2 usou uma premissa de horas errada para Daniel e Walter, corrigida neste relatório (Q-28).
- A seção 9 do plano ainda precisa de revisão cruzada (Manuela, 18/11).

## 9. Questões e mudanças

### 9.1 Registro de questões

| ID | Questão | Dono | Data | Escopo | Prazo | Custo | Situação |
|---|---|---|---|---|---|---|---|
| Q-01, Q-02 | Sem remoção de estacionamento; parceiro sem reservas | Fernando | 12/10 | REQ-06, REQ-07 | Antes do aceite do M1 | 17,6 h (D04) | Aberta |
| Q-03, Q-04 | Busca sem disponibilidade nem filtro; mapa depende de chave | Ricardo | 12/10 | REQ-01 | — | 20,8 h (D06) | Aberta |
| Q-05, Q-06 | Tolerância não informada; sem estado pendente | Daniel | 12/10 | REQ-03, REQ-04 | — | A estimar | Aberta: D07 aceita pelo professor, mas o defeito continua |
| Q-07 | Avaliação inexistente; nota fixa que engana | Walter | 12/10 | REQ-05 | — | 8 h (D08) | Aberta, crítica |
| Q-08 | Demonstração sem roteiro nem limitações | Daniel | 12/10 | 1.4.7 | — | 4,8 h (D10) | Aberta |
| Q-09 | Reverificação do M1 | Ana Clara | 12/10 | — | — | G06 | Aberta |
| Q-10, Q-11 | Resíduos de teste; dado real no mock | Fernando | 12/10 | 1.3.2; regra 9 | — | 8 h (D03) | Aberta |
| Q-12 | Reserva não avançava no teste da gestão. **Não reproduzido pelo professor**; causa provável: campo de horário coberto pelo seletor de veículo | Daniel (com Fernando, autor do componente) | 12/10, reclassificada em 16/11 | 1.4.4 | — | Dentro de D07 | Aberta, crítica |
| Q-13 | **Atraso no caminho crítico:** M2 em 10/01/2027 contra 01/12 | Ana Clara | 02/11, atualizada | Corte obrigatório | +40 dias | ENT 737,6 h | Aberta |
| Q-14 | **Custo acima do planejado:** CR 416 h para VA 154,4 h | Ana Clara | 02/11, atualizada | — | — | +197,6 h sobre 540 h | Aberta |
| Q-15 | **Sem hora apontada:** Daniel e Walter; ninguém aponta por atividade | Ana Clara | 02/11, atualizada | — | Previsão por regra | CR subestimado | Aberta |
| Q-16 | PSW abaixo da carga (RG02) | Ana Clara; PSW | 02/11 | — | 14 h em 2 semanas contra 40 h | — | Aberta |
| Q-17 | 35 h da PSW (S9 a S13) sem atividade identificada | Ana Clara | 02/11, atualizada | — | — | 35 h sem VA | Aberta |
| Q-18 | Backend bloqueado pela regra do aceite do M1 | Ana Clara | 02/11 | — | Bloqueia D11 | — | Aberta (SC-02) |
| Q-19 | Parceiros e usabilidade não iniciados | Ana Clara | 02/11 | 1.1.4, 1.1.5, 1.7.4 | — | 124 h (G07 a G11) | Aberta: cancelamento pedido (SC-06) |
| Q-20 | G02 e G04 incompletos | Ana Clara | 02/11 | — | — | — | **Fechada em 16/11** (plano v2.1) |
| Q-21 | Aceite do M1 sem registro formal | Ana Clara | 02/11 | — | — | — | **Fechada**: a correção da AV1 é a avaliação escrita do patrocinador |
| Q-22 | M-10 só verbal | Ana Clara | 02/11, atualizada | — | — | — | Aberta: pedir confirmação escrita |
| **Q-23** | **5 reservas sumiram da API sem `DELETE`** (correção da AV1) | Ricardo (responsável por 1.4.6) | 16/11 | REQ-02, REQ-07 | Risco para a demonstração | A estimar | **Nova, crítica** |
| **Q-24** | Mensagem de erro com comando errado | Fernando | 16/11 | — | — | Menor | Nova |
| **Q-25** | Nenhuma revisão por par; PRs mesclados pelo autor (RT04) | Fernando (dono de RT04) | 16/11 | Definição de pronto | — | — | Nova |
| **Q-26** | Comunicação fora do canal e do ritmo do plano | Ana Clara | 16/11 | — | — | — | Nova |
| **Q-27** | Matriz de engajamento não revisada nas S6, S8 e S12 | Ana Clara | 16/11 | — | — | — | Nova |
| **Q-28** | **Correção do SR2:** CR da PSW contava Daniel e Walter sem declaração (154 h → 77 h até a S11) | Ana Clara | 16/11 | — | — | Índices do SR2 mudam | Nova |
| **Q-29** | A PSW recusou, por enquanto, a redução de escopo oferecida pela gestão em 16/11, e o recado tratou o escopo completo como certo. A decisão é do patrocinador | Juan | 16/11 | Expectativa da PSW depende da D1 | — | — | Nova |
| **Q-30** | Gestão 65 h acima do planejado sem evento nomeado | Ana Clara | 16/11 | — | — | +65 h | Nova |

### 9.2 Registro de mudanças

| ID | Mudança | Dono | Data | Escopo | Prazo | Custo | Situação |
|---|---|---|---|---|---|---|---|
| M-01 a M-07 | Funcionalidades fora da EAP (denúncias, aprovação de parceiros, cartões salvos, estorno, tarifas por faixa, veículos, cadastro de administrador) | Ana Clara | 12/10 | Fora da EAP | — | Já construídas | Pendente: **SC-05** |
| M-08 | TanStack Query, React Hook Form e Zod no lugar de Redux | Fernando | 12/10 | Diverge do plano, mas é a stack da disciplina (30/30 na correção da AV1) | — | Até 8 h se recusada | Pendente: **SC-03, recomendação aprovar** |
| M-09 | Google Maps no lugar de Leaflet | Ricardo | 12/10 | Diverge do plano | — | Até 20,8 h se recusada | Pendente: **SC-04** |
| **M-10** | **M2 em 01/12/2026** | Ana Clara | Declarada em aula | — | +23 dias | Sem mudança | **Aprovada (verbal)**; confirmação escrita pedida |
| SC-01 | Reduzir o escopo do M2 | Ana Clara | 16/11 | Ver anexo A | Ver anexo A | Ver anexo A | **Pedida** |
| SC-02 | Liberar o backend antes do aceite completo do M1 | Ana Clara | 16/11 | — | Sem ela, nada de backend cabe até 01/12 | 0 h | **Pedida** |
| SC-06 | Cancelar G07 a G11 (parceiros, piloto e usabilidade) | Ana Clara | 16/11 | Saem 1.1.4, 1.1.5 e 1.7.4 | Gestão cabe até 01/12 | −124 h | **Pedida** |

As solicitações formais estão no anexo A.

## 10. Situação das ações do SR2

| # | Ação | Dono | Prazo | Situação | Efeito |
|---:|---|---|---|---|---|
| 1 | Levar D1 a D4 ao patrocinador | Ana Clara | 05/11 | Feita: entregue no SR2, em 02/11 | **Sem resposta**: volta ao registro (síntese por e-mail em 17/11) |
| 2 | Corrigir Q-12 | Daniel | 10/11 | Não feita: nenhum commit | O professor não reproduziu; reclassificada |
| 3 | PSW reestimar o restante | PSW | 09/11 | Não feita | Previsão continua por regra |
| 4 | Começar o apontamento | Ana Clara; todos | 09/11 | Tentada | Sem efeito: a PSW não trabalhou fora da aula; Daniel e Walter sem horas |
| 5 | Registrar a M-10 | Ana Clara | 05/11 | Feita só de forma verbal | Confirmação escrita pedida |
| 6 | Completar G02 e G04 | Gestão | 13/11 | **Feita em 16/11**, com 3 dias de atraso | Q-20 fechada |
| 7 | Registrar o aceite do M1 | Ana Clara | 05/11 | Coberta pela correção da AV1 | Q-21 fechada |
| 8 | Iniciar D11 | Fernando | 06/11 | Não feita | Duas semanas perdidas, compensadas na previsão pela aceitação de D03 e D07 |
| 9 | Reverificar pacotes corrigidos | Ana Clara | — | Sem entrega para reverificar | — |
| 10 | Congelar o escopo e demonstrar | Daniel | 29/11 e 01/12 | Futura | — |

## 11. Decisões pedidas ao patrocinador

**Prazo de resposta pedido: 18/11/2026.** Depois disso, sobram menos de duas semanas de trabalho.

### D1 — O que o M2 entrega em 01/12

As horas usam a regra "planejado − VA", porque a reestimativa da PSW está pendente.
- Capacidade até 29/11: 40 h de PSW no calendário (só 14 h no ritmo atual) e 50 h de gestão.
- As ENT de B, C e D já contam a SC-06 (gestão com 56 h restantes).

| Opção | Conteúdo | PSW | Termina | Cabe? | ENT |
|---|---|---:|---|---|---:|
| A | Escopo completo. Em 16/11 a gestão ofereceu negociar a redução, e a PSW preferiu manter o escopo (P-11) | 141,6 h | 10/01/2027 | **Não** | 737,6 h (613,6 h com a SC-06) |
| B | Opção C do SR2, sem D07 (já aceita): backend núcleo integrado ao frontend (D11 a D14 e D18) | 50 h | 06/12/2026 | **Não**: precisaria de 6,25 h por aluno por semana | 522 h |
| C | **Backend núcleo:** D11, D12 e D13 (Express, MongoDB, APIs de estacionamento, vaga, perfis, busca e reserva com bloqueio e trava de 90%), demonstrado por chamadas à API. O frontend segue no `json-server`, com os defeitos do M1 como limitação conhecida. Adia D14 a D18 e o retrabalho do M1 | 34 h | 29/11/2026, folga de 6 h | **Sim**, se os 4 alunos trabalharem 5 h por semana | 506 h |
| D | **Sem backend:** corrigir o que falta do M1 com mais peso no uso (D04, D08 e D10) e entregá-lo como M2. Corta todo o backend (1.3.3 a 1.6.4) | 30,4 h | 29/11/2026, folga de 9,6 h | **Sim**, nas mesmas condições | 502,4 h |
| E | Escopo completo com hora extra | 141,6 h em 2 semanas = 17,7 h por aluno por semana | — | Vetada (plano, seção 8) | — |

**Recomendação da gestão: opção C.**
- **Por quê:** mantém o objetivo do M2 (backend próprio), cabe no calendário e fecha com ENT de 506 h, abaixo da linha de base de 540 h e sem usar a reserva gerencial.
- **O que perde:** integração do frontend com a API (1.6), gateway, cancelamento automático, avaliações e o retrabalho do M1 que falta.
- **Condições:** D4 (os quatro alunos de PSW a 5 h por semana) e SC-02 (backend antes do aceite completo do M1).
- **Se a PSW conseguir 6,25 h por aluno por semana,** a opção B entrega também a integração com o frontend.
- **No ritmo atual (14 h):** só D11 e parte de D12 cabem.
- **Posição da PSW:** recusou, por enquanto, a redução oferecida pela gestão e disse que vai se dedicar mais (P-11). Se até 22/11 houver avanço comprovado no repositório, a gestão reavalia a recomendação.

### D2 — Mudanças pendentes desde o SR1

- **SC-03, M-08:** aprovar. É a stack da disciplina; recusar custa até 8 h.
- **SC-04, M-09:** decidir entre Google Maps (falta a chave) e Leaflet (até 20,8 h).
- **SC-05, M-01 a M-07:** incorporar ou manter fora do aceite. Nenhuma das duas custa horas de construção.

### D3 — SC-02

Liberar o backend antes do aceite completo do M1. Efeito: 0 h. Sem isso, D11 não pode começar.

### D4 — Compromisso da PSW e situação de Walter

- Exigir dos quatro alunos de PSW as 5 h semanais do calendário, com commit semanal.
- Se Walter não responder até 20/11, autorizar a redistribuição da parte dele (contingência de RG02).
- **Efeito:** de 14 h para 40 h de capacidade até 29/11.

### D5 — M-10

Confirmar por escrito o M2 em 01/12/2026. Efeito: 0 h.

### D6 — SC-06: cancelar G07 a G11

Cancelar as atividades de parceiros, piloto e usabilidade (anexo A).
- **Efeito:** −124 h de ONT e de esforço restante. A gestão passa de 180 h para 56 h restantes e cabe até 01/12.
- **Perda:** as metas do piloto ficam sem medição.
- **Recomendação:** aprovar.

## 12. Próximas ações

| # | Ação | Responsável | Prazo |
|---:|---|---|---|
| 1 | Enviar ao professor, por e-mail institucional, a síntese com D1 a D6 e o prazo de 18/11 | Ana Clara | 17/11 |
| 2 | Contato direto com Walter (mensagem individual e e-mail), com tarefa e prazo | Ana Clara | 17/11 |
| 3 | Avisar a PSW que o escopo depende da decisão D1 (corrige o recado de 16/11) | Juan | 17/11 |
| 4 | Reunião conjunta gestão e PSW no Meet, com transcrição: plano das duas semanas, divisão por aluno e reestimativa por atividade | Juan e Ana Clara | 18/11 |
| 5 | Iniciar D11, aproveitando o plano de banco de dados de 13/10 (se D1 = A, B ou C) | Fernando, com Daniel | 18/11 |
| 6 | Investigar a perda de reservas (Q-23) | Ricardo | 20/11 |
| 7 | Revisão cruzada da seção 9 do plano | Manuela | 18/11 |
| 8 | Apontamento semanal por pessoa e por atividade, em planilha compartilhada | Todos; Ana Clara consolida | 20/11 e 27/11 |
| 9 | Atualizar a matriz de engajamento e o registro de riscos | Maria Luiza e Ana Clara | 20/11 e 27/11 |
| 10 | Alinhamento da gestão de 15 min, 2 vezes por semana, com ata | Ana Clara | A partir de 17/11 |
| 11 | Sem retorno de Walter, comunicar o patrocinador e redistribuir | Ana Clara | 20/11 |
| 12 | Congelar o escopo do M2, reverificar e preparar a demonstração | Daniel; gestão verifica | 29/11; demonstração em 01/12 |

---

## Anexo A — Solicitações de mudança formais

### SC-01 — Redução do escopo do M2 (PSW)

| Campo | Conteúdo |
|---|---|
| Solicitante | Equipe de gestão (Ana Clara) |
| Data | 16/11/2026 |
| Descrição | Limitar o M2 à opção C da decisão D1: D11, D12 e D13, demonstrados pela API. Adiar D14 a D18 e o retrabalho do M1 que falta (D01, D02, D04, D06, D08 e D10), registrados como limitação conhecida |
| Motivo | O M2 tem limite rígido em 01/12 (M-10). O escopo completo precisa de 141,6 h de PSW, e há 40 h no calendário. Desde a AV1 não houve commit de código |
| Alternativas | A, B, D e E da decisão D1 (seção 11) |
| Impacto no escopo | Ficam fora: 1.3.5, 1.5.5, 1.5.6, a parte de cancelamento automático de 1.5.4, 1.6.1 a 1.6.4 e as partes não aceitas de 1.4.1, 1.4.3, 1.4.5 e 1.4.7. Requisitos afetados: REQ-01, REQ-03 (fica o simulador), REQ-04, REQ-05, REQ-06, REQ-07 e REQ-09 (parte do M2) |
| Impacto no prazo | Termina em 29/11/2026, com 6 h de folga. O M2 continua em 01/12 |
| Impacto no custo | Restam 34 h de PSW; ENT de 506 h com a SC-06, dentro da linha de base de 540 h |
| Impacto na qualidade | O frontend fica com os defeitos abertos do M1 como limitação conhecida, incluindo os críticos Q-12 e Q-23 |
| Impacto nos riscos | Fecha RT01 por mudança; RN01 continua |
| Recomendação | Aprovar, junto com a SC-02, a SC-06 e a D4 |
| Decisão do patrocinador | Pendente |

### SC-02 — Backend antes do aceite completo do M1

| Campo | Conteúdo |
|---|---|
| Solicitante e data | Equipe de gestão (Ana Clara), 16/11/2026 |
| Descrição | Suspender a regra da seção 8 do plano ("a passagem do M1 para o backend só ocorre depois do aceite do M1"), porque o M1 foi aceito só em 2 de 7 pacotes |
| Motivo | Sem isso, D11 só começa depois do retrabalho do M1 (S19), e nada de backend cabe até 01/12 |
| Impacto | Escopo: nenhum. Prazo: permite começar D11 na S14. Custo: 0 h. Riscos: aceita entregar o M2 com o M1 parcialmente aceito |
| Decisão do patrocinador | Pendente |

### SC-03 — Aprovar a M-08 (stack do frontend)

| Campo | Conteúdo |
|---|---|
| Solicitante e data | Equipe de gestão (Ana Clara), 16/11/2026 |
| Descrição | Trocar "React com Redux" (1.3.1 e plano) por React com TanStack Query, React Hook Form e Zod, como já está entregue |
| Motivo | É a stack da disciplina: o professor deu 30/30 a ela na correção da AV1 |
| Impacto | Escopo: muda a redação de 1.3.1. Prazo: nenhum. Custo: evita até 8 h de retrabalho. Qualidade: alinha o plano à disciplina |
| Decisão do patrocinador | Pendente |

### SC-04 — M-09 (serviço de mapas)

| Campo | Conteúdo |
|---|---|
| Solicitante e data | Equipe de gestão (Ana Clara), 16/11/2026 |
| Descrição | Escolher entre manter o Google Maps (como entregue) ou voltar ao OpenStreetMap/Leaflet (como planejado) |
| Motivo | O Google exige chave e faturamento, e ninguém da equipe conseguiu a chave (RN04) |
| Impacto | Google: 0 h, mas o mapa não é demonstrável sem a chave. Leaflet: até 20,8 h (D06), fora da opção C |
| Decisão do patrocinador | Pendente |

### SC-05 — M-01 a M-07 (funcionalidades fora da EAP)

| Campo | Conteúdo |
|---|---|
| Solicitante e data | Equipe de gestão (Ana Clara), 16/11/2026 |
| Descrição | Denúncias, aprovação de parceiros, cartões salvos, estorno simulado, tarifas por faixa, veículos e cadastro de administrador, construídos sem pedido de mudança |
| Opções | Incorporar à linha de base (0 h de construção; a verificação não está orçada) ou manter fora do aceite (0 h) |
| Recomendação | Manter fora do aceite do M2, sem retirar o código |
| Decisão do patrocinador | Pendente |

### SC-06 — Cancelamento de G07 a G11 (gestão)

| Campo | Conteúdo |
|---|---|
| Solicitante e data | Equipe de gestão (Ana Clara), 16/11/2026 |
| Descrição | Cancelar G07 (parceiros e termo de adesão), G08 (piloto), G09 (1ª usabilidade), G10 (2ª usabilidade no piloto) e G11 (relatório do piloto) |
| Motivo | Por dois caminhos diferentes. **G07 e G09 não foram feitas pela gestão no prazo** (S6 e S2 a S4): elas não dependiam do app, e o gatilho de RG01 disparou em 21/09 sem a contingência ser executada. **G08, G10 e G11 dependem de um sistema funcionando e de um parceiro**, que não vão existir antes de 01/12 |
| Alternativas | Manter tudo (124 h para 50 h de capacidade, não cabe); manter só uma sessão curta de usabilidade com o frontend atual, sem parceiro (até 20 h) |
| Impacto no escopo | Saem 1.1.4, 1.1.5 e 1.7.4. As metas do piloto no termo (tempo para estacionar, ocupação, cancelamentos por tolerância e adesão) ficam sem medição e serão registradas no encerramento (G12) |
| Impacto no prazo | O restante da gestão cai de 180 h para 56 h (24 h com G06 limitado às duas semanas) e cabe nas 50 h até 29/11 |
| Impacto no custo | −124 h no ONT e no esforço restante; ENT de 737,6 h para 613,6 h com o escopo atual da PSW |
| Impacto na qualidade | O MVP termina sem validação com usuários reais; isso entra como limitação conhecida |
| Impacto nos riscos | Fecha RG01, RG06 (sem sessão, não há como disparar) e RG07 por mudança |
| Recomendação | Aprovar |
| Decisão do patrocinador | Pendente |

### Registro da M-10 (aprovada)

| Campo | Conteúdo |
|---|---|
| Mudança | M2 de 08/11/2026 (S12) para 01/12/2026 (terça da S16) |
| Origem | Declarada pelo professor em aula; a PSW foi informada em 16/11 (P-11) |
| Impacto | Prazo +23 dias; escopo e custo inalterados; limite rígido pelo fim do período letivo |
| Pendência | Confirmação por escrito (D5) |

## Anexo B — Evidências

| Evidência | Onde | O que comprova |
|---|---|---|
| Atas gestão–PSW P-01 a P-11 | [atas-gestao-psw-fluxopark.md](atas-gestao-psw-fluxopark.md), feitas a partir do registro escrito das conversas | Comunicação gestão–PSW; respostas por aluno; horas declaradas |
| Atas da gestão G-01 a G-07 | [atas-gestao-interna-fluxopark.md](atas-gestao-interna-fluxopark.md), feitas a partir do registro escrito | Entregas ao patrocinador; divisão de papéis; revisão cruzada |
| Histórico do repositório da PSW | github.com/DanDezerto/fluxopark, consultado em 16/11: 24 commits; Daniel 12, Fernando 4, Ricardo 3, Walter 0, Beatriz 5; último commit de código em 06/10 | Engajamento da PSW; ausência de backend |
| Correção da AV1 da PSW | Documento do professor | Avaliação escrita do M1; Q-12 não reproduzido; Q-23 |
| Plano v2.1 | [plano-de-projeto-fluxopark.md](plano-de-projeto-fluxopark.md), seções 3 e 9 | G02 e G04 concluídos |
| SR1 e SR2 | Entregues em 12/10 e 02/11 | Linha do patrocinador; decisões pedidas |
