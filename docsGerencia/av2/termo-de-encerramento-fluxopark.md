# Termo de Encerramento do Projeto — FluxoPark

| Campo | Informação |
|---|---|
| **Versão** | 1.0 — versão para ciência do patrocinador |
| **Data** | 02/12/2026 |
| **Projeto** | FluxoPark – Plataforma Digital de Reserva Antecipada de Vagas de Estacionamento (MVP acadêmico) |
| **Patrocinador** | Prof. Diogo Silveira Mendonça (CEFET/RJ) |
| **Gerente do projeto** | Ana Clara dos Santos Morais |
| **Equipe de gestão** | Ana Clara dos Santos Morais, Beatriz Manhães, Juan Mendes, Manuela Ribeiro e Maria Luisa Santiago |
| **Equipe de desenvolvimento (PSW)** | Daniel Rimes, Fernando Barbosa e Ricardo Franco. Walter dos Santos fazia parte da equipe, não participou do projeto e trancou o curso |
| **Período** | 17/08/2026 a 02/12/2026 (S1 a S16). Demonstração final em 01/12/2026 |
| **Base da conferência** | Termo de abertura v2.0 (04/10), dicionário da EAP e plano de projeto na versão final 3.0 (02/12), com a M-10 (prazo) e a SC-06 (escopo) incorporadas; Status Reports 1 a 4; repositório da PSW no commit `fbb346b` (01/12, 19h26) |
| **Atividade da EAP** | G12 (pacote 1.7.5): planejada com 16 h; realizada com 12,5 h fora da aula |

O termo de abertura definiu o fim do projeto: "o projeto termina quando o patrocinador registra o aceite do M2 ou a lista do que não passou no aceite. Encerrar com limitação conhecida é término, não fracasso escondido." Este termo traz essa lista.

## 1. O objetivo do termo de abertura

O termo de abertura fixou seis objetivos e o critério de sucesso de cada um (seção 2). Critério cumprido sustenta "aceito"; critério falho sustenta "não cumprido", com a causa.

| Objetivo | Critério fixado | O que ocorreu | Situação | Causa |
|---|---|---|---|---|
| **Jornada única** | Pesquisar, comparar, reservar e pagar em *sandbox* numa só interface, em menos de 3 minutos; reserva confirmada só após o retorno do gateway | A jornada roda de ponta a ponta no modo demonstrativo (API Express sobre arquivo, com o simulador): a reserva fica pendente até o retorno do pagamento. O tempo de 3 minutos não foi medido. No modo PostgreSQL, a tela não cria reserva nova | **Cumprido em parte** | O gateway nunca teve credenciais de *sandbox*, e o simulador só foi ligado ao modo arquivo |
| **Tempo de estacionamento** | −30% no tempo entre a chegada e a entrada, medido no piloto | Não medido | **Retirado do escopo** (SC-06) | A equipe desistiu dos parceiros nesta fase, e sem parceiro não há piloto |
| **Ocupação dos parceiros** | +20 pontos percentuais nos horários de baixa demanda | Não medido | **Retirado do escopo** (SC-06) | A mesma do item anterior |
| **Pontualidade e tolerância** | Cancelamentos por tolerância abaixo de 10% das reservas | Não medido; o cancelamento por tolerância não foi implementado | **Retirado do escopo** (SC-06) quanto à medição; **não cumprido** quanto ao produto | Sem piloto não há medição, e a regra 4 ficou fora do backend |
| **Adesão pós-piloto** | Pelo menos 2 parceiros interessados em continuar | Nenhum parceiro foi contatado | **Retirado do escopo** (SC-06) | A equipe desistiu dos parceiros nesta fase do projeto |
| **Marcos acadêmicos** | AV1 aceita na S8; MVP, termo de encerramento e lições aceitos na S12, sem falha grave no pagamento | AV1 entregue em 05/10 e avaliada por escrito (aceite parcial do M1). M2 demonstrado em 01/12, a data da M-10, e dado como finalizado pelo professor, sem registro escrito. Termo e lições entregues em 02/12 | **Cumprido em parte** | A M-10 moveu o M2 da S12 para 01/12. O aceite escrito do M2 é a pendência P-01 |

**Leitura:** o projeto entregou o objetivo técnico em parte. As quatro metas de negócio dependiam do piloto com parceiros, que saiu do escopo desta fase com a SC-06: a equipe desistiu dos parceiros, e a demonstração não ficou pronta a tempo de testes com usuários. Essas metas ficam para uma fase futura, sem dono neste projeto.

## 2. Aceite das entregas

### 2.1 Quem aceita e com que critério

- **Critério:** o aceite observável de cada pacote, no dicionário da EAP. Sem critério, o aceite é opinião.
- **Quem aceita:** o patrocinador, Prof. Diogo Mendonça. A gestão verificou cada pacote no código em 02/12 e propõe a situação abaixo.
- **O que já existe:** o M1 foi avaliado por escrito (correção da AV1). O M2 foi demonstrado em 01/12 e dado como finalizado de forma verbal. Assistir à demonstração não é assinar: o aceite do M2 só fica registrado com a ciência deste termo.

