# Status Report 1 — Escopo do Marco 1 (FluxoPark)

| Campo | Informação |
|---|---|
| **Projeto** | FluxoPark |
| **Relatório** | Status Report 1 — escopo do Marco 1 (frontend sobre `json-server`) |
| **Data de status** | **06/10/2026, 23:26**, corte da entrega da PSW |
| **Período coberto** | Do início do projeto até o corte de 06/10/2026 |
| **Elaborado e verificado em** | 12/10/2026, pela equipe de gestão |
| **Patrocinador** | Prof. Diogo Silveira Mendonça (decide o aceite) |
| **Linha de base do escopo** | Declaração do escopo e EAP em [plano-de-projeto-fluxopark.md](plano-de-projeto-fluxopark.md) (v2.0), [dicionário da EAP](dicionario-eap-fluxopark.md) (v2.0), [termo de abertura](termo-de-abertura-fluxopark.md) (v2.0) |
| **Objeto verificado** | `FluxoPark-main.zip`, repositório `DanDezerto/FluxoPark`, commit `6a4d6e42e8746e35c9968682d857e4f830f46ed5` |

Este relatório compara a entrega da PSW com a linha de base do escopo. Ele não narra o trabalho do grupo. Cronograma, custo e valor agregado ficam para o Status Report 2.

> **Método de verificação.** A equipe de gestão instalou e executou a aplicação na máquina do grupo, seguindo o `MANUAL_INSTALACAO.md`, **sem precisar de ajuste** (`npm install`, `npm run api`, `npm run dev`). A leitura do código-fonte, do `db.json` e dos manuais complementa o teste. Cada resultado indica a base:
> - **(execução)**: observado rodando na máquina do grupo;
> - **(código)**: ausência ou presença constatada no código-fonte, ainda não observada rodando.
>
> "**Falhou**" quer dizer que o critério do dicionário não é atendido: a funcionalidade não existe ou o fluxo não funciona. "**Não foi demonstrado**" quer dizer que o item não foi observado em execução, por falta de teste ou por impedimento. O mapa **não foi testado**, porque o grupo não conseguiu configurar a chave do Google Cloud (Q-04). Os testes que ainda faltam estão no Anexo A e na questão Q-09.

## 1. Data de status e período coberto

A data de status é **06/10/2026**. É a data de geração do pacote recebido: todos os arquivos do `.zip` têm essa data e hora (23:26), e o pacote registra o commit `6a4d6e4…`. Não é a data em que este texto foi escrito (12/10/2026).

## 2. Situação geral

**VERMELHO.**

Justificativa, só com fatos do escopo:
- Dos **7 pacotes do M1** (1.4.1 a 1.4.7), **2 passaram (1.4.2 e 1.4.6), 4 falharam e 1 não foi demonstrado (1.4.7)**.
- Os quatro pacotes que falharam são os de funcionalidade de negócio: painel do parceiro (1.4.1), busca e comparação (1.4.3), reserva com tolerância e pagamento simulado (1.4.4) e avaliação (1.4.5).
- **O fluxo central não se completa.** Na execução, o botão "Revisar solicitação" da tela de reserva não avança, nem com Pix nem com cartão, e não mostra mensagem na tela, no console do navegador ou no terminal da API. Sem isso não é possível concluir uma reserva, e por consequência não se observa o bloqueio da vaga, o pagamento simulado nem o status da reserva (1.4.4, REQ-02, REQ-03).
- O parceiro **não tem como remover estacionamento nem ver as reservas recebidas** (execução).
- A busca por proximidade funciona e mostra nota e texto de cada estacionamento, mas **não mostra disponibilidade** (execução).
- A **tolerância de chegada (REQ-04) não é informada ao motorista** (execução, confirmado pela equipe).
- A **avaliação pós-uso (REQ-05) não existe**: não há tela própria de avaliação, e a nota exibida na busca é um valor fixo escrito no `db.json`, não uma média calculada (execução).
- Pela leitura do código, a reserva seria gravada **direto como "confirmada"**, sem o estado "pendente" que o critério de 1.4.4 exige (REQ-03). Isso não foi observado em execução, porque o fluxo trava antes.
- O mapa não foi testado: o grupo não conseguiu configurar a chave do Google Cloud.
- Há **funcionalidade fora da EAP** (denúncias e sanções, métodos de pagamento, estorno simulado, entre outras, ver seção 5), sem solicitação de mudança registrada.
- A recomendação do relatório é **não aceitar** os 5 pacotes que falharam ou não foram demonstrados (1.4.1, 1.4.3, 1.4.4, 1.4.5 e 1.4.7) e **recomendar o aceite** dos 2 que passaram (1.4.2 e 1.4.6), sujeito à verificação independente. A decisão é do patrocinador.

