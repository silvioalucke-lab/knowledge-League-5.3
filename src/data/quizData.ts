export interface QuizQuestion {
  id: number;
  category: string;
  questionText: string;
  choices: [string, string, string, string];
  correctAnswer: string;
}

export interface QuestionResult {
  questionId: number;
  selectedIndex: number | null;
  isCorrect: boolean;
  timeRemainingMs: number;
  xpEarned: number;
}

export interface QuizSession {
  selectedTopic: string;
  questions: QuizQuestion[];
  currentIndex: number;
  results: QuestionResult[];
  totalXP: number;
  startTime: number;
}

export const TOPICS = ['Chemistry', 'Physics', 'History', 'Sports', 'Gaming', 'Pop Culture', 'Geography'] as const;
export type Topic = typeof TOPICS[number];

export const TOPIC_ICONS: Record<Topic, string> = {
  Chemistry: '🧪',
  Physics: '⚛️',
  History: '📜',
  Sports: '⚽',
  Gaming: '🎮',
  'Pop Culture': '🍿',
  Geography: '🌍',
};

export const TOPIC_COLORS: Record<Topic, { bg: string; border: string; text: string }> = {
  Chemistry: { bg: 'bg-purple-500/15', border: 'border-purple-500/30', text: 'text-purple-400' },
  Physics: { bg: 'bg-cyan-500/15', border: 'border-cyan-500/30', text: 'text-cyan-400' },
  History: { bg: 'bg-amber-500/15', border: 'border-amber-500/30', text: 'text-amber-400' },
  Sports: { bg: 'bg-emerald-500/15', border: 'border-emerald-500/30', text: 'text-emerald-400' },
  Gaming: { bg: 'bg-rose-500/15', border: 'border-rose-500/30', text: 'text-rose-400' },
  'Pop Culture': { bg: 'bg-pink-500/15', border: 'border-pink-500/30', text: 'text-pink-400' },
  Geography: { bg: 'bg-teal-500/15', border: 'border-teal-500/30', text: 'text-teal-400' },
};

// Timer duration in milliseconds (12 seconds)
export const TIMER_DURATION_MS = 12000;

