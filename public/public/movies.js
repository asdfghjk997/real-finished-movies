const POPULAR_MOVIES = [
  ["The Shawshank Redemption", 1994], ["The Godfather", 1972], ["The Godfather Part II", 1974],
  ["The Dark Knight", 2008], ["Pulp Fiction", 1994], ["Forrest Gump", 1994], ["Inception", 2010],
  ["The Matrix", 1999], ["Fight Club", 1999], ["Interstellar", 2014], ["Parasite", 2019],
  ["Spirited Away", 2001], ["Titanic", 1997], ["Avatar", 2009], ["Jurassic Park", 1993],
  ["The Lion King", 1994], ["Toy Story", 1995], ["Finding Nemo", 2003],
  ["Star Wars: Episode IV - A New Hope", 1977], ["Star Wars: Episode V - The Empire Strikes Back", 1980],
  ["Star Wars: Episode VI - Return of the Jedi", 1983], ["Schindler's List", 1993], ["Gladiator", 2000],
  ["Back to the Future", 1985], ["Raiders of the Lost Ark", 1981], ["E.T. the Extra-Terrestrial", 1982],
  ["Jaws", 1975], ["Alien", 1979], ["Terminator 2: Judgment Day", 1991], ["The Silence of the Lambs", 1991],
  ["Se7en", 1995], ["The Departed", 2006], ["Goodfellas", 1990], ["Saving Private Ryan", 1998],
  ["Braveheart", 1995], ["The Prestige", 2006], ["Memento", 2000], ["Oppenheimer", 2023], ["Barbie", 2023],
  ["Dune", 2021], ["Dune: Part Two", 2024], ["Everything Everywhere All at Once", 2022], ["Top Gun: Maverick", 2022],
  ["Avengers: Endgame", 2019], ["Avengers: Infinity War", 2018], ["Black Panther", 2018],
  ["Spider-Man: Into the Spider-Verse", 2018], ["Joker", 2019], ["La La Land", 2016], ["Whiplash", 2014],
  ["Get Out", 2017], ["Mad Max: Fury Road", 2015], ["Blade Runner", 1982], ["Blade Runner 2049", 2017],
  ["The Shining", 1980], ["Psycho", 1960], ["Casablanca", 1942], ["Citizen Kane", 1941], ["Vertigo", 1958],
  ["Lawrence of Arabia", 1962], ["2001: A Space Odyssey", 1968], ["Taxi Driver", 1976], ["Rocky", 1976],
  ["Die Hard", 1988], ["Léon: The Professional", 1994], ["Amélie", 2001],
  ["Crouching Tiger, Hidden Dragon", 2000], ["Pan's Labyrinth", 2006], ["Coco", 2017], ["Inside Out", 2015],
  ["Up", 2009], ["WALL-E", 2008], ["Ratatouille", 2007], ["Frozen", 2013], ["Moana", 2016],
  ["Mission: Impossible - Fallout", 2018], ["John Wick", 2014], ["The Grand Budapest Hotel", 2014],
  ["Mulholland Drive", 2001], ["Once Upon a Time in Hollywood", 2019], ["Knives Out", 2019],
  ["Arrival", 2016], ["Dunkirk", 2017], ["Sunset Boulevard", 1950], ["Seven Samurai", 1954],
  ["Oldboy", 2003], ["Amadeus", 1984], ["The Pianist", 2002], ["No Country for Old Men", 2007],
  ["There Will Be Blood", 2007], ["Requiem for a Dream", 2000], ["Kill Bill: Vol. 1", 2003],
  ["Inglourious Basterds", 2009], ["Shrek", 2001], ["Monsters, Inc.", 2001], ["Ghostbusters", 1984],
  ["The Breakfast Club", 1985], ["Home Alone", 1990], ["Groundhog Day", 1993],
  ["Good Will Hunting", 1997], ["The Truman Show", 1998], ["American Beauty", 1999], ["Dead Poets Society", 1989],
  ["Gone with the Wind", 1939], ["The Sound of Music", 1965], ["Bonnie and Clyde", 1967], ["The Graduate", 1967],
  ["Cool Hand Luke", 1967], ["Apocalypse Now", 1979], ["The Deer Hunter", 1978],
  ["One Flew Over the Cuckoo's Nest", 1975], ["A Clockwork Orange", 1971], ["Midnight Cowboy", 1969],
  ["Annie Hall", 1977], ["Platoon", 1986], ["Aliens", 1986], ["The Terminator", 1984], ["Predator", 1987],
  ["RoboCop", 1987], ["Indiana Jones and the Temple of Doom", 1984], ["Indiana Jones and the Last Crusade", 1989],
  ["Mrs. Doubtfire", 1993], ["Hook", 1991], ["Edward Scissorhands", 1990], ["Beetlejuice", 1988],
  ["Big Fish", 2003], ["The Notebook", 2004], ["Sin City", 2005], ["Kung Fu Panda", 2008],
  ["How to Train Your Dragon", 2010], ["Toy Story 3", 2010], ["Her", 2013], ["Gravity", 2013],
  ["Hidden Figures", 2016], ["Lady Bird", 2017], ["Call Me by Your Name", 2017],
  ["Little Miss Sunshine", 2006], ["Slumdog Millionaire", 2008], ["The Social Network", 2010],
  ["Argo", 2012], ["Zero Dark Thirty", 2012], ["Hugo", 2011], ["The Artist", 2011],
  ["12 Years a Slave", 2013], ["Birdman", 2014], ["Spotlight", 2015], ["Drive", 2011],
  ["The Wolf of Wall Street", 2013], ["Gone Girl", 2014], ["Sicario", 2015],
  ["Hell or High Water", 2016], ["Logan", 2017], ["Hereditary", 2018], ["Midsommar", 2019],
  ["Ford v Ferrari", 2019], ["Uncut Gems", 2019], ["Promising Young Woman", 2020], ["Nomadland", 2020],
  ["Tenet", 2020], ["Soul", 2020], ["Encanto", 2021], ["The Power of the Dog", 2021], ["Nope", 2022],
  ["Tár", 2022], ["The Banshees of Inisherin", 2022], ["Poor Things", 2023], ["Past Lives", 2023],
  ["Anatomy of a Fall", 2023], ["Inside Out 2", 2024], ["Deadpool & Wolverine", 2024]
];

function renderPopular() {
  const q = $('#search').value.trim().toLowerCase();
  const list = POPULAR_MOVIES
    .map(([title, year]) => ({ title, year }))
    .filter(m => !q || m.title.toLowerCase().includes(q) || String(m.year).includes(q));

  $('#heading').textContent = 'Popular movies';
  $('#count').textContent = list.length + ' titles';
  $('#more').classList.add('hidden');

  $('#results').innerHTML = list.length
    ? list.map(m => {
        const hue = [...m.title].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
        return `<a class="card" style="text-decoration:none;color:inherit" href="https://www.justwatch.com/us/search?q=${encodeURIComponent(m.title)}" target="_blank" rel="noopener">
          <div class="poster nopic" style="background:linear-gradient(145deg,hsl(${hue} 70% 35%),hsl(${(hue + 60) % 360} 70% 15%))">🎬</div>
          <h3>${esc(m.title)}</h3>
          <p>${m.year} · Where to watch ↗</p>
        </a>`;
      }).join('')
    : '<div class="empty">No matches.</div>';
}
