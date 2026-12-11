/* Hygge Games – engelsk indhold (klartekst).
 * Indlæses som et almindeligt script sammen med de øvrige puljer.
 * Hver pulje har suffikset «_en», så dansk og engelsk tælles og udvides hver for sig.
 */

DATA.tf_en = [
  { s: 'Strawberries are botanically berries.', t: false, e: 'Strawberries are aggregate fruits; bananas and tomatoes are berries.' },
  { s: 'Bananas are botanically berries.', t: true, e: 'Yes – botanically, a banana is a berry.' },
  { s: 'Octopuses have three hearts.', t: true, e: 'Two pump blood to the gills, one to the rest of the body.' },
  { s: 'Lightning is hotter than the surface of the Sun.', t: true, e: 'A lightning bolt can reach about 30,000 °C.' },
  { s: 'Goldfish only have a three-second memory.', t: false, e: 'Goldfish can remember things for months.' },
  { s: 'Honey can last for thousands of years.', t: true, e: 'Honey found in ancient tombs was still edible.' },
  { s: 'Humans have more than five senses.', t: true, e: 'Balance, temperature and body position are senses too.' },
  { s: 'The Great Wall of China is visible from space with the naked eye.', t: false, e: 'It is far too narrow to see without help.' },
  { s: 'Sound travels faster in water than in air.', t: true, e: 'About 1,480 m/s in water versus 343 m/s in air.' },
  { s: 'A day on Venus is longer than a year on Venus.', t: true, e: 'Venus rotates slower than it orbits the Sun.' },
  { s: 'Sharks have bones.', t: false, e: 'Sharks have a skeleton made of cartilage.' },
  { s: 'Mount Everest is the highest mountain above sea level.', t: true, e: 'It is 8,849 metres above sea level.' },
  { s: 'A group of flamingos is called a flamboyance.', t: true, e: 'Yes – a flamboyance of flamingos.' },
  { s: 'Bananas grow on trees.', t: false, e: 'The banana plant is a large herb, not a tree.' },
  { s: 'Water boils at 100 °C at sea level.', t: true, e: 'At higher altitudes it boils at a lower temperature.' },
];

DATA.odd_en = [
  { o: ['Octopuses have three hearts.', 'Honey can last for thousands of years.', 'Lightning is hotter than the Sun’s surface.', 'Goldfish have a three-second memory.'], a: 3, e: 'Goldfish can remember things for months.' },
  { o: ['Mars', 'Venus', 'The Moon', 'Jupiter'], a: 2, e: 'The Moon is a moon, not a planet.' },
  { o: ['Dolphin', 'Bat', 'Penguin', 'Whale'], a: 2, e: 'A penguin is a bird; the others are mammals.' },
  { o: ['Red', 'Green', 'Blue', 'Yellow'], a: 3, e: 'The primary colours of light are red, green and blue.' },
  { o: ['Portugal', 'Norway', 'Chile', 'Hungary'], a: 2, e: 'Chile is in South America.' },
  { o: ['Python', 'Java', 'HTML', 'Ruby'], a: 2, e: 'HTML is a markup language, not a programming language.' },
  { o: ['Violin', 'Cello', 'Flute', 'Harp'], a: 2, e: 'A flute is a wind instrument.' },
  { o: ['Bishop', 'Knight', 'Joker', 'Rook'], a: 2, e: 'There is no joker in chess.' },
  { o: ['Hamlet', 'Macbeth', 'Faust', 'Othello'], a: 2, e: 'Faust is by Goethe, not Shakespeare.' },
  { o: ['Metre', 'Litre', 'Kilogram', 'Hour'], a: 3, e: 'The hour is not an SI unit (the second is).' },
  { o: ['The Milky Way', 'Mars', 'Jupiter', 'Venus'], a: 0, e: 'The Milky Way is a galaxy, not a planet.' },
  { o: ['Tomato', 'Cucumber', 'Carrot', 'Avocado'], a: 2, e: 'A carrot is a root; the others are fruits botanically.' },
];