export const QUESTION_BANK: QuizQuestion[] = [
  // === CHEMISTRY QUESTIONS (12) ===
  {
    id: 1,
    category: 'Chemistry',
    questionText: 'What is the chemical symbol for gold?',
    choices: ['Go', 'Au', 'Ag', 'Gd'],
    correctAnswer: 'Au',
  },
  {
    id: 2,
    category: 'Chemistry',
    questionText: 'What is the chemical formula for water?',
    choices: ['HO', 'H2O', 'H2O2', 'OH'],
    correctAnswer: 'H2O',
  },
  {
    id: 3,
    category: 'Chemistry',
    questionText: 'Which element has the atomic number 1?',
    choices: ['Helium', 'Hydrogen', 'Oxygen', 'Carbon'],
    correctAnswer: 'Hydrogen',
  },
  {
    id: 4,
    category: 'Chemistry',
    questionText: 'What is the chemical symbol for sodium?',
    choices: ['So', 'Na', 'Sd', 'Sm'],
    correctAnswer: 'Na',
  },
  {
    id: 5,
    category: 'Chemistry',
    questionText: 'What is the pH value of a neutral solution?',
    choices: ['0', '7', '14', '1'],
    correctAnswer: '7',
  },
  {
    id: 6,
    category: 'Chemistry',
    questionText: 'Which gas is produced when an acid reacts with a metal?',
    choices: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Nitrogen'],
    correctAnswer: 'Hydrogen',
  },
  {
    id: 7,
    category: 'Chemistry',
    questionText: 'What is the most abundant gas in Earth\'s atmosphere?',
    choices: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
    correctAnswer: 'Nitrogen',
  },
  {
    id: 8,
    category: 'Chemistry',
    questionText: 'What type of bond involves the sharing of electrons between atoms?',
    choices: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'],
    correctAnswer: 'Covalent bond',
  },
  {
    id: 9,
    category: 'Chemistry',
    questionText: 'Which element is known as the "King of Chemicals"?',
    choices: ['Oxygen', 'Hydrogen', 'Sulfuric acid', 'Carbon'],
    correctAnswer: 'Sulfuric acid',
  },
  {
    id: 10,
    category: 'Chemistry',
    questionText: 'What is the chemical symbol for iron?',
    choices: ['Ir', 'Fe', 'In', 'I'],
    correctAnswer: 'Fe',
  },
  {
    id: 11,
    category: 'Chemistry',
    questionText: 'Which subatomic particle has a negative charge?',
    choices: ['Proton', 'Neutron', 'Electron', 'Photon'],
    correctAnswer: 'Electron',
  },
  {
    id: 12,
    category: 'Chemistry',
    questionText: 'What is the process called when a solid turns directly into a gas?',
    choices: ['Evaporation', 'Sublimation', 'Condensation', 'Deposition'],
    correctAnswer: 'Sublimation',
  },

  // === PHYSICS QUESTIONS (12) ===
  {
    id: 13,
    category: 'Physics',
    questionText: 'What is the speed of light in vacuum (approximately)?',
    choices: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '200,000 km/s'],
    correctAnswer: '300,000 km/s',
  },
  {
    id: 14,
    category: 'Physics',
    questionText: 'Which planet is known as the Red Planet?',
    choices: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
    correctAnswer: 'Mars',
  },
  {
    id: 15,
    category: 'Physics',
    questionText: 'What is the SI unit of force?',
    choices: ['Watt', 'Newton', 'Joule', 'Pascal'],
    correctAnswer: 'Newton',
  },
  {
    id: 16,
    category: 'Physics',
    questionText: 'Which planet has the most moons in our solar system?',
    choices: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
    correctAnswer: 'Saturn',
  },
  {
    id: 17,
    category: 'Physics',
    questionText: 'What is the closest star to Earth?',
    choices: ['Alpha Centauri', 'Proxima Centauri', 'The Sun', 'Sirius'],
    correctAnswer: 'The Sun',
  },
  {
    id: 18,
    category: 'Physics',
    questionText: 'What type of energy is stored in a stretched rubber band?',
    choices: ['Kinetic energy', 'Potential energy', 'Thermal energy', 'Chemical energy'],
    correctAnswer: 'Potential energy',
  },
  {
    id: 19,
    category: 'Physics',
    questionText: 'What is the unit of electrical resistance?',
    choices: ['Volt', 'Ampere', 'Ohm', 'Watt'],
    correctAnswer: 'Ohm',
  },
  {
    id: 20,
    category: 'Physics',
    questionText: 'Which scientist developed the theory of relativity?',
    choices: ['Isaac Newton', 'Galileo Galilei', 'Albert Einstein', 'Nikola Tesla'],
    correctAnswer: 'Albert Einstein',
  },
  {
    id: 21,
    category: 'Physics',
    questionText: 'What is the acceleration due to gravity on Earth (approximately)?',
    choices: ['5 m/s²', '9.8 m/s²', '15 m/s²', '20 m/s²'],
    correctAnswer: '9.8 m/s²',
  },
  {
    id: 22,
    category: 'Physics',
    questionText: 'What type of wave is sound?',
    choices: ['Electromagnetic wave', 'Mechanical wave', 'Transverse wave', 'Light wave'],
    correctAnswer: 'Mechanical wave',
  },
  {
    id: 23,
    category: 'Physics',
    questionText: 'What is the law that states "For every action, there is an equal and opposite reaction"?',
    choices: ['Newton\'s First Law', 'Newton\'s Second Law', 'Newton\'s Third Law', 'Law of Gravity'],
    correctAnswer: 'Newton\'s Third Law',
  },
  {
    id: 24,
    category: 'Physics',
    questionText: 'What particle is found in the nucleus of an atom and has no charge?',
    choices: ['Proton', 'Electron', 'Neutron', 'Positron'],
    correctAnswer: 'Neutron',
  },

  // === HISTORY QUESTIONS (12) ===
  {
    id: 25,
    category: 'History',
    questionText: 'In what year did World War II end?',
    choices: ['1943', '1944', '1945', '1946'],
    correctAnswer: '1945',
  },
  {
    id: 26,
    category: 'History',
    questionText: 'Who was the first President of the United States?',
    choices: ['John Adams', 'Thomas Jefferson', 'George Washington', 'Benjamin Franklin'],
    correctAnswer: 'George Washington',
  },
  {
    id: 27,
    category: 'History',
    questionText: 'The Great Wall of China was primarily built to protect against invasions from which direction?',
    choices: ['South', 'East', 'West', 'North'],
    correctAnswer: 'North',
  },
  {
    id: 28,
    category: 'History',
    questionText: 'Which ancient civilization built the pyramids at Giza?',
    choices: ['Romans', 'Greeks', 'Egyptians', 'Persians'],
    correctAnswer: 'Egyptians',
  },
  {
    id: 29,
    category: 'History',
    questionText: 'In which year did the Titanic sink?',
    choices: ['1910', '1912', '1914', '1916'],
    correctAnswer: '1912',
  },
  {
    id: 30,
    category: 'History',
    questionText: 'Who painted the Mona Lisa?',
    choices: ['Michelangelo', 'Raphael', 'Leonardo da Vinci', 'Botticelli'],
    correctAnswer: 'Leonardo da Vinci',
  },
  {
    id: 31,
    category: 'History',
    questionText: 'Which empire was ruled by Julius Caesar?',
    choices: ['Greek Empire', 'Persian Empire', 'Roman Empire', 'Ottoman Empire'],
    correctAnswer: 'Roman Empire',
  },
  {
    id: 32,
    category: 'History',
    questionText: 'The Renaissance period originated in which country?',
    choices: ['France', 'Spain', 'Germany', 'Italy'],
    correctAnswer: 'Italy',
  },
  {
    id: 33,
    category: 'History',
    questionText: 'Who was the first woman to fly solo across the Atlantic Ocean?',
    choices: ['Bessie Coleman', 'Amelia Earhart', 'Harriet Quimby', 'Jacqueline Cochran'],
    correctAnswer: 'Amelia Earhart',
  },
  {
    id: 34,
    category: 'History',
    questionText: 'The French Revolution began in which year?',
    choices: ['1776', '1789', '1799', '1804'],
    correctAnswer: '1789',
  },
  {
    id: 35,
    category: 'History',
    questionText: 'Which ancient city was buried by the eruption of Mount Vesuvius in 79 AD?',
    choices: ['Rome', 'Athens', 'Pompeii', 'Carthage'],
    correctAnswer: 'Pompeii',
  },
  {
    id: 36,
    category: 'History',
    questionText: 'Who wrote "The Declaration of Independence"?',
    choices: ['George Washington', 'Benjamin Franklin', 'Thomas Jefferson', 'John Adams'],
    correctAnswer: 'Thomas Jefferson',
  },

  // === SPORTS QUESTIONS (12) ===
  {
    id: 37,
    category: 'Sports',
    questionText: 'In which sport would you perform a "slam dunk"?',
    choices: ['Volleyball', 'Basketball', 'Tennis', 'Baseball'],
    correctAnswer: 'Basketball',
  },
  {
    id: 38,
    category: 'Sports',
    questionText: 'How many players are on a soccer team on the field at one time?',
    choices: ['9', '10', '11', '12'],
    correctAnswer: '11',
  },
  {
    id: 39,
    category: 'Sports',
    questionText: 'Which country has won the most FIFA World Cup titles?',
    choices: ['Germany', 'Italy', 'Argentina', 'Brazil'],
    correctAnswer: 'Brazil',
  },
  {
    id: 40,
    category: 'Sports',
    questionText: 'In tennis, what is a score of zero called?',
    choices: ['Nil', 'Zero', 'Love', 'Nothing'],
    correctAnswer: 'Love',
  },
  {
    id: 41,
    category: 'Sports',
    questionText: 'Which sport uses a "puck"?',
    choices: ['Field Hockey', 'Lacrosse', 'Ice Hockey', 'Curling'],
    correctAnswer: 'Ice Hockey',
  },
  {
    id: 42,
    category: 'Sports',
    questionText: 'The Olympic Games are held every how many years?',
    choices: ['2 years', '3 years', '4 years', '5 years'],
    correctAnswer: '4 years',
  },
  {
    id: 43,
    category: 'Sports',
    questionText: 'What is the maximum score possible in a single frame of bowling?',
    choices: ['10', '20', '30', '40'],
    correctAnswer: '30',
  },
  {
    id: 44,
    category: 'Sports',
    questionText: 'In which country did the sport of golf originate?',
    choices: ['England', 'Scotland', 'Ireland', 'United States'],
    correctAnswer: 'Scotland',
  },
  {
    id: 45,
    category: 'Sports',
    questionText: 'What is the diameter of a basketball hoop in inches?',
    choices: ['16 inches', '18 inches', '20 inches', '22 inches'],
    correctAnswer: '18 inches',
  },
  {
    id: 46,
    category: 'Sports',
    questionText: 'Which athlete has won the most Olympic gold medals?',
    choices: ['Usain Bolt', 'Carl Lewis', 'Michael Phelps', 'Mark Spitz'],
    correctAnswer: 'Michael Phelps',
  },
  {
    id: 47,
    category: 'Sports',
    questionText: 'The Daytona 500 is a famous race in which sport?',
    choices: ['Formula 1', 'NASCAR', 'Rally Racing', 'Drag Racing'],
    correctAnswer: 'NASCAR',
  },
  {
    id: 48,
    category: 'Sports',
    questionText: 'In baseball, how many bases are there around the diamond?',
    choices: ['3', '4', '5', '6'],
    correctAnswer: '4',
  },

  // === GAMING QUESTIONS (20) ===
  {
    id: 49,
    category: 'Gaming',
    questionText: 'What is the name of Mario\'s brother in the Super Mario series?',
    choices: ['Wario', 'Luigi', 'Toad', 'Yoshi'],
    correctAnswer: 'Luigi',
  },
  {
    id: 50,
    category: 'Gaming',
    questionText: 'Which company created the PlayStation console?',
    choices: ['Nintendo', 'Microsoft', 'Sony', 'Sega'],
    correctAnswer: 'Sony',
  },
  {
    id: 51,
    category: 'Gaming',
    questionText: 'In Minecraft, what is the default skin character commonly called?',
    choices: ['Alex', 'Steve', 'Notch', 'Herobrine'],
    correctAnswer: 'Steve',
  },
  {
    id: 52,
    category: 'Gaming',
    questionText: 'What is the name of the main character in The Legend of Zelda series?',
    choices: ['Zelda', 'Link', 'Ganon', 'Navi'],
    correctAnswer: 'Link',
  },
  {
    id: 53,
    category: 'Gaming',
    questionText: 'Which arcade game released in 1980 features a yellow character eating dots in a maze?',
    choices: ['Frogger', 'Space Invaders', 'Pac-Man', 'Donkey Kong'],
    correctAnswer: 'Pac-Man',
  },
  {
    id: 54,
    category: 'Gaming',
    questionText: 'What type of creature is Sonic the Hedgehog?',
    choices: ['Fox', 'Hedgehog', 'Porcupine', 'Squirrel'],
    correctAnswer: 'Hedgehog',
  },
  {
    id: 55,
    category: 'Gaming',
    questionText: 'In Pokemon, which type is Electric Pikachu?',
    choices: ['Fire', 'Water', 'Electric', 'Psychic'],
    correctAnswer: 'Electric',
  },
  {
    id: 56,
    category: 'Gaming',
    questionText: 'Which game popularized the battle royale genre in 2017?',
    choices: ['Fortnite', 'Apex Legends', 'PUBG', 'Call of Duty'],
    correctAnswer: 'PUBG',
  },
  {
    id: 57,
    category: 'Gaming',
    questionText: 'What is the name of the princess Mario usually rescues?',
    choices: ['Princess Daisy', 'Princess Peach', 'Princess Rosalina', 'Princess Zelda'],
    correctAnswer: 'Princess Peach',
  },
  {
    id: 58,
    category: 'Gaming',
    questionText: 'Which company developed the game Fortnite?',
    choices: ['Activision', 'Epic Games', 'Valve', 'Ubisoft'],
    correctAnswer: 'Epic Games',
  },
  {
    id: 59,
    category: 'Gaming',
    questionText: 'In the Tetris game, what is the name of the four-block straight piece?',
    choices: ['T-piece', 'L-piece', 'I-piece', 'O-piece'],
    correctAnswer: 'I-piece',
  },
  {
    id: 60,
    category: 'Gaming',
    questionText: 'Which console was the first to feature motion controls as a main input?',
    choices: ['PlayStation 3', 'Xbox 360', 'Nintendo Wii', 'Sega Dreamcast'],
    correctAnswer: 'Nintendo Wii',
  },
  {
    id: 61,
    category: 'Gaming',
    questionText: 'What is the highest selling video game of all time?',
    choices: ['Tetris', 'Minecraft', 'Grand Theft Auto V', 'Wii Sports'],
    correctAnswer: 'Tetris',
  },
  {
    id: 62,
    category: 'Gaming',
    questionText: 'In the game Among Us, what role do impostors have?',
    choices: ['Complete tasks', 'Sabotage and eliminate crewmates', 'Repair the ship', 'Lead meetings'],
    correctAnswer: 'Sabotage and eliminate crewmates',
  },
  {
    id: 63,
    category: 'Gaming',
    questionText: 'Which game features a blocky world where players can build and explore?',
    choices: ['Roblox', 'Terraria', 'Minecraft', 'Lego Worlds'],
    correctAnswer: 'Minecraft',
  },
  {
    id: 64,
    category: 'Gaming',
    questionText: 'Who is the main villain in the Donkey Kong arcade game?',
    choices: ['Donkey Kong', 'Bowser', 'King K. Rool', 'Ganondorf'],
    correctAnswer: 'Donkey Kong',
  },
  {
    id: 65,
    category: 'Gaming',
    questionText: 'Which gaming franchise features a character named Master Chief?',
    choices: ['Call of Duty', 'Halo', 'Destiny', 'Mass Effect'],
    correctAnswer: 'Halo',
  },
  {
    id: 66,
    category: 'Gaming',
    questionText: 'What is the name of the virtual world in World of Warcraft?',
    choices: ['Norrath', 'Azeroth', 'Tamriel', 'Middle-earth'],
    correctAnswer: 'Azeroth',
  },
  {
    id: 67,
    category: 'Gaming',
    questionText: 'In the Super Smash Bros series, what is the final attack called?',
    choices: ['Ultimate Move', 'Final Smash', 'Super Attack', 'Limit Break'],
    correctAnswer: 'Final Smash',
  },
  {
    id: 68,
    category: 'Gaming',
    questionText: 'Which handheld console did Nintendo release after the Game Boy Advance?',
    choices: ['Nintendo DS', 'Game Boy Color', 'Nintendo Switch', 'PlayStation Portable'],
    correctAnswer: 'Nintendo DS',
  },

  // === POP CULTURE QUESTIONS (20) ===
  {
    id: 69,
    category: 'Pop Culture',
    questionText: 'In the Marvel Cinematic Universe, who plays Iron Man?',
    choices: ['Chris Evans', 'Robert Downey Jr.', 'Chris Hemsworth', 'Mark Ruffalo'],
    correctAnswer: 'Robert Downey Jr.',
  },
  {
    id: 70,
    category: 'Pop Culture',
    questionText: 'What is the name of the fictional country in Black Panther?',
    choices: ['Zamunda', 'Wakanda', 'Genovia', 'Latveria'],
    correctAnswer: 'Wakanda',
  },
  {
    id: 71,
    category: 'Pop Culture',
    questionText: 'In Star Wars, what is the name of Han Solo\'s ship?',
    choices: ['Star Destroyer', 'Millennium Falcon', 'X-Wing', 'TIE Fighter'],
    correctAnswer: 'Millennium Falcon',
  },
  {
    id: 72,
    category: 'Pop Culture',
    questionText: 'What house does Harry Potter belong to at Hogwarts?',
    choices: ['Slytherin', 'Ravenclaw', 'Hufflepuff', 'Gryffindor'],
    correctAnswer: 'Gryffindor',
  },
  {
    id: 73,
    category: 'Pop Culture',
    questionText: 'Who directed the movie Jurassic Park?',
    choices: ['James Cameron', 'Steven Spielberg', 'George Lucas', 'Ridley Scott'],
    correctAnswer: 'Steven Spielberg',
  },
  {
    id: 74,
    category: 'Pop Culture',
    questionText: 'What is the name of the fictional wizarding school in Harry Potter?',
    choices: ['Beauxbatons', 'Durmstrang', 'Hogwarts', 'Ilvermorny'],
    correctAnswer: 'Hogwarts',
  },
  {
    id: 75,
    category: 'Pop Culture',
    questionText: 'In The Matrix, what color pill does Neo take?',
    choices: ['Blue', 'Red', 'Green', 'White'],
    correctAnswer: 'Red',
  },
  {
    id: 76,
    category: 'Pop Culture',
    questionText: 'Who played Jack in Titanic?',
    choices: ['Brad Pitt', 'Leonardo DiCaprio', 'Tom Cruise', 'Johnny Depp'],
    correctAnswer: 'Leonardo DiCaprio',
  },
  {
    id: 77,
    category: 'Pop Culture',
    questionText: 'What is the highest-grossing film of all time (not adjusted for inflation)?',
    choices: ['Avengers: Endgame', 'Avatar', 'Titanic', 'Star Wars: The Force Awakens'],
    correctAnswer: 'Avatar',
  },
  {
    id: 78,
    category: 'Pop Culture',
    questionText: 'Which band performed the hit song "Bohemian Rhapsody"?',
    choices: ['The Beatles', 'Led Zeppelin', 'Queen', 'Pink Floyd'],
    correctAnswer: 'Queen',
  },
  {
    id: 79,
    category: 'Pop Culture',
    questionText: 'In the TV show Friends, what is Joey\'s famous catchphrase?',
    choices: ['How you doin\'?', 'We were on a break!', 'Pivot!', 'Oh. My. God.'],
    correctAnswer: 'How you doin\'?',
  },
  {
    id: 80,
    category: 'Pop Culture',
    questionText: 'What Disney movie features a character named Elsa with ice powers?',
    choices: ['Tangled', 'Moana', 'Frozen', 'Brave'],
    correctAnswer: 'Frozen',
  },
  {
    id: 81,
    category: 'Pop Culture',
    questionText: 'In Star Wars, who is Luke Skywalker\'s father?',
    choices: ['Obi-Wan Kenobi', 'Darth Vader', 'Emperor Palpatine', 'Yoda'],
    correctAnswer: 'Darth Vader',
  },
  {
    id: 82,
    category: 'Pop Culture',
    questionText: 'Which superhero is also known as "The Man of Steel"?',
    choices: ['Iron Man', 'Superman', 'Thor', 'Captain America'],
    correctAnswer: 'Superman',
  },
  {
    id: 83,
    category: 'Pop Culture',
    questionText: 'What is the name of the talking snowman in Frozen?',
    choices: ['Sven', 'Olaf', 'Kristoff', 'Hans'],
    correctAnswer: 'Olaf',
  },
  {
    id: 84,
    category: 'Pop Culture',
    questionText: 'Which singer is known as the "Queen of Pop"?',
    choices: ['Beyonce', 'Madonna', 'Lady Gaga', 'Taylor Swift'],
    correctAnswer: 'Madonna',
  },
  {
    id: 85,
    category: 'Pop Culture',
    questionText: 'In the Harry Potter series, what is the name of the villain?',
    choices: ['Dumbledore', 'Snape', 'Voldemort', 'Draco'],
    correctAnswer: 'Voldemort',
  },
  {
    id: 86,
    category: 'Pop Culture',
    questionText: 'What is the name of Simba\'s father in The Lion King?',
    choices: ['Scar', 'Mufasa', 'Rafiki', 'Zazu'],
    correctAnswer: 'Mufasa',
  },
  {
    id: 87,
    category: 'Pop Culture',
    questionText: 'Which TV show features a character named Walter White who becomes a drug lord?',
    choices: ['The Wire', 'Breaking Bad', 'Narcos', 'Ozark'],
    correctAnswer: 'Breaking Bad',
  },
  {
    id: 88,
    category: 'Pop Culture',
    questionText: 'In the Marvel films, what is Thor\'s weapon called?',
    choices: ['Excalibur', 'Stormbreaker', 'Mjolnir', 'Gungnir'],
    correctAnswer: 'Mjolnir',
  },

  // === GEOGRAPHY QUESTIONS (20) ===
  {
    id: 89,
    category: 'Geography',
    questionText: 'What is the capital of France?',
    choices: ['London', 'Berlin', 'Madrid', 'Paris'],
    correctAnswer: 'Paris',
  },
  {
    id: 90,
    category: 'Geography',
    questionText: 'Which is the largest ocean on Earth?',
    choices: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
    correctAnswer: 'Pacific Ocean',
  },
  {
    id: 91,
    category: 'Geography',
    questionText: 'What is the largest country by area in the world?',
    choices: ['Canada', 'China', 'Russia', 'United States'],
    correctAnswer: 'Russia',
  },
  {
    id: 92,
    category: 'Geography',
    questionText: 'On which continent is the Sahara Desert located?',
    choices: ['Asia', 'Africa', 'South America', 'Australia'],
    correctAnswer: 'Africa',
  },
  {
    id: 93,
    category: 'Geography',
    questionText: 'What is the capital of Japan?',
    choices: ['Osaka', 'Kyoto', 'Tokyo', 'Seoul'],
    correctAnswer: 'Tokyo',
  },
  {
    id: 94,
    category: 'Geography',
    questionText: 'Which famous tower is located in Paris, France?',
    choices: ['Big Ben', 'Eiffel Tower', 'Leaning Tower of Pisa', 'CN Tower'],
    correctAnswer: 'Eiffel Tower',
  },
  {
    id: 95,
    category: 'Geography',
    questionText: 'What is the smallest continent by land area?',
    choices: ['Europe', 'Antarctica', 'Australia', 'South America'],
    correctAnswer: 'Australia',
  },
  {
    id: 96,
    category: 'Geography',
    questionText: 'Which river is the longest in the world?',
    choices: ['Amazon', 'Nile', 'Mississippi', 'Yangtze'],
    correctAnswer: 'Nile',
  },
  {
    id: 97,
    category: 'Geography',
    questionText: 'What is the capital of Australia?',
    choices: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
    correctAnswer: 'Canberra',
  },
  {
    id: 98,
    category: 'Geography',
    questionText: 'Which country is home to the Great Wall?',
    choices: ['Japan', 'India', 'China', 'Mongolia'],
    correctAnswer: 'China',
  },
  {
    id: 99,
    category: 'Geography',
    questionText: 'What is the capital of Brazil?',
    choices: ['Rio de Janeiro', 'Sao Paulo', 'Brasilia', 'Salvador'],
    correctAnswer: 'Brasilia',
  },
  {
    id: 100,
    category: 'Geography',
    questionText: 'Which mountain is the tallest in the world?',
    choices: ['K2', 'Kangchenjunga', 'Mount Kilimanjaro', 'Mount Everest'],
    correctAnswer: 'Mount Everest',
  },
  {
    id: 101,
    category: 'Geography',
    questionText: 'Through how many countries does the equator pass?',
    choices: ['6', '9', '11', '13'],
    correctAnswer: '11',
  },
  {
    id: 102,
    category: 'Geography',
    questionText: 'What is the capital of Egypt?',
    choices: ['Luxor', 'Cairo', 'Alexandria', 'Giza'],
    correctAnswer: 'Cairo',
  },
  {
    id: 103,
    category: 'Geography',
    questionText: 'Which country has the most time zones?',
    choices: ['Russia', 'United States', 'France', 'China'],
    correctAnswer: 'France',
  },
  {
    id: 104,
    category: 'Geography',
    questionText: 'What is the largest island in the world?',
    choices: ['Borneo', 'Madagascar', 'Greenland', 'New Guinea'],
    correctAnswer: 'Greenland',
  },
  {
    id: 105,
    category: 'Geography',
    questionText: 'In which country is the ancient city of Machu Picchu located?',
    choices: ['Mexico', 'Chile', 'Peru', 'Bolivia'],
    correctAnswer: 'Peru',
  },
  {
    id: 106,
    category: 'Geography',
    questionText: 'Which strait separates Europe from Africa?',
    choices: ['Strait of Hormuz', 'Strait of Malacca', 'Strait of Gibraltar', 'Bering Strait'],
    correctAnswer: 'Strait of Gibraltar',
  },
  {
    id: 107,
    category: 'Geography',
    questionText: 'What is the capital of Canada?',
    choices: ['Toronto', 'Vancouver', 'Ottawa', 'Montreal'],
    correctAnswer: 'Ottawa',
  },
  {
    id: 108,
    category: 'Geography',
    questionText: 'Which country is known as the Land of the Rising Sun?',
    choices: ['China', 'South Korea', 'Thailand', 'Japan'],
    correctAnswer: 'Japan',
  },
];

