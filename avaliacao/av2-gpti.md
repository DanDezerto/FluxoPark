# AV2 de GPTI

Repositório: https://github.com/DanDezerto/FluxoPark

A nota abaixo soma os três relatórios e o termo de encerramento. A nota é do grupo.

| Aluno | Nota |
| --- | ---: |
| Maria Luisa Santiago Vieira | 96/100 |
| Ana Clara dos Santos Morais | 96/100 |
| Juan Silva Mendes | 96/100 |
| Manuela Ribeiro Rodrigues da Silva | 96/100 |
| Beatriz Daniel Manhães | 96/100 |

| Relatório | Arquivo | Nota |
| --- | --- | ---: |
| Status Report 1 | `docsGerencia/av2/status-report-1-fluxopark.md` | 25/25 |
| Status Report 2 | `docsGerencia/av2/status-report-2-fluxopark.md` | 23/25 |
| Status Report 3 | `docsGerencia/av2/status-report-3-fluxopark.md` | 25/25 |
| Termo de encerramento | `docsGerencia/av2/termo-de-encerramento-fluxopark.md` | 23/25 |

## Status Report 1 — 25/25

Data de status 06/10/2026, 23:26, corte da entrega da PSW. O relatório percorre os pacotes 1.4.1 a 1.4.7 com o critério do dicionário, separa o que passou em execução do que foi lido no código, e recomenda não aceitar os pacotes que falharam ou não foram demonstrados. As três perguntas do controle do escopo, os requisitos, as questões e as decisões pedidas estão no arquivo.

## Status Report 2 — 23/25

Data de status 02/11/2026. O relatório refaz o escopo desde o Report 1, traz cronograma, caminho crítico com cenários e data prevista do marco 2, valor agregado por atividade com a regra 20/80 escrita, totais, variações, índices, ENT, EPT e horas por pessoa. As três perguntas estão respondidas. O texto diz que todas as semanas, da S1 à S11, foram reconstituídas a partir da carga semanal declarada por pessoa. São esses dois pontos: o custo real não sai de apontamento por atividade.

## Status Report 3 — 25/25

Data de status 16/11/2026. Atualiza escopo, cronograma, caminho crítico e valor agregado, e acrescenta posição planejada e atual das partes, mensagem enviada e recebida, registro de riscos com resposta, qualidade e mudanças.

## Termo de encerramento — 23/25

O arquivo está em `docsGerencia/av2/termo-de-encerramento-fluxopark.md`, na `main`.

São 5 pontos do termo de abertura, 4 das seis áreas, 4 do que ficou de fora, 5 de desempenho e arquivo e 5 de lições.

A seção 1 marca cada objetivo como cumprido, cumprido em parte, retirado ou não cumprido, com a causa. A SC-06 registra a saída dos parceiros. A seção 4 traz previsto, realizado e a causa do desvio. A seção 11 lista os documentos no estado final. As lições da seção 6 têm fato com data, causa e o que muda. A seção 12 tem a coluna Assinatura do patrocinador, em branco.

Os dois pontos ficam na linha de riscos da seção 5. Nove das 17 ameaças ocorreram, e nenhuma contingência foi executada por completo.

**Conferência com o código.** A limitação de não criar reserva pela tela no modo PostgreSQL, declarada no termo, foi confirmada na execução. Já o requisito de que cada perfil execute só o que a matriz permite aparece como atendido, com base em verificação no código, e a execução mostrou falha: um parceiro criou vaga na unidade de outro e, alterando a própria conta, passou a editar essa unidade. Critério de acesso se aceita com teste executado, tentando a ação proibida com outro usuário.