### 2.2 O que passou

| Pacote | Entrega | Base do aceite |
|---|---|---|
| 1.1.1 | Termo de abertura e caso de negócio mantidos | Versão citada em cada entrega é a vigente; mudanças registradas |
| 1.2.1, 1.2.3 e 1.2.4 | Requisitos e rastreabilidade; modelo de dados e contratos; regras de negócio | Plano v2.1; o mesmo `db.json` serviu ao mock e foi importado para a API |
| 1.3.1 a 1.3.4 | React, mock, API Express e banco de desenvolvimento | Correção da AV1 (stack 30/30); verificação no código. O banco é PostgreSQL, não MongoDB (M-11) |
| 1.4.2, 1.4.4 e 1.4.6 | Perfis, reserva com pagamento simulado e frontend sobre o mock | SR1 e correção da AV1 |
| 1.5.1, 1.5.2 e 1.5.7 | API de estacionamento e vaga; perfis com acesso negado (403); dados persistidos | Verificação no código |
| 1.6.1 e 1.6.4 | Frontend na API própria, sem `json-server`; demonstração final | Verificação no código; demonstração de 01/12 |
| 1.7.2 | Defeitos tratados ou registrados como limitação | Seção 8.5 deste termo |
| 1.7.3 | Instruções de execução documentadas | Nas avaliações de PSW, o professor instala e usa o sistema no próprio notebook, sem a equipe: foi assim na correção da AV1 e na demonstração de 01/12. Manuais de instalação, operação e usuário no repositório |

### 2.3 O que passou em parte, e o que ficou de fora

| Pacote | O que passou | O que ficou de fora |
|---|---|---|
| 1.1.2 Acompanhamento | Cronograma, custo, riscos e mudanças acompanhados em 4 status reports | Status semanal; decisão registrada em cada mudança (M-01 a M-09 e M-11 sem decisão) |
| 1.1.3 Aceite dos marcos | Avaliação escrita do M1 (correção da AV1) | Registro escrito do aceite do M2 (P-01) |
| 1.2.2 Protótipo | As 4 telas existem em HTML e CSS | Aprovação do patrocinador até a S2 não registrada |
| 1.3.5 Gateway e mapas | Chave do Google Maps configurada | Credenciais de gateway em *sandbox* |
| 1.4.3 e 1.5.3 Busca | Estacionamentos perto do destino (até 4 km), com preço, distância e horário | Disponibilidade na lista; os locais do Google não têm preço nem reserva |
| 1.4.5 e 1.5.6 Avaliação e histórico | Histórico; a API grava avaliação só de reserva concluída | Tela de avaliação e nota média própria na busca (a nota exibida é do Google) |
| 1.5.5 Pagamento | Simulador com pendente, pago, falha e expiração; QR Pix fictício | *Sandbox* e *webhook*; simulador no modo PostgreSQL |
| 1.6.2 Fluxos no banco | Cadastros, alterações e cancelamentos persistem no PostgreSQL | Reserva nova pela tela no modo PostgreSQL |
| 1.6.3 Erros | Mensagens para vaga ocupada, acesso negado, pagamento não configurado e alteração com menos de 24 h | Caso "tolerância excedida", que não existe |
| 1.7.1 Testes | 5 arquivos de teste automatizado no repositório | Resultado da execução registrado |

### 2.4 O que não passou

| Pacote | Situação | Causa |
|---|---|---|
| 1.4.1 Painel do parceiro | Não passou | A tela não remove estacionamento, e o parceiro não vê as reservas recebidas |
| 1.4.7 Demonstração do M1 | Não cumprido | Sem roteiro nem documento de limitações; superado pela demonstração do M2 |
| 1.5.4 Bloqueio, trava e cancelamento | Não passou | Conflito conferido só no navegador; sem trava de 90%; sem cancelamento por tolerância |

### 2.5 O que saiu do escopo (SC-06)

| Pacote | Atividades | Causa |
|---|---|---|
| 1.1.4 Parceiros e termo de adesão | G07 e G08 (piloto) | A equipe desistiu dos parceiros nesta fase do projeto |
| 1.1.5 Sessões de usabilidade | G09 e G10 | A demonstração não ficou pronta a tempo de testes com usuários |
| 1.7.4 Relatório do piloto | G11 | Sem piloto, não há relatório |

**Resumo do aceite proposto:** dos 37 pacotes da EAP, 3 saíram do escopo. Dos 34 que ficaram, 18 passaram, 12 passaram em parte e 3 não passaram. O 1.7.5 é este termo e passa com a ciência.

### 2.6 Pendências do encerramento