// XP Calculation: Base 1000 + (MsRemaining * 0.1) - now using 12-second timer
export function calculateXP(isCorrect: boolean, timeRemainingMs: number): number {
  if (!isCorrect) return 0;
  return 1000 + (timeRemainingMs * 0.1);
}

export function formatXP(xp: number): string {
  return Math.round(xp).toLocaleString();
}

export function formatTime(ms: number): string {
  const seconds = ms / 1000;
  return seconds.toFixed(2) + 's';
}

// Fisher-Yates shuffle algorithm
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Get shuffled questions for a topic - runs ONCE when starting a new quiz
export function getQuestionsForTopic(topic: Topic, count: number = 10): QuizQuestion[] {
  const topicQuestions = QUESTION_BANK.filter(q => q.category === topic);
  const shuffled = shuffleArray(topicQuestions);
  return shuffled.slice(0, count);
}

export const STORAGE_KEYS = {
  QUIZ_SESSION: 'knowledge_league_quiz_session',
  WEEKLY_TOPIC: 'knowledge_league_weekly_topic',
} as const;

export function saveQuizSession(session: QuizSession): void {
  try {
    localStorage.setItem(STORAGE_KEYS.QUIZ_SESSION, JSON.stringify(session));
  } catch (error) {
    console.error('Failed to save quiz session:', error);
  }
}

