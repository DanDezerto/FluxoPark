# AV2 de PSW — FluxoPark

Repositório `DanDezerto/FluxoPark`, branch `main`, commit `8f40ccb7`.

A nota do produto é a do grupo. Quem não tem commit em código da aplicação de 07/10 até 08/12 às 18:30 recebe 60% dessa nota.

| Aluno | Nota | Observação |
| --- | ---: | --- |
| Daniel Dezerto Rimes | 73 |  |
| Ricardo Garcia Franco | 73 |  |
| Fernando Lira Barbosa | 73 |  |
| Walter Veridiano dos Santos | 44 | Sem commit no repositório no período |

## Nota do produto: 73/100

| Bloco | Pontos |
| --- | ---: |
| API e persistência | 21 / 25 |
| Validação | 5 / 15 |
| JWT | 22 / 30 |
| Acesso ao dado | 25 / 30 |

## Pontos e arquivos

| Item | Pontos | Arquivo | O que foi visto |
| --- | ---: | --- | --- |
| Express com as rotas da aplicação | 4 / 8 | `backend/server.js`, `prismaRoutes.js` | `/checkout-sessions` só existe no modo de arquivo JSON. Com o banco, a reserva não pode ser feita pela tela |
| Dado continua após reiniciar | 12 / 12 | `prismaRoutes.js`, `prisma/schema.prisma` | Prisma com PostgreSQL |
| Frontend chama a API | 5 / 5 | `frontend/src/lib/demoAccounts.js` | |
| Zod no front | 3 / 5 | `lib/reservationSchema.js` | Só o formulário de reserva usa Zod; login e cadastros não |
| Zod no back | 0 / 7 | `backend/package.json` | Não há Zod |
| Erro de validação na resposta | 2 / 3 | `prismaRoutes.js` | Há checagens com 400, mas o cadastro de motorista vazio dá 500 e aceita e-mail `x` |
| Telas e rotas de login e registro | 8 / 8 | `pages/UserLoginPage.jsx`, `UserRegistrationPage.jsx` | |
| Senha com hash | 6 / 6 | `backend/passwords.js` | bcrypt; no banco, `$2b$10$…` |
| Token, reenvio e saída | 8 / 8 | `passport.js`, `demoAccounts.js` | Passport JWT; sair apaga o token |
| Renovação | 0 / 8 | `backend/token.js` | Não há rota; o token vence em 8 h |
| Dono sai do token, lista filtrada | 10 / 10 | `passport.js`, `prismaRoutes.js` | |
| Sem token, 401 | 5 / 5 | `passport.js` | |
| Recurso de outra pessoa | 5 / 10 | `prismaRoutes.js` (`save`) | Motorista é barrado. Parceiro não: ver abaixo |
| Perfis a mais com tela | 5 / 5 | `ParkingAdminPage.jsx`, `RequestTreatmentPage.jsx` | Parceiro e administrador |

## O que foi executado

PostgreSQL 16 em Docker; API e Vite em Node 20.

| Execução | Resultado |
| --- | --- |
| `prisma migrate deploy` e `db:import` | Migrações e dados de demonstração aplicados |
| Cadastro e login de dois motoristas | 201 e 200; e-mail repetido, 409; senha errada, 401 |
| Renovação | Não existe |
| Reinício da API | Reserva e método de pagamento continuaram |
| Segundo motorista nos recursos do primeiro (reserva, cadastro, pagamento, denúncia) | 403 ou 404 |
| Rotas protegidas sem token | 401 |
| `POST /checkout-sessions` | **404** "Coleção não encontrada" |
| Tela de reserva, com data, horário e vaga | Botão **"Pagamento indisponível"**, desabilitado |
| `POST /reservations` direto | 201 (a tela não usa essa rota) |
| Parceiro 2 lê, edita ou exclui a unidade do parceiro 1 | 403 |
| Parceiro 2 cria vaga na unidade do parceiro 1 | **201**, a vaga aparece para o parceiro 1 |
| Parceiro 2 faz `PATCH` na própria conta com `password` e `parkingIds` incluindo a unidade 1 | **200**; após novo login, renomeou a unidade do parceiro 1 |
| Motorista faz `PATCH` no próprio método de pagamento com `userId` de outro | 200; o método passa para a conta alheia |
| Cadastro de administrador com `administrador123` | 201 sem variável configurada; o administrador lê tudo |
| Tela: cadastro, login, sair; telas de administrador e parceiro | Funcionaram |
| Build do frontend | Compilou |

## Observações

- O código de administrador padrão está em `MANUAL_OPERACAO.md` e pode ser trocado por `ADMIN_REGISTRATION_CODE`.
