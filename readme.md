# 🎧 Podcast Manager

[](https://www.google.com/search?q=/)

## 📝 Descrição do Projeto

O **Podcast Manager** é um aplicativo concebido para funcionar como um agregador de conteúdo de podcasts em vídeo, similar a uma plataforma de streaming (como a Netflix). Seu objetivo é centralizar e organizar episódios de diversos canais do YouTube, categorizando-os para facilitar a descoberta e a escolha pelo usuário.

---

## 🎯 Domínio e Funcionalidades

### Domínio

O projeto foca exclusivamente em **Podcasts feitos em vídeo** e extraídos ou filtrados da plataforma **YouTube**.

### Principais Funcionalidades (Features)

- **Listagem por Episódios:** Agrupa e lista os episódios em sessões temáticas, permitindo uma navegação organizada.
- **Filtro por Canal:** Permite ao usuário filtrar a lista de episódios exibidos pelo nome específico do canal de podcast.

---

## 🚀 Tecnologias Utilizadas

Seu projeto é uma aplicação de backend construída em **TypeScript** e executada em **Node.js**, utilizando um _stack_ de desenvolvimento moderno e sem a dependência de frameworks robustos (como Express ou NestJS), pelo que o código inicial indica.

| Tecnologia     | Link Oficial                                                       | Descrição no README                                               |
| :------------- | :----------------------------------------------------------------- | :---------------------------------------------------------------- |
| **Node.js**    | [https://nodejs.org/](https://nodejs.org/)                         | Ambiente de execução JavaScript _cross-platform_ e _open-source_. |
| **TypeScript** | [https://www.typescriptlang.org/](https://www.typescriptlang.org/) | Superset tipado do JavaScript que compila para JS puro.           |

### 🛠️ Ferramentas de Desenvolvimento

As seguintes ferramentas são usadas para compilação, execução e monitoramento do projeto durante o desenvolvimento:

| Ferramenta | Link Oficial                                                                 | Uso no Projeto (scripts)                                                                                                              |
| :--------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| **TSX**    | [https://github.com/privatenumber/tsx](https://github.com/privatenumber/tsx) | Utilitário usado para executar arquivos **TypeScript** diretamente no **Node.js** sem compilação prévia (`start:dev`, `start:watch`). |
| **tsup**   | [https://tsup.js.org/](https://www.google.com/search?q=https://tsup.js.org/) | _Bundler_ e _packer_ eficiente usado para compilar (`dist`) o código TypeScript para JavaScript antes da produção.                    |

## 🛠️ Implementação da API REST

A aplicação backend é uma **API REST** desenvolvida para servir os dados dos episódios em formato **JSON** para o frontend.

### Estrutura de Dados (Payload JSON)

A API retorna uma lista de objetos, cada um representando um episódio de podcast.

| Campo         | Tipo         | Descrição                                      |
| :------------ | :----------- | :--------------------------------------------- |
| `podcastName` | String       | Nome do canal do podcast.                      |
| `episodeName` | String       | Título completo do episódio.                   |
| `videoId`     | String       | ID exclusivo do vídeo no YouTube.              |
| `coverImage`  | String       | URL da imagem de capa (thumbnail) do episódio. |
| `link`        | String       | Link direto para o episódio no YouTube.        |
| `categories`  | String Array | Lista de categorias a que o episódio pertence. |

## 💻 Estrutura do Servidor (Node.js)

O backend é construído em **Node.js** puro (sem frameworks como Express.js), utilizando a arquitetura de roteamento manual e delegação para _controllers_.

### Roteamento Principal

A função principal (`app`) lida com o roteamento com base no método HTTP (`GET`) e na URL da requisição.

### Rotas e Controladores

| Rota                               | Método HTTP | Função do Controller | Descrição                                                                          |
| :--------------------------------- | :---------- | :------------------- | :--------------------------------------------------------------------------------- |
| `/list` (ou `Routes.LIST`)         | `GET`       | `getEpisodeList`     | Retorna a lista completa de episódios.                                             |
| `/episodes` (ou `Routes.EPISODES`) | `GET`       | `getFilterEpisodes`  | Retorna episódios filtrados com base em parâmetros de _query_ (ex: nome do canal). |
