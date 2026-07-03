// ============================================================
// gameData.js — All EcoLogic game content
// Each level now has an allPairs pool + difficulty settings.
// The game randomly picks N pairs per round based on difficulty.
// ============================================================

export const DIFFICULTY = {
  easy:   { label: 'Easy',         emoji: '🌱', pairsCount: 4, color: '#2ea84a' },
  medium: { label: 'Intermediate', emoji: '🌿', pairsCount: 6, color: '#f4a020' },
  hard:   { label: 'Hard',         emoji: '🔥', pairsCount: 8, color: '#e04040' },
};

export const LEVELS = {
  1: {
    id: 1,
    name: 'Animal Feed',
    subtitle: 'Match Animals with Their Food!',
    icon: '🐰',
    color: 'blue',
    type: 'match',
    locked: false,
    allPairs: [
      { id: 1,  left: { emoji: '🐄', label: 'Cow' },       right: { emoji: '🌿', label: 'Grass' } },
      { id: 2,  left: { emoji: '🦁', label: 'Lion' },      right: { emoji: '🥩', label: 'Meat' } },
      { id: 3,  left: { emoji: '🐰', label: 'Rabbit' },    right: { emoji: '🥕', label: 'Carrot' } },
      { id: 4,  left: { emoji: '🐼', label: 'Panda' },     right: { emoji: '🎋', label: 'Bamboo' } },
      { id: 5,  left: { emoji: '🐻', label: 'Bear' },      right: { emoji: '🐟', label: 'Fish' } },
      { id: 6,  left: { emoji: '🦒', label: 'Giraffe' },   right: { emoji: '🍃', label: 'Leaves' } },
      { id: 7,  left: { emoji: '🐘', label: 'Elephant' },  right: { emoji: '🍎', label: 'Fruit' } },
      { id: 8,  left: { emoji: '🦔', label: 'Hedgehog' },  right: { emoji: '🐛', label: 'Insects' } },
      { id: 9,  left: { emoji: '🦜', label: 'Parrot' },    right: { emoji: '🌰', label: 'Nuts' } },
      { id: 10, left: { emoji: '🐊', label: 'Crocodile' }, right: { emoji: '🐸', label: 'Frogs' } },
      { id: 11, left: { emoji: '🦘', label: 'Kangaroo' },  right: { emoji: '🌾', label: 'Grass Seeds' } },
      { id: 12, left: { emoji: '🦦', label: 'Otter' },     right: { emoji: '🦞', label: 'Shellfish' } },
    ],
  },

  2: {
    id: 2,
    name: 'Plant & Place',
    subtitle: 'Match Plants with Their Region!',
    icon: '🌻',
    color: 'green',
    type: 'match',
    locked: false,
    allPairs: [
      { id: 1,  left: { emoji: '🌵', label: 'Cactus' },    right: { emoji: '🏜️', label: 'Desert' } },
      { id: 2,  left: { emoji: '🌻', label: 'Sunflower' }, right: { emoji: '🌾', label: 'Savanna' } },
      { id: 3,  left: { emoji: '🌲', label: 'Pine Tree' }, right: { emoji: '🏔️', label: 'Mountains' } },
      { id: 4,  left: { emoji: '🌴', label: 'Palm Tree' }, right: { emoji: '🏝️', label: 'Tropics' } },
      { id: 5,  left: { emoji: '🪷', label: 'Lotus' },     right: { emoji: '🌊', label: 'Wetlands' } },
      { id: 6,  left: { emoji: '🍄', label: 'Mushroom' },  right: { emoji: '🌲', label: 'Forest' } },
      { id: 7,  left: { emoji: '🎍', label: 'Bamboo' },    right: { emoji: '🌏', label: 'Asia' } },
      { id: 8,  left: { emoji: '🌺', label: 'Hibiscus' },  right: { emoji: '🏖️', label: 'Coastal' } },
      { id: 9,  left: { emoji: '🍀', label: 'Clover' },    right: { emoji: '🌿', label: 'Grasslands' } },
      { id: 10, left: { emoji: '🌿', label: 'Ferns' },     right: { emoji: '🌧️', label: 'Rainforest' } },
      { id: 11, left: { emoji: '🌾', label: 'Wheat' },     right: { emoji: '🌅', label: 'Farmlands' } },
      { id: 12, left: { emoji: '🪨', label: 'Lichen' },    right: { emoji: '🧊', label: 'Arctic' } },
    ],
  },

  3: {
    id: 3,
    name: 'Food Chain',
    subtitle: 'Put Nature in the Right Order!',
    icon: '🦅',
    color: 'purple',
    type: 'chain',
    locked: true,
    chainSets: {
      easy: [
        {
          id: 'e1', name: 'Garden Chain',
          chain: [
            { id: 1, emoji: '🌱', label: 'Plant',       hint: 'Producers — they make food from sunlight' },
            { id: 2, emoji: '🐛', label: 'Caterpillar', hint: 'Primary consumers — they eat plants' },
            { id: 3, emoji: '🐸', label: 'Frog',        hint: 'Secondary consumers — they eat insects' },
            { id: 4, emoji: '🦅', label: 'Eagle',       hint: 'Apex predators — top of the chain' },
          ],
        },
        {
          id: 'e2', name: 'Meadow Chain',
          chain: [
            { id: 1, emoji: '🌾', label: 'Grass',  hint: 'Producers — they capture sunlight' },
            { id: 2, emoji: '🐰', label: 'Rabbit', hint: 'Primary consumers — they eat grass' },
            { id: 3, emoji: '🦊', label: 'Fox',    hint: 'Secondary consumers — they eat rabbits' },
            { id: 4, emoji: '🐺', label: 'Wolf',   hint: 'Apex predators — top of the chain' },
          ],
        },
        {
          id: 'e3', name: 'Pond Chain',
          chain: [
            { id: 1, emoji: '🌿', label: 'Algae',      hint: 'Producers — grow using sunlight' },
            { id: 2, emoji: '🦐', label: 'Water Flea', hint: 'Primary consumers — eat algae' },
            { id: 3, emoji: '🐟', label: 'Small Fish', hint: 'Secondary consumers — eat tiny creatures' },
            { id: 4, emoji: '🦢', label: 'Heron',      hint: 'Apex predators — they hunt fish' },
          ],
        },
      ],
      medium: [
        {
          id: 'm1', name: 'Ocean Chain',
          chain: [
            { id: 1, emoji: '🌿', label: 'Phytoplankton', hint: 'Producers — tiny ocean plants' },
            { id: 2, emoji: '🦐', label: 'Shrimp',        hint: 'Primary consumers — eat plankton' },
            { id: 3, emoji: '🐟', label: 'Small Fish',    hint: 'Secondary consumers — eat shrimp' },
            { id: 4, emoji: '🐬', label: 'Dolphin',       hint: 'Tertiary consumers — eat fish' },
            { id: 5, emoji: '🦈', label: 'Shark',         hint: 'Apex predators — top of ocean chain' },
          ],
        },
        {
          id: 'm2', name: 'Forest Chain',
          chain: [
            { id: 1, emoji: '🌰', label: 'Acorn',    hint: 'Producers — energy-rich seeds' },
            { id: 2, emoji: '🐿️', label: 'Squirrel', hint: 'Primary consumers — collect and eat acorns' },
            { id: 3, emoji: '🐍', label: 'Snake',    hint: 'Secondary consumers — eat small mammals' },
            { id: 4, emoji: '🦅', label: 'Hawk',     hint: 'Tertiary consumers — hunt snakes' },
            { id: 5, emoji: '🦁', label: 'Panther',  hint: 'Apex predators — top forest predator' },
          ],
        },
      ],
      hard: [
        {
          id: 'h1', name: 'Arctic Chain',
          chain: [
            { id: 1, emoji: '🌿', label: 'Ice Algae',    hint: 'Producers — grow under Arctic ice' },
            { id: 2, emoji: '🦀', label: 'Krill',        hint: 'Primary consumers — eat algae in swarms' },
            { id: 3, emoji: '🐟', label: 'Arctic Cod',   hint: 'Secondary consumers — eat krill' },
            { id: 4, emoji: '🦭', label: 'Seal',         hint: 'Tertiary consumers — eat fish' },
            { id: 5, emoji: '🐻', label: 'Polar Bear',   hint: 'Quaternary consumers — hunt seals' },
            { id: 6, emoji: '🐋', label: 'Orca',         hint: 'Apex predators — top of the Arctic chain' },
          ],
        },
        {
          id: 'h2', name: 'Rainforest Chain',
          chain: [
            { id: 1, emoji: '🍃', label: 'Leaf',        hint: 'Producers — capture energy from sunlight' },
            { id: 2, emoji: '🐛', label: 'Caterpillar', hint: 'Primary consumers — eat leaves' },
            { id: 3, emoji: '🦎', label: 'Lizard',      hint: 'Secondary consumers — eat insects' },
            { id: 4, emoji: '🐍', label: 'Snake',       hint: 'Tertiary consumers — eat lizards' },
            { id: 5, emoji: '🦅', label: 'Eagle',       hint: 'Quaternary consumers — hunt snakes' },
            { id: 6, emoji: '🐆', label: 'Jaguar',      hint: 'Apex predators — top rainforest predator' },
          ],
        },
      ],
    },
  },
};

