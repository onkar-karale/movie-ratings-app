export type Movie = {
  id: string;
  title: string;
  year: number;
  genre: string;
  emoji: string;
  plot: string;
};

export const movies: Movie[] = [
  {
    id: "inception",
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    emoji: "🌀",
    plot: "A thief who steals secrets from people's dreams is given a chance to plant an idea instead.",
  },
  {
    id: "interstellar",
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    emoji: "🚀",
    plot: "Explorers travel through a wormhole in space to try to save humanity.",
  },
  {
    id: "the-matrix",
    title: "The Matrix",
    year: 1999,
    genre: "Action",
    emoji: "💊",
    plot: "A hacker discovers that reality is a simulation and joins a rebellion against its controllers.",
  },
  {
    id: "the-dark-knight",
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    emoji: "🦇",
    plot: "Batman faces a chaotic criminal mastermind who pushes Gotham to its breaking point.",
  },
  {
    id: "parasite",
    title: "Parasite",
    year: 2019,
    genre: "Thriller",
    emoji: "🏠",
    plot: "A poor family schemes its way into the lives of a wealthy household, with unexpected consequences.",
  },
  {
    id: "spirited-away",
    title: "Spirited Away",
    year: 2001,
    genre: "Animation",
    emoji: "🐉",
    plot: "A girl wanders into a world of spirits and must work to free her parents and return home.",
  },
  {
    id: "the-godfather",
    title: "The Godfather",
    year: 1972,
    genre: "Crime",
    emoji: "🌹",
    plot: "The aging head of a crime family hands control to his reluctant youngest son.",
  },
  {
    id: "whiplash",
    title: "Whiplash",
    year: 2014,
    genre: "Drama",
    emoji: "🥁",
    plot: "A young drummer pushes himself to the limit under a ruthless music instructor.",
  },
  {
    id: "toy-story",
    title: "Toy Story",
    year: 1995,
    genre: "Animation",
    emoji: "🤠",
    plot: "A cowboy doll feels threatened when a flashy space ranger toy becomes his owner's new favorite.",
  },
  {
    id: "gladiator",
    title: "Gladiator",
    year: 2000,
    genre: "Action",
    emoji: "⚔️",
    plot: "A betrayed Roman general becomes a gladiator and seeks revenge on the emperor who wronged him.",
  },
];

export const getMovie = (id: string) => movies.find((m) => m.id === id);