Cada pendência tem o que falta, quem resolve e até quando. Questão aberta não se arquiva como feita.

| # | O que falta | Quem resolve | Até quando |
|---|---|---|---|
| P-01 | Aceite escrito do M2, com a lista das seções 2.2 a 2.5. Até 02/12 o professor não tinha dado retorno (ata P-14) | Prof. Diogo; o pedido sai de Ana Clara | Pedido em 03/12; ciência até o fim do período letivo |
| P-02 | Decidir as mudanças sem decisão: ratificar M-08, M-09 e M-11, decidir M-01 a M-07 e registrar por escrito a aprovação da M-10 e da redução de escopo (SC-06) | Prof. Diogo | Na ciência deste termo |
| P-03 | Confirmar, como representante da PSW, que a demonstração de 01/12 executou o que está na seção 2.2 | Daniel Rimes | 03/12 |
| P-04 | Desligar ou limitar com orçamento a chave do Google Maps, o serviço no Render e o banco hospedado | Daniel Rimes | 04/12 |
| P-05 | Publicar o arquivo final em `docsGerencia/` (seção 11) | Beatriz Manhães | 04/12 |

## 3. A transição para a operação

A operação estava fora do escopo do projeto. O termo de abertura excluiu a operação comercial em produção, e o MVP não atende usuários reais. A transição, por isso, entrega o produto a quem o guarda, não a quem o opera.

| Item | O que passa | Para quem |
|---|---|---|
| **Produto** | Repositório github.com/DanDezerto/FluxoPark, branch `main`, commit `fbb346b` (01/12/2026), declarado pela PSW como estado final do projeto em 02/12 (ata P-14); configuração de implantação no Render (`render.yaml`) e PostgreSQL local (`docker-compose.yml`) | Custódia: Daniel Rimes, dono do repositório e quem configurou o Render e a chave do Google |
| **Documentação** | `MANUAL_INSTALACAO.md`, `MANUAL_OPERACAO.md`, `MANUAL_USUARIO.md`, `DADOS_MOCKS.md` e os dois documentos de prototipação; documentos de gestão em `docsGerencia/` | No mesmo repositório |
| **Conhecimento** | API Express e banco (Fernando); busca pelo Google, segurança, implantação e integração (Daniel); fluxo de pagamento (Ricardo) | Registrado nos commits e nos manuais |

- **Quem opera a partir de 02/12:** ninguém. O MVP fica disponível para avaliação e consulta; não há operação.
- **Quem atende o chamado:** ninguém, porque não há usuário real. Dúvidas sobre como subir o sistema vão para o manual de instalação e, até o fim do período letivo, para o custodiante do repositório.
- **O que sustenta o resultado depois do projeto:** nada fica rodando por obrigação. O único custo possível é o do Google Cloud, coberto pela P-04.
- **Trabalho futuro, sem dono neste projeto:** a operação em produção. Ela depende de aprovação da instituição, segurança, privacidade (LGPD), infraestrutura, acordo com parceiros e gateway real.

**Duas contas fecham juntas:**
- **Conta do produto:** o MVP precisa subir sem a equipe, só com o manual. Isso foi feito: nas avaliações de PSW, o professor instala e usa o sistema no próprio notebook, e foi assim na demonstração de 01/12. O registro escrito vem com o aceite do M2 (P-01).
- **Conta do projeto:** objetivo, custo, prazo e lição, nas seções 1, 4 e 6.

O aceite das entregas não substitui este termo, e este termo sem a transição também não encerra.

## 4. Desempenho final

### 4.1 Prazo

| Marco | Data prevista (linha de base) | Data aprovada | Data real | Desvio |
|---|---|---|---|---|
| M1 — Frontend com mock (AV1) | 11/10/2026 (S8) | 11/10/2026 | Entregue em 05/10 e 06/10; aceito em parte na correção da AV1 | Entrega no prazo; 3 de 7 pacotes aceitos |
| Início do backend (D11) | 12/10/2026 | — | 19/11/2026 | +38 dias |
| M2 — Sistema integrado (AV2) | 08/11/2026 (S12) | 01/12/2026 (M-10) | 01/12/2026 | 0 contra a M-10; +23 dias contra a linha de base |
| Termo de encerramento | 08/11/2026 | 01/12/2026 | 02/12/2026 | +1 dia contra a M-10 |

### 4.2 Custo

A linha de base de custos foi ajustada pela SC-06: as atividades caem de 476 h para 352 h e, com a contingência de 64 h, a linha de base fica em 416 h. A reserva gerencial é do patrocinador e não foi recalculada.

| Medida | Previsto | Realizado | Diferença |
|---|---:|---:|---:|
| Horas de atividades (PSW) | 216 h | 226,9 h | +10,9 h |
| Horas de atividades (gestão), fora da aula | 136 h (eram 260 h) | 200 h | +64 h |
| Linha de base com contingência | 416 h (R$ 7.488,00) | 426,9 h (R$ 7.684,20) | +10,9 h (+2,6%) |
| Orçamento total, com reserva gerencial | R$ 8.168,40 | R$ 7.684,20 | −R$ 484,20 |
| Desembolso efetivo | R$ 0,00 | R$ 0,00 | — |