export function loadQuizSession(): QuizSession | null {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.QUIZ_SESSION);
    if (!data) return null;
    const session = JSON.parse(data) as QuizSession;
    // Validate session structure
    if (!session.selectedTopic || !session.questions || session.currentIndex === undefined) {
      return null;
    }
    // Verify the topic is valid
    if (!TOPICS.includes(session.selectedTopic as Topic)) {
      return null;
    }
    return session;
  } catch (error) {
    console.error('Failed to load quiz session:', error);
    return null;
  }
}

export function clearQuizSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.QUIZ_SESSION);
  } catch (error) {
    console.error('Failed to clear quiz session:', error);
  }
}

export function saveWeeklyTopic(topic: Topic, confirmedAt: number): void {
  try {
    localStorage.setItem(STORAGE_KEYS.WEEKLY_TOPIC, JSON.stringify({ topic, confirmedAt }));
  } catch (error) {
    console.error('Failed to save weekly topic:', error);
  }
}

export function loadWeeklyTopic(): { topic: Topic; confirmedAt: number } | null {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.WEEKLY_TOPIC);
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load weekly topic:', error);
    return null;
  }
}

// Check if a given string is a valid topic
export function isValidTopic(topic: string): topic is Topic {
  return TOPICS.includes(topic as Topic);
}