## 3. Escopo: verificado, pendente e não demonstrado

### 3.1 As três perguntas do controle do escopo

| # | Pergunta | Resposta | Registro |
|---|---|---|---|
| 1 | O que está na EAP deste marco foi entregue? | **Não, parcialmente.** Faltam (execução): remoção de estacionamento; consulta e cancelamento de reservas pelo parceiro; exibição de disponibilidade na comparação; tela de avaliação e média calculada. Faltam: tolerância visível ao motorista (execução); status "pendente" antes da confirmação (código). Falta ainda o roteiro e o registro da demonstração (1.4.7). A reserva não se conclui (Q-12). | Q-01 a Q-08, Q-12 |
| 2 | O que foi entregue está na EAP? | **Não.** Há funcionalidades e decisões técnicas que não constam na linha de base e não têm solicitação de mudança (lista na seção 5.2). | M-01 a M-09 |
| 3 | O que foi entregue atende ao aceite do dicionário? | **Não.** 4 pacotes falharam, 1 não foi demonstrado e 2 passaram. | Seção 3.2 |

### 3.2 Pacote por pacote

A coluna "Critério observável" copia o dicionário v2.0.

#### 1.4.1 Painel do parceiro: estacionamento, vaga, tarifa e reservas recebidas

- **Critério observável:** Um estacionamento ou vaga cadastrado aparece na busca logo após o cadastro; a edição reflete na hora; a remoção faz o item sumir da busca e impede nova reserva; o parceiro consulta e cancela as reservas recebidas.
- **Resultado: FALHOU**
- **Evidência:**
  - Cadastro e edição de estacionamento, vagas e tarifas existem no código (`ParkingAdminPage.jsx`, requisições `POST` e `PATCH` em `parkings` e `spots`). **Não foi registrado em execução** se o item cadastrado aparece na busca logo após o cadastro nem se a edição reflete na hora.
  - A **remoção de vaga** existe no código (`DELETE spots`).
  - **Não existe remoção de estacionamento** (execução e código): não há `DELETE parkings` em nenhum arquivo. O administrador só consegue banir (`banned`) o estacionamento, o que não é remover.
  - **O parceiro não vê as reservas recebidas e não as cancela** (execução e código): o painel não lê a coleção `reservations`. O cancelamento de reserva existe só na conta do motorista.
  - Um parceiro novo não aparece "logo após o cadastro". A solicitação vai para `partnerRequests` com status `pending` e depende da aprovação do administrador.
- **Atividades da EAP:** 1.4.1.1 parcial (falta remover estacionamento); 1.4.1.2 prevista em código; 1.4.1.3 **ausente**.
- **Recomendação: não aceitar.**

#### 1.4.2 Perfis de acesso simulados (Cliente, Estacionamento, Administrador)

- **Critério observável:** Cada perfil abre apenas as telas marcadas na matriz perfil × funcionalidade do plano; o perfil Cliente não abre o painel do parceiro.
- **Resultado: PASSOU** (execução, confirmado pela equipe; REQ-08 aprovado no projeto do GitHub)
- **Evidência:**
  - **Execução:** o perfil Cliente não conseguiu usar o painel do parceiro, e o perfil Estacionamento não conseguiu usar as telas do Cliente. A equipe confirma que o controle de acesso por perfil (REQ-08) está correto no projeto.
  - **Código:** existem login e sessão por tipo (`driver`, `parking`, `admin`) e cada página protegida exige o tipo certo (`readDemoSession("driver" | "parking" | "admin")`).
  - A proteção fica no navegador (`localStorage`). Para o mock do M1 isso é aceitável, e o erro HTTP 403 é critério de 1.5.2, no M2.
  - Telas que a matriz (seção 4.2.2 do plano) prevê e **não existem**: Estacionamento consultar e cancelar reservas (matriz: x); Administrador criar e atualizar estacionamento, criar, atualizar e remover vaga, remover estacionamento (matriz: x); Cliente avaliar estacionamento (matriz: x). Esses casos estão registrados em Q-01, Q-02 e Q-07.
  - A busca é aberta sem login, enquanto a matriz marca "Pesquisar destino" só para o Cliente.