**Como as horas da PSW foram medidas:** ninguém apontou horas por atividade.
- **Carga regular:** Fernando e Ricardo a 3,5 h por semana, como declararam, e Daniel a 5 h por semana, a carga do calendário.
- **S14 a S16:** vale o maior valor entre a carga regular e a estimativa pelo volume dos commits (1 h a cada 100 linhas alteradas, sem arquivos gerados, e 0,5 h por *merge*). Os commits foram poucos, mas grandes: só "Integração com Banco de Dados" tem 1.943 linhas contadas.
- **Walter:** sem hora, porque não participou e trancou o curso.

**Como as horas da gestão foram medidas:** cada pessoa tinha 5 h semanais, mas 2 ou 3 h eram de aula da disciplina. O custo conta só as horas fora da aula, 2,5 h por pessoa por semana em média. A capacidade do plano também incluía a aula, então a comparação com o planejado fica um pouco favorável à gestão.

O SR4 (seção 4.5) mostra o resultado com outros ritmos de commit e outras horas de aula: o custo fica entre 29 h abaixo e 58 h acima da linha de base ajustada. A contingência cobriu quase toda a diferença; a reserva gerencial não foi usada.

### 4.3 Escopo

- **Entrou:** frontend em React com os fluxos de motorista, parceiro e administrador; API Express própria; persistência em PostgreSQL; perfis com acesso negado no servidor; busca perto do destino pelo Google; reserva com pagamento simulado; manuais.
- **Ficou de fora:** gateway em *sandbox*; cancelamento por tolerância; trava de 90%; checagem de conflito no servidor; avaliação própria e nota média; reservas recebidas pelo parceiro.
- **Saiu do escopo (SC-06):** parceiros, piloto, sessões de usabilidade e relatório do piloto.
- **Entrou sem estar na EAP:** denúncias, aprovação de parceiros, cartões salvos, estorno simulado, tarifas por faixa, veículos e cadastro de administrador (M-01 a M-07).

### 4.4 Índices

| Índice | Valor | Leitura |
|---|---:|---|
| IDP = VA ÷ VP | 208 ÷ 352 = **0,59** | 59% do trabalho planejado que ficou no escopo foi entregue e verificado |
| IDC = VA ÷ CR | 208 ÷ 426,9 = **0,49** | Cada hora gasta gerou 0,49 h de valor verificado |
| Trabalho planejado que não virou valor | **144 h** | 91,2 h de PSW e 52,8 h de gestão |

**A causa do desvio, numa frase:** o produto começou tarde e só com três dos quatro alunos; o prazo foi mantido reduzindo o escopo e trabalhando acima do calendário na reta final.

O índice sozinho não fecha a conta. O custo ficou perto da linha de base, mas o valor entregue foi de 59%: a PSW gastou perto do planejado e entregou 58% do valor, e a gestão passou 64 h do seu plano reduzido.

## 5. Relatório final por área

| Área | O que deu certo, e a causa | O que não deu, e a causa |
|---|---|---|
| **Escopo** | O núcleo do M2 foi entregue: a PSW concentrou o trabalho na API, no banco e na integração. A redução de escopo (SC-06) tirou do plano o que não ia acontecer | Regras 3, 4, 5 e 7 incompletas: o tempo de backend coube em 4 dias. A saída dos parceiros foi decidida só no fim, depois de 10 semanas com 124 h no plano |
| **Prazo** | O M2 saiu na data da M-10: a PSW trabalhou fora da aula na reta final | O backend começou 38 dias atrasado: a regra do aceite do M1 e a falta de ritmo fora da aula travaram o início. Não sobrou folga; o último commit entrou às 19h26 do dia da demonstração |
| **Custo** | O desembolso foi zero, e o custo ficou dentro do orçamento total: tudo rodou em camada gratuita, e a contingência cobriu quase todo o desvio | O custo passou 2,6% da linha de base ajustada: a PSW passou do calendário na reta final sem replanejamento, e a gestão passou do previsto em G06. Sem apontamento, o custo só foi reconstituído no fim, e o SR3 ainda contava as horas de aula |
| **Qualidade** | Os dois defeitos críticos do SR3 foram fechados: a troca do `json-server` pelo PostgreSQL acabou com a perda de dados | Dois defeitos novos chegaram ao fim (Q-31 e Q-32): só um *merge* foi feito por outro aluno, e nenhuma revisão por par foi registrada |
| **Recursos** | Fernando, Daniel e Ricardo cobriram a parte de Walter: Ricardo assumiu o pagamento | Walter não participou e trancou o curso, e ninguém apontou horas por atividade: o problema foi visto no SR2 e não teve resposta formal, e a carga de Daniel só foi definida no encerramento |
| **Comunicações** | As entregas ao patrocinador saíram todas nas datas: a gestão fez revisão cruzada antes de cada uma. Na reta final, a PSW respondeu à gestão em até 3 minutos e avisou quando o produto ficou pronto (atas P-12 a P-14) | Decisões sem resposta escrita: as decisões iam enterradas em relatórios longos. O canal com a PSW continuou informal, e a troca de banco chegou como aviso, não como pedido de mudança (P-12) |
| **Partes interessadas** | A PSW passou de neutra a líder: a oferta de redução de escopo em 16/11 provocou o compromisso da equipe | Parceiros e motoristas nunca foram contatados e saíram do escopo; a matriz de engajamento não foi revista nas S6, S8 e S12, quando a saída deles poderia ter sido decidida |
| **Riscos** | O RT02 (contrato do mock) não ocorreu: o mesmo `db.json` serviu ao mock e à API, como previa a resposta | 9 das 17 ameaças ocorreram, e nenhuma contingência foi executada por completo: os gatilhos eram vistos, mas não escalados no dia. RG01 virou redução de escopo, não resposta |