export const POINTS_PER_MATCH = 100;
export const STAR_THRESHOLDS = [0.33, 0.66, 1.0];
export const DAILY_CHALLENGE = { targetScore: 1000, reward: 100 };

// ── Achievement definitions ────────────────────────────
export const ACHIEVEMENTS = [
  {
    id: 'first_match',
    emoji: '🌱',
    name: 'First Steps',
    description: 'Complete your first level',
    check: (s) => s.totalGamesPlayed >= 1,
  },
  {
    id: 'perfect_any',
    emoji: '⭐',
    name: 'Star Performer',
    description: 'Earn 3 stars on any level',
    check: (s) => Object.values(s.levelStars).some(v => v === 3),
  },
  {
    id: 'perfect_l1',
    emoji: '🐾',
    name: 'Animal Expert',
    description: 'Earn 3 stars on Animal Feed',
    check: (s) => s.levelStars[1] === 3,
  },
  {
    id: 'perfect_l2',
    emoji: '🌿',
    name: 'Plant Master',
    description: 'Earn 3 stars on Plant & Place',
    check: (s) => s.levelStars[2] === 3,
  },
  {
    id: 'perfect_l3',
    emoji: '🦅',
    name: 'Chain Commander',
    description: 'Earn 3 stars on Food Chain',
    check: (s) => s.levelStars[3] === 3,
  },
  {
    id: 'all_levels',
    emoji: '🌍',
    name: 'Naturalist',
    description: 'Complete all 3 levels at least once',
    check: (s) => (s.levelsCompleted || []).length >= 3,
  },
  {
    id: 'streak_3',
    emoji: '🔥',
    name: 'On a Roll',
    description: 'Play 3 days in a row',
    check: (s) => s.streakCount >= 3,
  },
  {
    id: 'streak_7',
    emoji: '💎',
    name: 'Dedicated Learner',
    description: 'Play 7 days in a row',
    check: (s) => s.streakCount >= 7,
  },
  {
    id: 'score_500',
    emoji: '🏆',
    name: 'High Scorer',
    description: 'Score 500+ points in a single game',
    check: (s) => s.bestSingleScore >= 500,
  },
  {
    id: 'score_1000',
    emoji: '👑',
    name: 'Eco Champion',
    description: 'Score 1,000+ total points',
    check: (s) => s.totalScore >= 1000,
  },
  {
    id: 'hard_mode',
    emoji: '💪',
    name: 'Hard Core',
    description: 'Complete any level on Hard difficulty',
    check: (s) => s.hardModeCompleted,
  },
  {
    id: 'collector_10',
    emoji: '📖',
    name: 'Explorer',
    description: 'Discover 10 unique species',
    check: (s) => s.collectionSize >= 10,
  },
  {
    id: 'collector_20',
    emoji: '🔬',
    name: 'Biologist',
    description: 'Discover all 24 unique species',
    check: (s) => s.collectionSize >= 24,
  },
  {
    id: 'no_mistakes',
    emoji: '🎯',
    name: 'Sharpshooter',
    description: 'Complete a level with zero wrong answers',
    check: (s) => s.perfectRound,
  },
];