- **Recomendação: aceitar**, sujeito à verificação independente. O critério trata de quais telas cada perfil abre, e isso passou. As telas que a matriz prevê e não existem pertencem a outros pacotes e já estão em Q-01, Q-02 e Q-07.

#### 1.4.3 Busca e comparação em mapa

- **Critério observável:** A lista de estacionamentos próximos ao destino é exibida no mapa com preço, distância, horário e disponibilidade corretos para cada um.
- **Resultado: FALHOU**
- **Evidência:**
  - **Disponibilidade não é exibida** (execução e código): nenhum componente de busca mostra vagas livres ou ocupadas. As tags de vaga aparecem, mas isso não é disponibilidade.
  - **Funciona (execução):** a busca por proximidade lista os estacionamentos com nota e texto (nome e endereço). Não foi registrado se a lista mostra preço, horário e distância corretos.
  - **Mapa não testado** (execução): o grupo não conseguiu configurar a chave do Google Cloud, então não viu o mapa nem a busca por destino com o Google.
  - **Código:** com a chave do Google Maps, o **preço** vem do `priceLevel` do Google (nível de 1 a 4), não da tarifa do parceiro. Para parceiro, `loadLocalParkings` usa só a tarifa de 1 hora da vaga "Descoberta" (cai para Coberta e Especial só se não houver).
  - Sem a chave, a lista local (modo `json-server`) não calcula distância ao destino. O código define `distanceMeters` e `walkingMinutes` como `Number.MAX_SAFE_INTEGER` e a tela avisa que as "distâncias não [são] filtradas pelo destino".
  - O **mapa** depende de chave do Google Maps (`config.local.js`, hoje "COLOCAR SUA CHAVE AQUI"), de Places API (New), Routes API e faturamento. A linha de base previa OpenStreetMap/Leaflet. Sem a chave, o mapa não carrega. Isso não foi demonstrado.
- **Atividades da EAP:** 1.4.3.1 prevista em código (com Google); 1.4.3.2 **incompleta** (disponibilidade ausente; preço e distância incorretos fora do Google).
- **Recomendação: não aceitar.**

#### 1.4.4 Reserva com tolerância visível e pagamento simulado

- **Critério observável:** A vaga fica bloqueada para o motorista durante o período; a regra de tolerância aparece antes da confirmação; no mock, a reserva só passa a confirmada depois do retorno da simulação de pagamento, e antes disso o status é de reserva pendente.
- **Resultado: FALHOU**
- **Evidência:**
  - **Fluxo quebrado (execução):** na tela de reserva, o botão "Revisar solicitação" não avança, tanto escolhendo Pix quanto cartão. Não aparece mensagem na tela, no console do navegador nem no terminal da API. O motorista não consegue concluir uma reserva, e não sabe por quê (Q-12). Por isso, o bloqueio da vaga, o pagamento simulado e o status da reserva **não puderam ser observados em execução**.
  - **Tolerância não é informada (execução e código):** a equipe não viu a regra nas telas alcançadas, e a palavra não ocorre em `ReservationPage.jsx` nem nos componentes de reserva. A tolerância só existe como campo do painel do parceiro (padrão 15 minutos, a linha de base diz 30). A tela de confirmação final não foi alcançada, porque o fluxo trava antes.
  - **Não existe status pendente (código):** a reserva é criada já com `status: "confirmed"` e `paymentStatus: "simulated_approved"` (`ReservationPage.jsx`, objeto `reservation`). O critério pede o estado "pendente" até o retorno da simulação.
  - **Bloqueio de vaga (código):** há verificação de conflito de horário com reservas `confirmed` e `active`, com mensagem de erro. A própria tela reconhece que o `json-server` não garante exclusividade em acessos simultâneos, e essa limitação está documentada.
  - Pagamento por Pix e cartão simulado existe no código, mas a tela de pagamento não foi alcançada na execução.