## 6. Lições aprendidas

Cada lição tem o fato com data, a causa, o uso e o lugar onde fica guardada. Todas ficam neste termo, seção 6, e entram no índice do arquivo (seção 11).

| ID | Fato, com data | Causa | O que se repete ou o que muda |
|---|---|---|---|
| L-01 | 12/10 e 02/12: o M1 e o M2 foram verificados pacote a pacote, inclusive por leitura de código | O dicionário da EAP tinha um aceite observável por pacote | **Repetir:** escrever o aceite como algo que outra pessoa consegue conferir sozinha |
| L-02 | 02/11 a 02/12: nenhum relatório teve horas apontadas por atividade; as horas foram reconstituídas por declaração, pelo calendário e pelo volume dos commits, e só no encerramento as horas de aula da gestão foram separadas | O apontamento foi pedido só na S12 e nunca virou rotina | **Mudar:** apontamento semanal por pessoa e atividade desde a S1, conferido no status de sexta |
| L-03 | 16/11: o SR3 recomendou cortar o escopo, com base num ritmo de 14 h em duas semanas. De 19/11 a 01/12, a PSW entregou o núcleo do backend | A previsão usou o ritmo observado sem a reestimativa de quem executa | **Mudar:** antes de recomendar corte, pedir a reestimativa da equipe executora e marcar um ponto de checagem |
| L-04 | 17/08 a 16/11: 11 conversas com a PSW num grupo de mensagens, nenhuma reunião com ata | O plano previa reunião e quadro, mas ninguém marcou a primeira | **Mudar:** e-mail institucional para decisões e reunião com transcrição desde a S1 |
| L-05 | 01/12: dois defeitos novos (Q-31 e Q-32) chegaram à demonstração | Só um dos *merges* foi feito por outro aluno, e não houve revisão registrada | **Mudar:** *merge* na branch principal só com revisão de outro aluno |
| L-06 | 21/09: o gatilho do RG01 disparou sem nenhum parceiro; os parceiros só saíram do escopo no encerramento, com 124 h ainda no plano | A equipe adiou a decisão de desistir dos parceiros, e a linha de base carregou trabalho que não ia acontecer | **Mudar:** quando um gatilho dispara, decidir no mesmo status entre responder ou tirar do escopo, e ajustar a linha de base na hora |
| L-07 | 12/10 a 02/12: as decisões pedidas no SR1, no SR2 e no SR3 não tiveram resposta escrita | O pedido ia dentro do relatório longo, sem opção padrão | **Mudar:** síntese de até 5 linhas, com a decisão, o prazo e o que acontece se não houver resposta |
| L-08 | 01/12: o último commit do produto entrou às 19h26, no dia da demonstração; a S15 ficou parada até domingo | Não havia marco intermediário entre o início do backend e o M2 | **Mudar:** entrega semanal verificável na reta final e congelamento do escopo 2 dias antes do marco |
| L-09 | 12/10 e 21/11: Redux, Leaflet e MongoDB foram trocados sem pedido de mudança (M-08, M-09 e M-11); a troca de banco só chegou à gestão em 23/11, como aviso | A decisão técnica era tomada no código, sem registro | **Mudar:** registrar a decisão técnica no dia, com motivo, mesmo que pareça óbvia |
| L-10 | 12/10 a 19/11: a regra "backend só após o aceite do M1" segurou o backend por 5 semanas | O critério de passagem entre as fases era tudo ou nada | **Mudar:** liberar a fase seguinte por pacote aceito, não pelo marco inteiro |

## 7. O ativo que o próximo projeto herda

Cada item aponta para o lugar onde está. Item sem local não será reutilizado.

