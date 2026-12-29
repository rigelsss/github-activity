# GitHub Activity

Ferramenta de linha de comando que mostra a atividade pública recente de um usuário do GitHub.


Projeto do roadmap.sh: https://roadmap.sh/projects/github-user-activity

## Funcionalidades

- Busca os eventos públicos mais recentes de um usuário na API do GitHub (até 30)
- Mostra cada evento como uma frase em português
- Avisa quando o usuário não existe, quando não há atividade e quando a API falha
- Mostra a atividade da mais recente para a mais antiga

## Requisitos

- Node.js 22 ou mais recente

Não usa bibliotecas externas nem precisa de chave de API.

## Instalação

```
git clone https://github.com/rigelsss/github-activity.git
cd github-activity
```

## Uso

```
node index.js <usuário>
```

Exemplo:

```
node index.js rigelsss
```

Exemplo de saída (ilustrativo):

```
- Enviou commits para rigelsss/expense-tracker (branch main)
- Criou o repositório rigelsss/expense-tracker
- Marcou com estrela nodejs/node
```

## Eventos

| Evento da API | Frase mostrada |
|---|---|
| `PushEvent` | `- Enviou commits para dono/repo (branch main)` |
| `WatchEvent` | `- Marcou com estrela dono/repo` |
| `ForkEvent` | `- Fez um fork de dono/repo` |
| `CreateEvent` (repositório) | `- Criou o repositório dono/repo` |
| `CreateEvent` (branch) | `- Criou a branch dev em dono/repo` |
| `CreateEvent` (tag) | `- Criou a tag v1.0 em dono/repo` |
| `IssuesEvent` (aberta) | `- Abriu uma issue em dono/repo` |
| `IssuesEvent` (fechada) | `- Fechou uma issue em dono/repo` |
| `PullRequestEvent` (aberto) | `- Abriu um pull request em dono/repo` |
| Qualquer outro | `- Outra atividade em dono/repo (DeleteEvent)` |

## Mensagens

| Situação | Mensagem | Código de saída |
|---|---|---|
| Sem usuário no comando | `uso: node index.js <usuário>` | 1 |
| Usuário não existe | `Erro: usuário "abc" não encontrado.` | 1 |
| Limite de requisições atingido | `Erro: limite de requisições do GitHub atingido. Tente novamente mais tarde.` | 1 |
| Outra resposta de erro da API | `Erro: o GitHub respondeu com o código 500.` | 1 |
| Sem conexão | `Erro: não foi possível conectar ao GitHub.` | 1 |
| Usuário sem atividade recente | `Nenhuma atividade recente encontrada.` | 0 |

## Testes

```
npm test
```

## Organização do código

| Arquivo | Papel |
|---|---|
| `index.js` | Lê o usuário digitado, chama as outras partes e mostra o resultado |
| `github.js` | Faz a requisição à API do GitHub |
| `formatar.js` | Transforma um evento em frase |
| `ordenar.js` | Ordena os eventos por data |
| `tests/formatar.test.js` | Testes da formatação |
| `tests/ordenar.test.js` | Testes da ordenação |

## Decisões

- **Sem quantidade de commits.** O exemplo do roadmap.sh mostra "Pushed 3 commits", mas a documentação atual da API não lista esse número no `PushEvent`. Por isso, a frase mostra a branch.
- **Sem bibliotecas externas.** O enunciado não permite usá-las na busca, e o Node já oferece `fetch` e `node:test`.
- **Formatação separada da requisição.** Assim, os testes rodam sem internet.

## Tecnologias

JavaScript, Node.js, `fetch`, `node:test`