- **Atividades da EAP:** 1.4.4.1 **não conclui** (o botão de revisão não avança); 1.4.4.2 **ausente** (execução e código); 1.4.4.3 **parcial** (simula no código, mas sem estado pendente, e não alcançada na execução).
- **Recomendação: não aceitar.**

#### 1.4.5 Avaliação pós-uso e histórico de reservas

- **Critério observável:** Só uma reserva concluída pode ser avaliada; a nota de 1 a 5 e o comentário ficam vinculados a ela; o histórico lista as reservas do motorista.
- **Resultado: FALHOU**
- **Evidência:**
  - **Não há avaliação** (execução e código): nenhum código cria registro em `reviews` (a coleção está vazia no `db.json`). Não há tela de nota, comentário nem status "concluída" (a busca por "concluída" ou "completed" não encontra nada).
  - Os estabelecimentos têm nota, mas ela é um **valor fixo** (campo `rating` do `db.json`, também digitável pelo próprio parceiro no painel). A média aparece na busca, mas não é calculada a partir de avaliações, e não há tela própria de avaliação (execução). Isso contradiz a regra de que só o motorista avalia depois da reserva, e pode enganar o usuário.
  - **Histórico existe no código**: a conta do motorista lista as reservas (confirmadas e canceladas) e permite cancelar. Não foi registrado em execução se ele lista só as reservas do próprio motorista.
- **Atividades da EAP:** avaliação **ausente**; histórico prevista em código.
- **Recomendação: não aceitar.**

#### 1.4.6 Frontend conectado ao `json-server`

- **Critério observável:** Os fluxos de 1.4.1 a 1.4.5 usam o `json-server`, não a API Express.
- **Resultado: PASSOU** (execução, confirmado pela equipe; REQ-09 aprovado no projeto do GitHub)
- **Evidência:**
  - **Execução:** a aplicação subiu com `npm run api` (`json-server`) e `npm run dev`, como no manual. Nenhuma API Express é usada.
  - **Código:** todas as chamadas vão por caminho relativo (`/parkings`, `/spots`, `/reservations`…) para o `json-server`, com o proxy do Vite para a porta 3000 (`vite.config.js`). Não há API Express.
  - `server.js` acrescenta ao `json-server` uma rota própria, `POST /admin/register`, com código de registro de administrador. Isso é lógica de servidor fora do mock puro (M-07).
  - O critério trata de qual backend os fluxos usam, não de os fluxos estarem completos. Os fluxos incompletos são tratados em 1.4.1, 1.4.3, 1.4.4 e 1.4.5.
- **Recomendação: aceitar**, sujeito à verificação independente.

#### 1.4.7 Demonstração do M1 e limitações do mock documentadas

- **Critério observável:** A demonstração da semana 8 executa o roteiro dos fluxos priorizados e registra a limitação do mock, e o patrocinador registra o aceite.
- **Resultado: NÃO FOI DEMONSTRADO**
- **Evidência:**
  - A demonstração do M1 ao professor **aconteceu**, segundo a equipe, mas a equipe não sabe o que foi mostrado e a data não está registrada. O pacote recebido não traz roteiro de demonstração nem registro do que foi executado.
  - O patrocinador **ainda não disponibilizou o resultado do M1**. O aceite, portanto, não está registrado e este relatório não o antecipa.
  - A limitação do mock aparece de forma dispersa: o `json-server` grava em `db.json`, sem transação nem exclusividade (texto na tela de confirmação); os manuais dizem que a autenticação e o pagamento são demonstrativos. Não há documento único de limitações.
  - O aceite é decisão do patrocinador e **não está marcado aqui**.
- **Recomendação: não aceitar até haver roteiro, execução registrada e documento de limitações.**

### 3.3 Resumo

| Pacote | Resultado | Recomendação |
|---|---|---|
| 1.4.1 Painel do parceiro | **Falhou** | Não aceitar |
| 1.4.2 Perfis de acesso | **Passou** | Aceitar |
| 1.4.3 Busca e comparação em mapa | **Falhou** | Não aceitar |
| 1.4.4 Reserva, tolerância, pagamento simulado | **Falhou** | Não aceitar |
| 1.4.5 Avaliação e histórico | **Falhou** | Não aceitar |
| 1.4.6 Frontend conectado ao `json-server` | **Passou** | Aceitar |
| 1.4.7 Demonstração e limitações do mock | Não foi demonstrado | Não aceitar |