| Ativo | Por que serve | Onde está |
|---|---|---|
| As 10 lições da seção 6 | Têm causa e uso | Este termo, seção 6 |
| Dicionário da EAP com aceite observável | Permitiu verificar entregas sem depender de opinião (L-01) | [dicionario-eap-fluxopark.md](dicionario-eap-fluxopark.md) |
| Modelo de status report com as perguntas do controle, regra 20/80 e tabela de sensibilidade | Mostra ritmo e custo e o quanto o resultado depende das premissas | [status-report-3-fluxopark.md](status-report-3-fluxopark.md) e [status-report-4-fluxopark.md](status-report-4-fluxopark.md) |
| Matriz de rastreabilidade REQ × pacote | Ligou cada requisito a um aceite e virou a seção 8.1 deste termo | [plano-de-projeto-fluxopark.md](plano-de-projeto-fluxopark.md), seção 4.3 |
| Modelo de solicitação de mudança, com impacto em escopo, prazo, custo, qualidade e risco | Usado em SC-01 a SC-06 | SR3, anexo A |
| Registro de questões com dono, escopo, prazo e custo | Fecha sem item solto (seção 8.5) | SR3 e SR4, seção 9 |
| Estimativa que se mostrou real: o núcleo do backend (API, banco, perfis e reserva) estimado em 34 h, a opção C do SR3, foi o que coube até 01/12 | Serve de referência de tamanho para o backend de um MVP parecido | SR3, seção 11 |
| Estratégia de contrato único entre mock e API (`db.json` importado pelo banco) | Evitou o retrabalho previsto no RT02 | Repositório da PSW, `backend/scripts/import-json.js` |

## 8. Fechamento administrativo

### 8.1 Requisitos, versão final

| ID | Requisito | Situação final | O que falta |
|---|---|---|---|
| REQ-01 | Busca com preço, distância, horário e disponibilidade | **Parcial** | Disponibilidade na lista |
| REQ-02 | Vaga bloqueada exclusivamente para o motorista | **Parcial** | Checagem de conflito no servidor (Q-32) |
| REQ-03 | Reserva confirmada só após o gateway | **Parcial** | *Sandbox*; hoje só há simulação, no modo arquivo |
| REQ-04 | Cancelamento sem *check-in* em 30 minutos | **Não atendido** | Todo o requisito |
| REQ-05 | Avaliação vinculada à reserva e nota média na busca | **Parcial** | Tela de avaliação e média própria |
| REQ-06 | Cadastro, edição e remoção refletem na busca | **Parcial** | Remoção de estacionamento pela tela |
| REQ-07 | Motorista e parceiro veem o mesmo status | **Não atendido** | Reservas recebidas pelo parceiro |
| REQ-08 | Cada perfil executa só o que a matriz permite | **Atendido** | — |
| REQ-09 | Frontend no mock no M1 e na API própria no M2 | **Atendido** | — |
| REQ-10 | AV1 na S8 e termo de encerramento na S12 | **Atendido em parte** | O termo saiu em 02/12, depois da M-10 |
| REQ-11 | Trava de 90% de ocupação | **Não atendido** | Todo o requisito |

**Total:** 2 atendidos, 1 atendido em parte, 5 parciais e 3 não atendidos.

### 8.2 Cronograma e custo, versão final

- **Cronograma:** o SR4 (seção 4.2) tem as datas planejadas e reais de todas as 30 atividades e dos 2 marcos. A versão final da linha de base é a do plano v3.0 (02/12/2026), com a M-10 incorporada (M2 em 01/12/2026) e sem G07 a G11 (SC-06).
- **Custo:** o custo final realizado é de 426,9 h (R$ 7.684,20), contra a linha de base de 416 h ajustada pela SC-06 (seção 4.2). O detalhe por atividade e por pessoa está no SR4 (seções 4.4 e 4.7).

### 8.3 Mudanças

| Mudança | Situação no encerramento |
|---|---|
| M-10 — M2 em 01/12/2026 | **Aprovada e incorporada** à linha de base de prazo; a confirmação escrita é a P-02 |
| M-08 — TanStack Query, React Hook Form e Zod no lugar de Redux | Para ratificar (P-02); recomendação: aprovar |
| M-09 — Google Maps no lugar de Leaflet | Para ratificar (P-02); recomendação: aprovar, com a P-04 cobrindo o custo |
| M-11 — PostgreSQL com Prisma no lugar de MongoDB | Informada à gestão em 23/11 (ata P-12), sem pedido. Para ratificar (P-02); recomendação: aprovar, porque o critério de persistência foi cumprido |
| M-01 a M-07 — Funcionalidades fora da EAP | Para decidir (P-02); recomendação: manter fora do aceite, sem retirar o código |
| SC-06 — Eliminar G07 a G11 | **Adotada e incorporada** à linha de base de escopo e de custo: a equipe desistiu dos parceiros nesta fase, e a demonstração não ficou pronta a tempo de testes com usuários. O registro escrito da aprovação é a P-02 |
| SC-01 e SC-02 — Cortar o escopo do M2; backend antes do aceite do M1 | **Retiradas** pela gestão: a PSW manteve o escopo, e a correção da AV1 valeu como aceite parcial do M1 |