DATA.riddle_en = [
  { q: 'What has keys but opens no locks?', a: 'A piano' },
  { q: 'What has a face and two hands but no arms or legs?', a: 'A clock' },
  { q: 'What gets wetter the more it dries?', a: 'A towel' },
  { q: 'What has to be broken before you can use it?', a: 'An egg' },
  { q: 'I am tall when I am young and short when I am old. What am I?', a: 'A candle' },
  { q: 'What has a neck but no head?', a: 'A bottle' },
  { q: 'What has cities but no houses, forests but no trees, and rivers but no water?', a: 'A map' },
  { q: 'What has one eye but cannot see?', a: 'A needle' },
  { q: 'What goes up but never comes down?', a: 'Your age' },
  { q: 'What can you catch but not throw?', a: 'A cold' },
  { q: 'What has words but never speaks?', a: 'A book' },
  { q: 'What has legs but does not walk?', a: 'A table' },
];

DATA.num_en = [
  { q: 'How many hearts does an octopus have?', a: 3, u: 'hearts' },
  { q: 'How tall is the Eiffel Tower to the tip?', a: 330, u: 'metres' },
  { q: 'How many players from one team are on the pitch in football?', a: 11, u: 'players' },
  { q: 'How many strings does a standard violin have?', a: 4, u: 'strings' },
  { q: 'How many kilometres is a marathon?', a: 42, u: 'kilometres' },
  { q: 'How many bones are there in an adult human body?', a: 206, u: 'bones' },
  { q: 'How many continents are there?', a: 7, u: 'continents' },
  { q: 'How many sides does a stop sign have?', a: 8, u: 'sides' },
  { q: 'How many keys does a standard piano have?', a: 88, u: 'keys' },
  { q: 'How many days are there in a leap year?', a: 366, u: 'days' },
  { q: 'How many legs does a spider have?', a: 8, u: 'legs' },
  { q: 'How many teeth does an adult human usually have?', a: 32, u: 'teeth' },
];

DATA.who_en = [
  { a: 'The Eiffel Tower', c: ['I am made of iron.', 'I was built for a world’s fair.', 'I grow about 15 cm taller in the heat.', 'I am around 330 metres tall.', 'I stand in Paris.'] },
  { a: 'The blue whale', c: ['I am a mammal.', 'I breathe through a blowhole.', 'I eat krill.', 'I can grow to about 30 metres.', 'I am the largest animal that has ever lived.'] },
  { a: 'The Great Wall of China', c: ['I was built over many centuries.', 'I am in China.', 'I am thousands of kilometres long.', 'I have watchtowers.', 'You cannot see me from space with the naked eye.'] },
  { a: 'The Mona Lisa', c: ['I was painted around 1503–1519.', 'I was painted by Leonardo da Vinci.', 'I hang in the Louvre.', 'I am famous for a smile.', 'I am painted on poplar wood.'] },
  { a: 'A penguin', c: ['I am a bird.', 'I cannot fly.', 'I swim very well.', 'I have a black back and a white belly.', 'I waddle on the ice.'] },
  { a: 'Saturn', c: ['I am a gas giant.', 'I am famous for my rings.', 'I am the sixth planet from the Sun.', 'I have many moons.', 'I am named after a Roman god.'] },
  { a: 'Coffee', c: ['I am made from roasted seeds.', 'I contain caffeine.', 'I originally come from Ethiopia.', 'I am drunk hot or cold.', 'I am served in a cup.'] },
  { a: 'The Internet', c: ['I am a global network.', 'I use IP addresses.', 'The web runs on me.', 'I have no single owner.', 'I connect computers around the world.'] },
  { a: 'A rainbow', c: ['I need sunlight and water drops.', 'I traditionally have seven colours.', 'I appear opposite the Sun.', 'I am shaped like an arc.', 'You often see me after rain.'] },
  { a: 'A honeybee', c: ['I live in a colony.', 'I have a queen.', 'I make honey.', 'I pollinate flowers.', 'I can sting.'] },
];

DATA.taboo_en = [
  { w: 'Coffee', f: ['bean', 'morning', 'cup'] },
  { w: 'Birthday', f: ['cake', 'candles', 'party'] },
  { w: 'Beach', f: ['sand', 'sea', 'towel'] },
  { w: 'Airplane', f: ['fly', 'wings', 'airport'] },
  { w: 'Football', f: ['ball', 'goal', 'pitch'] },
  { w: 'Snow', f: ['white', 'cold', 'winter'] },
  { w: 'Telephone', f: ['call', 'ring', 'mobile'] },
  { w: 'Kitchen', f: ['cook', 'food', 'oven'] },
  { w: 'Elephant', f: ['big', 'trunk', 'ears'] },
  { w: 'Hospital', f: ['doctor', 'nurse', 'bed'] },
  { w: 'Bicycle', f: ['wheels', 'pedals', 'ride'] },
  { w: 'Christmas', f: ['tree', 'gifts', 'December'] },
];