## 4. Requisitos do marco 1 atendidos e pendentes

Matriz de rastreabilidade do plano (seção 4.3), limitada ao que o M1 cobre. REQ-10 (condução do projeto) e REQ-11 (trava de 90%, backend) não são do M1.

| Requisito | Pacotes do M1 | Situação | Motivo |
|---|---|---|---|
| REQ-01 Busca por destino com preço, distância, horário e disponibilidade | 1.4.3 | **Parcial** | Execução: a busca por proximidade funciona, com nota e texto. Faltam a disponibilidade (ausente) e o mapa (não testado, sem chave do Google). Pelo código, preço e distância ficam incorretos fora do Google. |
| REQ-02 Vaga bloqueada durante o período | 1.4.4 | **Pendente** | A reserva não conclui na execução (Q-12), então o bloqueio não pôde ser observado. Nenhum pacote verificado cobre este requisito. A verificação de conflito existe no código. |
| REQ-03 Pagamento simulado só confirma depois do retorno | 1.4.4 (1.4.4.3) | **Pendente** | Pela leitura do código, a reserva nasce confirmada, sem estado pendente. O pagamento não foi alcançado na execução. |
| REQ-04 Tolerância (no M1, só a visibilidade da regra) | 1.4.4 (1.4.4.2) | **Pendente** | A tolerância não é informada ao motorista (execução e código). |
| REQ-05 Avaliação vinculada à reserva concluída, média na busca | 1.4.5 | **Pendente** | A média aparece na busca, mas é um valor fixo escrito no `db.json`. Não há tela própria de avaliação nem avaliação vinculada a reserva concluída. |
| REQ-06 Painel do parceiro com CRUD de estacionamento e vaga | 1.4.1 | **Atendido, segundo a equipe** | REQ-06 está aprovado no projeto do GitHub. **Ressalva:** o pacote 1.4.1 falhou, porque o painel não remove estacionamento nem lista reservas, e o critério do pacote exige os dois. O requisito não tem pacote verificado (Q-01, Q-02). |
| REQ-07 Motorista e parceiro veem o mesmo status de reserva | 1.4.1 (1.4.1.3) | **Pendente** | A reserva não conclui (Q-12) e o parceiro não consulta reservas recebidas. |
| REQ-08 Controle de acesso por perfil | 1.4.2 | **Atendido** | 1.4.2 passou na execução. |
| REQ-09 Frontend sobre o mock | 1.4.6 | **Atendido** | 1.4.6 passou na execução. |

**Atendidos:** REQ-08 e REQ-09 (com pacote que passou) e REQ-06 (segundo a equipe, com a ressalva acima). **Parcial:** REQ-01. **Pendentes:** REQ-02, REQ-03, REQ-04, REQ-05 e REQ-07.

## 5. Questões e mudanças solicitadas

### 5.1 Registro de questões

Cada "não" das três perguntas de controle vira uma linha. Os prazos são **propostos** para o patrocinador confirmar. "Identificada em" é a data da verificação.