### 8.4 Registro de riscos, com o desfecho

Nenhum risco fica aberto.

| ID | Desfecho | ID | Desfecho |
|---|---|---|---|
| RT01 Gateway atrasa | Ocorreu; simulador em parte | RG05 Decisão do patrocinador atrasa | Ocorreu; resolvida pela entrega da PSW e pela P-02 |
| RT02 Mock diverge da API | Não ocorreu | RG06 Tolerância confusa | Fechado pela SC-06; limitação (Q-05) |
| RT03 Aprendizagem estoura | Ocorreu; backend parcial | RG07 Dados do piloto | Ocorreu; fechado pela SC-06 |
| RT04 Código com IA defeituoso | Ocorreu em parte (Q-31, Q-32) | RG08 Dado pessoal real | Não ocorreu |
| RT05 Reserva simultânea | Não testado; limitação (Q-32) | RN01 PSW não trabalha fora da aula | Não ocorreu |
| RG01 Sem parceiro | Ocorreu; fechado pela SC-06 | RN02 Decisão D1 tarde | Ocorreu, sem efeito |
| RG02 Aluno abaixo da carga | Ocorreu; Walter não participou e trancou o curso | RN03 Perda de reservas na demonstração | Não ocorreu |
| RG03 Pedido fora da EAP | Ocorreu; M-01 a M-09 e M-11 na P-02 | RN04 Mapa não demonstrável | Não ocorreu |
| RG04 Artefato da AV1 rejeitado | Não ocorreu | OP01 e OP02 | OP01 não ocorreu; OP02 aproveitada em parte |

O detalhe de cada risco, com a resposta executada e o efeito, está no SR4, seção 7.

### 8.5 Registro de questões, sem item solto

As 37 questões do projeto (Q-01 a Q-37) estão encerradas assim:

| Desfecho | Questões | Total |
|---|---|---:|
| Fechadas | Q-04, Q-08, Q-09, Q-11, Q-12, Q-13, Q-14, Q-16, Q-18, Q-19, Q-20, Q-21, Q-23, Q-24, Q-27, Q-28, Q-29, Q-37 | 18 |
| Fechadas como lição | Q-15, Q-17, Q-25, Q-26, Q-30, Q-36 | 6 |
| Fechadas em parte, com o restante como limitação | Q-06, Q-07 | 2 |
| Limitação conhecida do produto | Q-01, Q-02, Q-03, Q-05, Q-10, Q-31, Q-32 | 7 |
| Pendência do encerramento, com dono e prazo | Q-22 e Q-33 (P-02), Q-34 (P-04), Q-35 (P-01) | 4 |
| **Total** | | **37** |

**Limitações conhecidas do produto.** Não serão resolvidas neste projeto e não têm dono nele:
1. O parceiro não vê as reservas recebidas e não remove estacionamento pela tela.
2. A lista da busca não mostra a disponibilidade.
3. A tolerância não aparece ao motorista, e não há cancelamento por tolerância.
4. Não há tela de avaliação, e a nota exibida é do Google, sem a fonte na tela.
5. No modo PostgreSQL, a tela não cria reserva nova, porque o pagamento fica desligado.
6. O servidor não impede duas reservas na mesma vaga e período.
7. Não há trava de 90% nem gateway em *sandbox*.
8. Os dados de demonstração têm resíduos de teste.

## 9. Acordos e fornecedores

- **Fornecedores:** o projeto não contratou nenhum fornecedor. Não há acordo em aberto nem pagamento pendente. O desembolso foi R$ 0,00.
- **Parceiros:** nenhum termo de adesão foi assinado, então não há acordo a encerrar.
- **Gateway de pagamento:** não houve contrato nem credencial; só o simulador próprio.
- **Serviços de terceiros em camada gratuita, sem contrato:**
  - Render (plano gratuito), para a implantação;
  - Google Maps Platform, com chave ligada a uma conta de faturamento. Uso acima da cota gratuita gera cobrança, por isso a P-04;
  - PostgreSQL local em Docker, e um banco hospedado indicado por `DATABASE_URL`.

Encerrar o uso desses serviços libera o compromisso. É o que a P-04 faz.

## 10. Liberar os recursos