DATA.tl_en = [
  { q: 'What happened first?', a: ['Oxford University began teaching (c. 1096)', 'Tenochtitlan was founded (1325)'], c: 0, e: 'Oxford is older than the Aztec empire.' },
  { q: 'What happened first?', a: ['Ørsted discovered electromagnetism (1820)', 'The first Danish railway opened (1847)'], c: 0, e: 'Ørsted’s discovery came first.' },
  { q: 'What happened first?', a: ['The Moon landing (1969)', 'The Berlin Wall fell (1989)'], c: 0, e: 'Apollo 11 landed 20 years earlier.' },
  { q: 'What happened first?', a: ['The printing press (c. 1440)', 'Columbus reached America (1492)'], c: 0, e: 'Gutenberg’s press came first.' },
  { q: 'What happened first?', a: ['The first modern Olympics (1896)', 'The Titanic sank (1912)'], c: 0, e: 'The Athens Games came first.' },
  { q: 'What happened first?', a: ['The telephone patent (1876)', 'The first powered flight (1903)'], c: 0, e: 'Bell’s patent predates the Wright brothers.' },
  { q: 'What happened first?', a: ['The First World War began (1914)', 'The Second World War began (1939)'], c: 0, e: '25 years apart.' },
  { q: 'What happened first?', a: ['The Statue of Liberty (1886)', 'The Eiffel Tower (1889)'], c: 0, e: 'The Statue of Liberty was dedicated first.' },
  { q: 'What happened first?', a: ['Penicillin was discovered (1928)', 'The first man in space (1961)'], c: 0, e: 'Fleming’s discovery came decades earlier.' },
  { q: 'What happened first?', a: ['Shakespeare wrote Hamlet (c. 1600)', 'Newton published Principia (1687)'], c: 0, e: 'Hamlet is the older work.' },
];

DATA.deep_en = [
  'What is the best memory we share?',
  'What does a perfect day look like to you?',
  'Who has influenced you the most?',
  'What are you grateful for right now?',
  'When did you last feel truly proud of yourself?',
  'What is something you would like to learn?',
  'What makes you feel at home?',
  'What is a small thing that always makes you happy?',
  'What would you like more of in your life?',
  'What is the kindest thing someone has done for you?',
  'What do you wish you had more time for?',
  'What is a hope you have for the next year?',
];

DATA.rather_en = [
  ['Always be 10 minutes late', 'Always be 20 minutes early'],
  ['Have a pet dragon', 'Have a pet unicorn'],
  ['Only eat sweet food', 'Only eat salty food'],
  ['Be able to fly', 'Be able to breathe underwater'],
  ['Never use the internet again', 'Never watch TV again'],
  ['Live without music', 'Live without films'],
  ['Always speak in rhymes', 'Always sing instead of talking'],
  ['Have a nose that glows', 'Have ears that wiggle'],
  ['Win the lottery but lose your memory', 'Keep your memory but never win'],
  ['Live in a treehouse', 'Live on a boat'],
  ['Be the funniest person in the room', 'Be the smartest person in the room'],
  ['Have a robot servant', 'Have a talking dog'],
];

DATA.never_en = [
  'Never have I ever sung in the shower.',
  'Never have I ever forgotten someone’s name while introducing them.',
  'Never have I ever laughed so hard I cried.',
  'Never have I ever stayed up all night.',
  'Never have I ever eaten pizza for breakfast.',
  'Never have I ever danced in the rain.',
  'Never have I ever pretended to be asleep.',
  'Never have I ever lost my phone in the sofa.',
  'Never have I ever made a wish on a shooting star.',
  'Never have I ever talked to a plant.',
  'Never have I ever worn mismatched socks all day.',
  'Never have I ever cried at a film.',
];

DATA.likely_en = [
  'Most likely to become famous',
  'Most likely to forget their keys',
  'Most likely to start a business',
  'Most likely to sing karaoke first',
  'Most likely to become a teacher',
  'Most likely to move abroad',
  'Most likely to laugh at their own joke',
  'Most likely to be late to their own party',
  'Most likely to adopt ten pets',
  'Most likely to win a dance contest',
  'Most likely to fall asleep on the sofa',
  'Most likely to make everyone laugh',
];