| ID | Pacote | Questão | Identificada em | Prazo proposto |
|---|---|---|---|---|
| Q-01 | 1.4.1 | Falta remover estacionamento (só há remoção de vaga). Administrador só bane. | 12/10/2026 | 20/10/2026 |
| Q-02 | 1.4.1.3 | Painel do parceiro não consulta nem cancela reservas recebidas (REQ-07). | 12/10/2026 | 20/10/2026 |
| Q-03 | 1.4.3 | Disponibilidade não é exibida. Preço do parceiro só da 1ª faixa. Distância só com chave Google; no modo `json-server` não há distância ao destino. | 12/10/2026 | 20/10/2026 |
| Q-04 | 1.4.3 | O mapa depende de chave e faturamento do Google; a base previa OpenStreetMap/Leaflet. **O próprio grupo não conseguiu configurar a chave no Google Cloud, então o mapa não foi testado.** O manual não diz o que fazer sem chave. O Tailwind e as fontes vêm de CDN, então a demonstração precisa de internet. | 12/10/2026 | 16/10/2026 (decisão do patrocinador) |
| Q-05 | 1.4.4.2 | A tolerância não é informada ao motorista (execução). O padrão do painel é 15 min; a base diz 30. | 12/10/2026 | 20/10/2026 |
| Q-06 | 1.4.4.3 | Reserva gravada direto como `confirmed` / `simulated_approved`; falta o estado pendente. | 12/10/2026 | 20/10/2026 |
| Q-07 | 1.4.5 | Avaliação inexistente: sem tela própria e sem status "concluída". A nota exibida na busca é um valor fixo do `db.json` (também digitável pelo parceiro), não uma média de avaliações. | 12/10/2026 | 20/10/2026 |
| Q-08 | 1.4.7 | A demonstração aconteceu, mas não há roteiro, registro do que foi executado, data registrada nem documento único de limitações do mock. O resultado do M1 ainda não foi disponibilizado pelo patrocinador. | 12/10/2026 | 20/10/2026 |
| Q-09 | Verificação | A execução cobriu instalação, perfis, painel do parceiro, busca e avaliação. **Faltam**: cadastro e edição aparecendo na busca (1.4.1); mapa com chave (1.4.3); histórico do motorista (1.4.5); e a reserva ponta a ponta, que depende de Q-12 (1.4.4). Roteiro no Anexo A. | 12/10/2026 | 14/10/2026 |
| Q-10 | 1.3.2 | `db.json` com resíduos de teste ("estacionamento coxinha", um parceiro de teste com `googlePlaceId` "teste") e reservas confirmadas que ocupam vagas. O repositório tem o arquivo `tatus` (saída de `git diff`) e `demandas.txt`. | 12/10/2026 | 20/10/2026 |
| Q-11 | 1.3.2 | O mock "Valonguinho" usa dados de um estabelecimento real do Google Maps (Place ID, telefone, endereço, avaliação, horário) sem acordo. A regra 9 do plano diz que dados reais de parceiro só entram com acordo prévio. A documentação do próprio mock diz que não há parceria. | 12/10/2026 | 16/10/2026 (decisão do patrocinador) |
| Q-12 | 1.4.4 | **Defeito crítico:** na tela de reserva, o botão "Revisar solicitação" não avança, com Pix nem com cartão, e não mostra mensagem na tela, no console do navegador ou no terminal da API. Nenhuma reserva é concluída. A causa não foi investigada. | 12/10/2026 | 16/10/2026 |

Observação sobre prazo: a entrega é parcial (4 de 7 pacotes com falha, 3 sem demonstração). Se a data de entrega foi posterior ao prazo do M1, isso é medido no Status Report 2.

### 5.2 Registro de mudanças solicitadas

Itens construídos fora da EAP e da declaração do escopo. Não há solicitação de mudança registrada para nenhum deles. A equipe de gestão deve confirmar isso no registro do plano (pacote 1.1.2). "Gostar da tela não aprova escopo novo": a recomendação é não incorporar nada sem decisão do patrocinador.

