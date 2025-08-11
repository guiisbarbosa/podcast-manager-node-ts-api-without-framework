# Nome do Aplicativo

### Podcast Manager

### Descrição

Um app ao estilo netflix onde eu possa centralizar diferente episódios de podcasts seprados por categoria

### Domínio

Podcasts feitos em vídeo

### Features

- Listar os episódios de podcasts em seções de categorias
  - [saúde, fitness, mentalidade, humor]
- Filtra episódios por nome de podcast

## Como

#### Feature:

- Listar os episódios de podcasts em seções de categorias

### Como vou implementar:

GET: retorna lista de episódios.

Response: 

```js
[
  {
    podcastName: "Flow",
    episode: "JONES MANOEL - Flow #479",
    videoId: "dpKghyaE0vE",
    cover:
      "https://i.ytimg.com/vi/dpKghyaE0vE/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=dpKghyaE0vE",
    categories: ["política", "esquerda"],
  },
  {
    podcastName: "Inteligência Limitada",
    episode: "CIÊNCIA X ANTICIÊNCIA: TRÊS ELEMENTOS, CARLOS, EMILIO E KAMILA - Inteligência Ltda. Podcast #1570",
    videoId: "QZDpQo4Q884",
    cover:
      "https://i.ytimg.com/vi/QZDpQo4Q884/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=QZDpQo4Q884",
    categories: ["ciência", "anticiência"],
  },
];
```

GET: retorna lista de episódios baseado em um parâmetro enviado pelo cliente do nome do podcast.