// src/data/movies.js - Add to existing file

export const allMovies = [
  { 
    id: 1, title: "Stranger Things", year: "2022", maturity: "16+", duration: "4 Seasons", 
    rating: 4.8, category: "Trending", genre: "Sci-Fi Horror", 
    img: "https://picsum.photos/id/1/300/450",
    director: "The Duffer Brothers",
    cast: "Millie Bobby Brown, Finn Wolfhard, David Harbour",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl."
  },
  { 
    id: 2, title: "Squid Game", year: "2021", maturity: "18+", duration: "1 Season", 
    rating: 4.7, category: "Trending", genre: "Thriller", 
    img: "https://picsum.photos/id/2/300/450",
    director: "Hwang Dong-hyuk",
    cast: "Lee Jung-jae, Park Hae-soo, Wi Ha-joon",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes."
  },
  { 
    id: 3, title: "Wednesday", year: "2022", maturity: "14+", duration: "1 Season", 
    rating: 4.6, category: "Trending", genre: "Comedy Mystery", 
    img: "https://picsum.photos/id/3/300/450",
    director: "Tim Burton",
    cast: "Jenna Ortega, Emma Myers, Hunter Doohan",
    description: "Follows Wednesday Addams' years as a student at Nevermore Academy, where she attempts to master her emerging psychic ability and solve a murder mystery."
  },
  { 
    id: 4, title: "The Witcher", year: "2021", maturity: "18+", duration: "3 Seasons", 
    rating: 4.5, category: "Trending", genre: "Fantasy", 
    img: "https://picsum.photos/id/4/300/450",
    director: "Lauren Schmidt",
    cast: "Henry Cavill, Anya Chalotra, Freya Allan",
    description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts."
  },
  { 
    id: 5, title: "Money Heist", year: "2021", maturity: "16+", duration: "5 Parts", 
    rating: 4.7, category: "Trending", genre: "Crime", 
    img: "https://picsum.photos/id/5/300/450",
    director: "Álex Pina",
    cast: "Úrsula Corberó, Álvaro Morte, Itziar Ituño",
    description: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan."
  },
  // Add more movies with full details...
  { 
    id: 11, title: "Extraction 2", year: "2023", maturity: "18+", duration: "2h 8m", 
    rating: 4.5, category: "Popular", genre: "Action", 
    img: "https://picsum.photos/id/11/300/450",
    director: "Sam Hargrave",
    cast: "Chris Hemsworth, Golshifteh Farahani, Adam Bessa",
    description: "After barely surviving his grievous wounds from his mission in Dhaka, Bangladesh, Tyler Rake is back, and his team is ready to take on their next mission."
  },
  { 
    id: 12, title: "The Gray Man", year: "2022", maturity: "16+", duration: "2h 9m", 
    rating: 4.3, category: "Popular", genre: "Action Thriller", 
    img: "https://picsum.photos/id/12/300/450",
    director: "Russo Brothers",
    cast: "Ryan Gosling, Chris Evans, Ana de Armas",
    description: "When the CIA's most skilled mercenary discovers certain agency secrets, he becomes a primary target for a global manhunt by international assassins."
  },
  { 
    id: 13, title: "Red Notice", year: "2021", maturity: "13+", duration: "1h 58m", 
    rating: 4.2, category: "Popular", genre: "Action Comedy", 
    img: "https://picsum.photos/id/13/300/450",
    director: "Rawson Thurber",
    cast: "Dwayne Johnson, Ryan Reynolds, Gal Gadot",
    description: "An Interpol agent tracks the world's most wanted art thief, who ends up becoming his reluctant partner to catch an elusive robber."
  },
  // Add more as needed...
];

// Helper to generate movies with full details
for (let i = 14; i <= 40; i++) {
  const categories = ["Trending", "Popular", "New"];
  const genres = ["Action", "Comedy", "Drama", "Thriller", "Romance", "Sci-Fi", "Horror"];
  const titles = ["The Crown", "Dark", "Ozark", "Queen's Gambit", "Bridgerton", "The Crown", "Peaky Blinders", "Vikings", "Narcos", "Elite"];
  
  allMovies.push({
    id: i,
    title: titles[i % titles.length] + ` ${Math.floor(i/5) + 1}`,
    year: (2020 + (i % 3)).toString(),
    maturity: i % 2 === 0 ? "16+" : "18+",
    duration: i % 3 === 0 ? "2h 30m" : i % 2 === 0 ? "3 Seasons" : "1 Season",
    rating: 3.5 + (i % 15) / 10,
    category: categories[i % categories.length],
    genre: genres[i % genres.length],
    img: `https://picsum.photos/id/${30 + i}/300/450`,
    director: ["Christopher Nolan", "Martin Scorsese", "Quentin Tarantino", "Spike Lee"][i % 4],
    cast: "A-List Hollywood Stars, Award-Winning Actors",
    description: `Experience the gripping story of ${titles[i % titles.length]} - a ${genres[i % genres.length]} masterpiece that has captivated audiences worldwide. With stunning performances and an engaging plot, this is a must-watch for all cinema lovers.`
  });
}



export const categories = {
  "🔥 Trending Now": allMovies.filter(m => m.category === "Trending"),
  "⭐ Popular on Netflix": allMovies.filter(m => m.category === "Popular"),
  "🆕 New Releases": allMovies.filter(m => m.category === "New"),
  "💥 Action & Adventure": allMovies.filter(m => m.genre === "Action"),
  "😂 Comedies": allMovies.filter(m => m.genre === "Comedy"),
  "🎭 Drama": allMovies.filter(m => m.genre === "Drama"),
  "🚀 Sci-Fi & Fantasy": allMovies.filter(m => m.genre === "Sci-Fi" || m.genre === "Fantasy"),
  "💕 Romantic Movies": allMovies.filter(m => m.genre === "Romance"),
  "🔪 Thrillers": allMovies.filter(m => m.genre === "Thriller" || m.genre === "Mystery"),
  "📺 Watch It Again": [...allMovies].sort(() => 0.5 - Math.random()).slice(0, 10),
  "🏆 Top 10 in India": [...allMovies].sort((a,b) => b.rating - a.rating).slice(0, 10)
};

export const heroMovie = {
  id: 1,
  title: "Stranger Things",
  description: "A group of young friends witness supernatural forces and secret government exploits in their small town. As they search for answers, they uncover a mysterious upside-down world filled with terrifying creatures and dark secrets.",
  year: "2022",
  maturity: "16+",
  duration: "4 Seasons",
  rating: "98% Match",
  bgPoster: "https://picsum.photos/id/20/1920/1080", // Working image
  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Stranger_Things_logo.png/800px-Stranger_Things_logo.png"
};