| ID | Funcionalidade ou decisão fora da base | Onde está | Efeito sobre a base | Recomendação |
|---|---|---|---|---|
| M-01 | **Denúncias** do motorista e **tratamento pelo administrador**, com resposta e **banimento** do estacionamento por prazo | `MyReportsPage.jsx`, `RequestTreatmentPage.jsx`, `minhasDenuncias.html`, `tratamentoRequisicoes.html` | Escopo novo; afeta REQ-08 e a matriz de perfis | Não incorporar sem pedido de mudança |
| M-02 | **Aprovação de parceiros** pelo administrador antes de o estacionamento existir | `partnerRequests`, `RequestTreatmentPage.jsx` | Contradiz "aparece na busca logo após o cadastro" (1.4.1) | Decidir: ou entra na base, ou o cadastro é direto |
| M-03 | **Gestão de métodos de pagamento** (cartões salvos, cartão padrão) | `PaymentMethodsPage.jsx`, `metodosPagamento.html` | Escopo novo | Não incorporar sem pedido de mudança |
| M-04 | **Edição de reserva e cancelamento com estorno ou cobrança adicional simulada**, regra de 24 h de antecedência | `UserAccountPage.jsx` | Cancelar e atualizar reserva constam na matriz; a regra de 24 h e o estorno não | Decidir se a regra entra na base |
| M-05 | **Tarifas por faixa de duração** (3 faixas configuráveis), **tags de vaga** (Coberta, Descoberta, Especial), horário por dia e pernoite | `parkingPricing.js`, `spotFeatures.js`, `ParkingAdminPage.jsx` | A regra 1 do plano diz preço fixo definido pelo parceiro | Decidir se substitui a regra 1 |
| M-06 | **Cadastro de veículos** e conta do motorista, **exigência de veículo** para reservar | `UserAccountPage.jsx`, `cadastroUsuario.html`, `contaUsuario.html` | Escopo novo (cadastro e login apoiam 1.4.2; veículo não) | Não incorporar sem pedido de mudança |
| M-07 | **Cadastro de administrador com código de registro**, rota própria no servidor do mock (código padrão `administrador123`, documentado nos manuais) | `server.js`, `AdministratorRegistrationPage.jsx` | Lógica de servidor no mock; afeta 1.4.6 | Retirar ou registrar como mudança |
| M-08 | **Estado do frontend com TanStack Query, React Hook Form e Zod, sem Redux** | `package.json`, `AppProviders.jsx` | O plano, o termo e 1.3.1 citam "React com Redux" | Pedido de mudança técnica |
| M-09 | **Mapa com Google Maps Platform** em vez de OpenStreetMap/Leaflet | `DriverPage.jsx`, `config.example.js` | Divergência da declaração do escopo; custo de chave e faturamento (efeito de custo vai ao Status Report 2) | Pedido de mudança técnica |

## 6. Próximas ações e decisões pedidas ao patrocinador

### 6.1 Decisões pedidas ao patrocinador

| # | Decisão | Prazo proposto |
|---|---|---|
| D1 | Aceitar ou recusar cada pacote do M1 depois da verificação independente. A recomendação da gestão, hoje, é **aceitar 1.4.2 e 1.4.6** e **não aceitar os outros cinco** (seção 3.3). O resultado do M1 ainda não foi disponibilizado pelo patrocinador; o aceite continua sendo dele e nada aqui está marcado como aceito. | 23/10/2026 |
| D2 | Para M-01 a M-07: incorporar à linha de base (com pedido de mudança e efeito em cronograma e custo, no Status Report 2), retirar do M1 ou manter como extra fora do aceite. | 16/10/2026 |
| D3 | Para M-08 e M-09: aprovar ou recusar a troca de Redux por TanStack Query e de Leaflet por Google Maps. A decisão define o que a PSW corrige em Q-04. | 16/10/2026 |
| D4 | Autorizar ou vetar o uso do estabelecimento real "Valonguinho" como dado do mock (Q-11). | 16/10/2026 |
| D5 | Definir quem faz a verificação independente e quando, depois da correção da PSW. | 16/10/2026 |

### 6.2 Próximas ações

| # | Ação | Prazo proposto |
|---|---|---|
| A1 | Executar os testes que faltam no Anexo A (Q-09) e atualizar este relatório se algum resultado mudar | 14/10/2026 |
| A2 | Corrigir Q-01 e Q-02 (remoção de estacionamento; reservas do parceiro) | 20/10/2026 |
| A3 | Corrigir Q-03 (disponibilidade, preço e distância) conforme D3 | 20/10/2026 |
| A4 | Corrigir Q-05 e Q-06 (tolerância visível; estado pendente) | 20/10/2026 |
| A5 | Implementar a avaliação vinculada à reserva concluída e calcular a média a partir das avaliações em vez da nota fixa (Q-07) | 20/10/2026 |
| A6 | Entregar roteiro da demonstração, execução registrada e documento de limitações do mock (Q-08) | 20/10/2026 |
| A7 | Limpar `db.json`, remover arquivos estranhos do repositório e tratar o mock com dados reais (Q-10, Q-11) | 20/10/2026 |
| A8 | Registrar M-01 a M-09 no registro de mudanças oficial, ou confirmar que já existem | 14/10/2026 |
| A9 | **Prioridade:** investigar e corrigir o botão "Revisar solicitação" que não avança (Q-12); sem isso nenhuma reserva se conclui e A4 não pode ser verificado | 16/10/2026 |

Os prazos são sugestões e devem ser confirmados pelo patrocinador.

## Anexo A — Testes de execução: feitos e pendentes