// ─── Ranking System ───────────────────────────────────────────────────────────

export type RankTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Champion';

export interface RankInfo {
  tier: RankTier;
  label: string;
  icon: string;
  level: number;
  progressPct: number;
  nextLabel: string | null;
  currentThreshold: number;
  nextThreshold: number | null;
}

export const RANK_LEVELS: { tier: RankTier; label: string; icon: string; minXP: number }[] = [
  { tier: 'Bronze',   label: 'Bronze I',     icon: '🥉', minXP: 0       },
  { tier: 'Bronze',   label: 'Bronze II',    icon: '🥉', minXP: 13_000  },
  { tier: 'Bronze',   label: 'Bronze III',   icon: '🥉', minXP: 28_000  },
  { tier: 'Silver',   label: 'Silver I',     icon: '🥈', minXP: 46_000  },
  { tier: 'Silver',   label: 'Silver II',    icon: '🥈', minXP: 67_000  },
  { tier: 'Silver',   label: 'Silver III',   icon: '🥈', minXP: 92_000  },
  { tier: 'Gold',     label: 'Gold I',       icon: '🥇', minXP: 121_000 },
  { tier: 'Gold',     label: 'Gold II',      icon: '🥇', minXP: 155_000 },
  { tier: 'Gold',     label: 'Gold III',     icon: '🥇', minXP: 194_000 },
  { tier: 'Platinum', label: 'Platinum I',   icon: '💎', minXP: 240_000 },
  { tier: 'Platinum', label: 'Platinum II',  icon: '💎', minXP: 293_000 },
  { tier: 'Platinum', label: 'Platinum III', icon: '💎', minXP: 355_000 },
  { tier: 'Champion', label: 'Champion',     icon: '🏆', minXP: 427_000 },
];