| Recurso | Situação | Liberado quando |
|---|---|---|
| Fernando Barbosa e Ricardo Franco (PSW) | Sem pendência | Na ciência deste termo |
| Daniel Rimes (PSW) | Preso pelas pendências P-03 e P-04 | Ao concluir as duas |
| Walter dos Santos (PSW) | Não participou do projeto e trancou o curso | Já desligado; nada a liberar |
| Ana Clara dos Santos Morais (gerente) | Presa pela P-01 e pelo acompanhamento da P-02 | Na ciência deste termo |
| Beatriz Manhães (gestão) | Presa pela pendência P-05 | Ao concluí-la |
| Juan Mendes, Manuela Ribeiro e Maria Luisa Santiago (gestão) | Sem pendência | Na ciência deste termo |
| Material, sala e equipamento | Não houve | — |
| Serviços de nuvem (Render, Google Cloud, banco hospedado) | Ativos | Pela P-04 |

Hora gasta depois da ciência sai do projeto. A pendência nomeada é o único motivo para alguém continuar preso a ele.

**Reconhecimento do esforço:**
- **Fernando:** migrou o frontend do mock para a API própria e integrou o banco em dois dias. Foi quem mais respondeu à gestão ao longo do projeto.
- **Daniel:** fez a integração final, a busca pelo Google, a segurança (JWT, *hash* de senha e 403) e conduziu a demonstração. É o autor de 15 dos 31 commits.
- **Ricardo:** fez a conta do motorista, as faixas de preço e o fluxo de pagamento, assumindo a parte que era de Walter.
- **Beatriz:** redigiu o termo, o caso de negócio, a rede, o cronograma e o orçamento, e publicou os documentos da AV1 no repositório.
- **Juan:** fez o escopo e a EAP, revisou e entregou todos os documentos ao patrocinador e fez a ponte com a PSW.
- **Manuela:** fez os riscos, a reserva e a primeira versão do SR2.
- **Maria Luisa:** fez as partes interessadas e a cadência de comunicação, além das revisões.
- **Ana Clara:** coordenou a gestão e aprovou cada entrega.

## 11. O arquivo da próxima equipe

Depois da P-05, tudo fica em `docsGerencia/`, no repositório da PSW, com um índice (`README.md`). A próxima equipe acha cada item sem perguntar a ninguém.

| Documento | Versão final | Arquivo em `docsGerencia/` |
|---|---|---|
| Termo de abertura | v2.0, 04/10/2026 | [termo-de-abertura-fluxopark.md](termo-de-abertura-fluxopark.md) |
| Caso de negócio | Versão da AV1, 04/10/2026 | [business-case-fluxopark.md](business-case-fluxopark.md) |
| Plano de projeto, com a linha de base e as mudanças | v3.0, 02/12/2026 (final, com a M-10 e a SC-06) | [plano-de-projeto-fluxopark.md](plano-de-projeto-fluxopark.md) |
| Dicionário da EAP | v3.0, 02/12/2026 (final, com a SC-06) | [dicionario-eap-fluxopark.md](dicionario-eap-fluxopark.md) |
| Cronogramas e alocação | Versão da AV1 (linha de base) | `cronograma-*.html` e `cronograma-*.png` |
| Status Reports 1, 2 e 3 | 12/10, 02/11 e 16/11/2026 | [status-report-1-fluxopark.md](status-report-1-fluxopark.md), [status-report-2-fluxopark.md](status-report-2-fluxopark.md), [status-report-3-fluxopark.md](status-report-3-fluxopark.md) |
| Status Report 4 | 02/12/2026 | [status-report-4-fluxopark.md](status-report-4-fluxopark.md) |
| Registros de risco, questão e mudança | Finais | SR4 (seções 7 e 9) e este termo (seção 8) |
| Aceite dos marcos | M1: correção da AV1. M2: ciência deste termo (P-01) | Este termo, depois da ciência |
| Lições aprendidas | 10 lições | Este termo, seção 6 |
| Atas gestão–PSW | P-01 a P-14 | [atas-gestao-psw-fluxopark.md](atas-gestao-psw-fluxopark.md) |
| Atas da gestão | G-01 a G-07 | [atas-gestao-interna-fluxopark.md](atas-gestao-interna-fluxopark.md) |
| Termo de encerramento | Este documento, depois da ciência | [termo-de-encerramento-fluxopark.md](termo-de-encerramento-fluxopark.md) |
| Produto e manuais | Commit `fbb346b`, 01/12/2026 | Raiz do repositório |

## 12. Quem assina o encerramento

- **Quem gerencia escreve o termo:** a gerente do projeto.
- **Quem construiu confirma a demonstração:** o representante da PSW (P-03).
- **O patrocinador dá ciência.** A ciência autoriza liberar os recursos e arquivar o projeto, e decide as mudanças da P-02.
- **Assinatura sem pendência listada não encerra.** As pendências deste termo estão na seção 2.6.

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Gerente do projeto (escreve o termo) | Ana Clara dos Santos Morais | | |
| Representante da PSW (confirma a demonstração) | Daniel Rimes | | |
| Patrocinador (dá ciência; aceita o M2 com a lista das seções 2.2 a 2.5) | Prof. Diogo Silveira Mendonça | | |
