# Podcast Manager

### Description (Para quê?)
- Aplicativo, no mesmo estilo do Netflix, para agrupar vários episódios de podcasts de vários canais, separados por categoria, para escolha do usuário.

### Domínio
- Podcasts feitos em vídeo e filtrados do Youtube

### Features (Funcionalidades)
- Listas os episódios dos podcasts em sessões de categorias
    - [saúde, fitness, bem-estar, mentalidade, humor, esporte]
- Filtrar episódios pelo nome do canal do podcast

## Como fazer?
#### Feature:
- Listar os episódios dos podcasts em sessões de categorias:

### Como vou implementar?
- Vamos retornar uma API Rest (com os dados em formato JSON) os seguintes dados:
    - Nome do canal do podcast;
    - Nome do episódio;
    - Imagem da capa do episódio;
    - Link do episódio;
    - Categorias;

``` JS
[
    {
        podcastName: "Flow",
        episodeName: "COMO COMEÇAR A CORRER",
        videoId: "8RyxEvnohQk"
        coverImage: "https://i.ytimg.com/vi/8RyxEvnohQk/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=8RyxEvnohQk",
        categories: ["saúde", "esporte"]
    },
    {
        podcastName: "Flow",
        episodeName: "MONJA COEN - Flow #484",
        videoId: "vNigNkNyj48"
        coverImage: "https://i.ytimg.com/vi/vNigNkNyj48/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=vNigNkNyj48",
        categories: ["mente", "bem-estar"]
    }
]
```