export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Weekly XP values for the 7 bot players (used for demotion calculation)
export const BOT_WEEKLY_XP = [22_000, 18_000, 16_000, 14_000, 13_000, 7_000, 5_000] as const;

// Returns rank info for the user using their stored rankLevel (can be below XP-earned level due to demotion)
export function getRankByLevel(level: number, lifetimeXP: number): RankInfo {
  const clampedLevel = Math.max(0, Math.min(level, RANK_LEVELS.length - 1));
  const current = RANK_LEVELS[clampedLevel];
  const next = clampedLevel < RANK_LEVELS.length - 1 ? RANK_LEVELS[clampedLevel + 1] : null;

  let progressPct = 100;
  if (next) {
    const span = next.minXP - current.minXP;
    const earned = Math.max(0, lifetimeXP - current.minXP);
    progressPct = Math.min(100, Math.round((earned / span) * 100));
  }

  return {
    tier: current.tier,
    label: current.label,
    icon: current.icon,
    level: clampedLevel,
    progressPct,
    nextLabel: next?.label ?? null,
    currentThreshold: current.minXP,
    nextThreshold: next?.minXP ?? null,
  };
}

// Returns rank info for bots using raw lifetime XP (no stored level)
export function getRankForXP(xp: number): RankInfo {
  let level = 0;
  for (let i = RANK_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= RANK_LEVELS[i].minXP) {
      level = i;
      break;
    }
  }
  return getRankByLevel(level, xp);
}