O manual de instalação funcionou sem ajuste na máquina do grupo. Os testes abaixo seguem o `MANUAL_INSTALACAO.md`. Registrar o resultado observado e anexar captura de tela de cada passo.

**Preparação (feito):** `npm install`, `npm run api` (`json-server` em `http://localhost:3000`) e `npm run dev` (Vite em `http://localhost:5173`).

| Pacote | Teste | Situação |
|---|---|---|
| 1.4.1 | Entrar como `parceiro@exemplo.test`; procurar remoção de estacionamento e lista de reservas recebidas | **Feito**: ausentes |
| 1.4.1 | Cadastrar um estacionamento com vagas e tarifas e procurar por ele na busca; editar o nome e conferir a busca; remover uma vaga e tentar reservá-la | **Pendente** |
| 1.4.2 | Cliente no painel do parceiro; Estacionamento nas telas do Cliente; perfis comparados com a matriz 4.2.2 | **Feito**: passou |
| 1.4.3 | Conferir preço, distância, horário e disponibilidade na lista de estacionamentos | **Feito**: disponibilidade ausente |
| 1.4.3 | Pesquisar um destino com o mapa do Google | **Pendente** (depende de chave, Q-04); se o grupo decidir não usar Google, testar a alternativa aprovada |
| 1.4.4 | Fazer uma reserva até o fim, com Pix e com cartão | **Feito**: trava em "Revisar solicitação" (Q-12) |
| 1.4.4 | Depois da correção de Q-12: ver a tela final de confirmação com a tolerância; ver se existe o status pendente; tentar reservar a mesma vaga e período em outra aba; conferir o `status` gravado no `db.json` | **Pendente** |
| 1.4.5 | Procurar como avaliar uma reserva | **Feito**: ausente |
| 1.4.5 | Abrir o histórico de um motorista e conferir se lista só as reservas dele | **Pendente** |
| 1.4.6 | Conferir que o frontend usa o `json-server` e nenhuma API Express | **Feito**: passou |
| 1.4.7 | Registrar a data da demonstração e o que foi mostrado; obter o resultado do M1 com o patrocinador | **Pendente** |

**Como reproduzir Q-12 e o que descartar.** Na tela de reserva (`paginaReserva.html?placeId=demo-park-abc`), com motorista logado, preencher data, entrada e saída, escolher uma vaga e clicar em "Revisar solicitação". O código só avança se todos estes itens estiverem certos; qualquer um deles pode explicar o botão "mudo". São hipóteses a descartar, não causas confirmadas:
- o botão estar desabilitado por carregamento ou por aviso do estabelecimento (por exemplo, o "Estacionamento DEF" está banido no `db.json`);
- nome, e-mail ou celular do motorista inválidos no formulário;
- nenhum veículo selecionado (o campo é obrigatório);
- nenhuma vaga escolhida, ou horário fora do funcionamento ou no passado;
- a vaga já ocupada por uma reserva `confirmed` no `db.json`.

Se nenhuma dessas hipóteses explicar, abrir a aba "Rede" do navegador e anotar a requisição que falha. Se o botão realmente não responde mesmo com tudo certo, é defeito de 1.4.4.

## Anexo B — Referências no código

| Achado | Arquivo |
|---|---|
| Reserva gravada como `confirmed` / `simulated_approved` | `FluxoPark/src/pages/ReservationPage.jsx` (objeto `reservation`, função `completePayment`) |
| Verificação de conflito de horário | `ReservationPage.jsx` (função `isSpotAvailable`) |
| Remoção de vaga, sem remoção de estacionamento | `ParkingAdminPage.jsx` (`DELETE spots/...`) |
| Tolerância só no painel do parceiro | `ParkingAdminPage.jsx` (`toleranceMinutes`) |
| Nota fixa, digitável pelo parceiro | `ParkingAdminPage.jsx` (campo `parking-rating`) |
| Modo `json-server` sem distância ao destino | `DriverPage.jsx` (`loadLocalParkings`) |
| Histórico e cancelamento do motorista | `UserAccountPage.jsx` |
| Rota própria `/admin/register` | `server.js` |
| Stack sem Redux; Google Maps; Tailwind via CDN | `package.json`, `DriverPage.jsx`, `paginaInicialMotorista.html` |