// Returns the rank level index (0–12) that a given lifetime XP qualifies for
export function getRankLevelForXP(xp: number): number {
  let level = 0;
  for (let i = RANK_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= RANK_LEVELS[i].minXP) {
      level = i;
      break;
    }
  }
  return level;
}

// Returns true if the user's weeklyXP places them in the bottom 33% of all players (bots + user)
export function isWeeklyDemotion(weeklyXP: number): boolean {
  const all = [...BOT_WEEKLY_XP, weeklyXP].sort((a, b) => b - a);
  const position = all.indexOf(weeklyXP) + 1;
  return position > Math.floor(all.length * 0.67);
}

export const TIER_COLORS: Record<RankTier, { bg: string; border: string; text: string; badge: string }> = {
  Bronze:   { bg: 'from-amber-700 to-amber-900',   border: 'border-amber-600/40', text: 'text-amber-400',  badge: 'badge-bronze'   },
  Silver:   { bg: 'from-slate-400 to-slate-600',   border: 'border-slate-400/40', text: 'text-slate-300',  badge: 'badge-silver'   },
  Gold:     { bg: 'from-yellow-400 to-amber-500',  border: 'border-yellow-400/40', text: 'text-yellow-400', badge: 'badge-gold'     },
  Platinum: { bg: 'from-cyan-400 to-blue-500',     border: 'border-cyan-400/40',  text: 'text-cyan-400',   badge: 'badge-platinum' },
  Champion: { bg: 'from-rose-400 to-orange-500',   border: 'border-rose-400/40',  text: 'text-rose-300',   badge: 'badge-champion' },
};
