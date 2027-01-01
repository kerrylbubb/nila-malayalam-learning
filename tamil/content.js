const tamilVowels = [
  { letter: "அ", roman: "a" },
  { letter: "ஆ", roman: "aa" },
  { letter: "இ", roman: "i" },
  { letter: "ஈ", roman: "ii" },
  { letter: "உ", roman: "u" },
  { letter: "ஊ", roman: "uu" },
  { letter: "எ", roman: "e" },
  { letter: "ஏ", roman: "ee" },
  { letter: "ஐ", roman: "ai" },
  { letter: "ஒ", roman: "o" },
  { letter: "ஓ", roman: "oo" },
  { letter: "ஔ", roman: "au" },
];

const tamilConsonants = [
  { letter: "க", roman: "ka" },
  { letter: "ங", roman: "nga" },
  { letter: "ச", roman: "cha" },
  { letter: "ஞ", roman: "nya" },
  { letter: "ட", roman: "ṭa" },
  { letter: "ண", roman: "ṇa" },
  { letter: "த", roman: "tha" },
  { letter: "ந", roman: "na" },
  { letter: "ப", roman: "pa" },
  { letter: "ம", roman: "ma" },
  { letter: "ய", roman: "ya" },
  { letter: "ர", roman: "ra" },
  { letter: "ல", roman: "la" },
  { letter: "வ", roman: "va" },
  { letter: "ழ", roman: "ḻa" },
  { letter: "ள", roman: "ḷa" },
  { letter: "ற", roman: "ṟa" },
  { letter: "ன", roman: "ṉa" },
  { letter: "ஜ", roman: "ja" },
  { letter: "ஷ", roman: "sha" },
  { letter: "ஸ", roman: "sa" },
  { letter: "ஹ", roman: "ha" },
];

const tamilConsonantRows = [
  { name: "Velars", place: "Back of the tongue", letters: ["க", "ங"] },
  { name: "Palatals", place: "Palate", letters: ["ச", "ஞ"] },
  { name: "Retroflex", place: "Tongue curled back", letters: ["ட", "ண"] },
  { name: "Dentals", place: "Teeth", letters: ["த", "ந"] },
  { name: "Labials", place: "Lips", letters: ["ப", "ம"] },
  { name: "Other core consonants", place: "Glides, liquids, and related sounds", letters: ["ய", "ர", "ல", "வ", "ழ", "ள", "ற", "ன"] },
  { name: "Grantha letters", place: "Used mainly in loanwords", letters: ["ஜ", "ஷ", "ஸ", "ஹ"] },
];

const tamilFirstConsonants = ["க", "ங", "ச", "ஞ", "ட"];
const tamilFirstVowels = tamilVowels.slice(0, 5).map((vowel) => vowel.letter);
const tamilModifierPracticeForms = ["கா", "கி", "கீ", "கு", "கூ"];
const tamilDoubleConsonantExamples = [
  { word: "அம்மா", doubled: "ம்ம", roman: "amma", meaning: "mother" },
  { word: "அப்பா", doubled: "ப்ப", roman: "appa", meaning: "father" },
  { word: "கப்பல்", doubled: "ப்ப", roman: "kappal", meaning: "ship" },
];

const tamilLessons = [
  {
    id: "first-words",
    level: 1,
    title: "Your first Tamil words",
    description: "Start a conversation with a few friendly essentials.",
    icon: "🌱",
    cards: [
      { word: "வணக்கம்", roman: "vanakkam", meaning: "Hello" },
      { word: "நன்றி", roman: "nandri", meaning: "Thank you" },
      { word: "ஆம்", roman: "aam", meaning: "Yes" },
      { word: "இல்லை", roman: "illai", meaning: "No" },
    ],
    questions: [
      { prompt: "What does “வணக்கம்” mean?", choices: ["Hello", "Thank you", "No"], answer: "Hello" },
      { prompt: "Which Tamil word means “thank you”?", choices: ["ஆம்", "நன்றி", "இல்லை"], answer: "நன்றி", script: true },
      { prompt: "What does “இல்லை” mean?", choices: ["Yes", "No", "Hello"], answer: "No" },
      { prompt: "Choose the pair meaning “Yes, no” in that order.", choices: ["ஆம், இல்லை", "இல்லை, ஆம்", "நன்றி, வணக்கம்"], answer: "ஆம், இல்லை", script: true },
    ],
  },
  {
    id: "how-are-you",
    level: 2,
    title: "How are you?",
    description: "Ask how someone is and share how you are doing.",
    icon: "💬",
    cards: [
      { word: "எப்படி இருக்கிறீர்கள்?", roman: "eppadi irukkireergal?", meaning: "How are you?" },
      { word: "நான் நன்றாக இருக்கிறேன்", roman: "naan nandraaga irukkiren", meaning: "I'm well" },
      { word: "நல்லது", roman: "nalladhu", meaning: "Good" },
      { word: "மிகவும்", roman: "migavum", meaning: "Very" },
    ],
    questions: [
      { prompt: "What does “எப்படி இருக்கிறீர்கள்?” mean?", choices: ["How are you?", "Good", "Very"], answer: "How are you?" },
      { prompt: "Which Tamil phrase means “I'm well”?", choices: ["மிகவும்", "நான் நன்றாக இருக்கிறேன்", "நல்லது"], answer: "நான் நன்றாக இருக்கிறேன்", script: true },
      { prompt: "What does “மிகவும் நல்லது” mean?", choices: ["Very good", "How are you?", "I'm well"], answer: "Very good" },
      { prompt: "Someone asks “எப்படி இருக்கிறீர்கள்?” Which reply means “I'm well”?", choices: ["நான் நன்றாக இருக்கிறேன்", "மிகவும்", "நல்லது"], answer: "நான் நன்றாக இருக்கிறேன்", script: true },
    ],
  },
  {
    id: "at-the-cafe",
    level: 3,
    title: "At the cafe",
    description: "Order a drink using a few useful words.",
    icon: "☕",
    cards: [
      { word: "தேநீர்", roman: "theneer", meaning: "Tea" },
      { word: "தண்ணீர்", roman: "thanneer", meaning: "Water" },
      { word: "ஒரு", roman: "oru", meaning: "One / a" },
      { word: "வேண்டும்", roman: "vendum", meaning: "Want / need" },
    ],
    questions: [
      { prompt: "What does “தேநீர்” mean?", choices: ["Water", "Tea", "One"], answer: "Tea" },
      { prompt: "Which Tamil word means “water”?", choices: ["தண்ணீர்", "தேநீர்", "ஒரு"], answer: "தண்ணீர்", script: true },
      { prompt: "What does “ஒரு தேநீர்” mean?", choices: ["One tea", "Tea and water", "Want water"], answer: "One tea" },
      { prompt: "How do you say “I want water”?", choices: ["ஒரு தேநீர் வேண்டும்", "தண்ணீர் வேண்டும்", "நன்றி"], answer: "தண்ணீர் வேண்டும்", script: true },
      { prompt: "What does “எனக்கு ஒரு தேநீர் வேண்டும்” communicate?", choices: ["I want one tea", "I want water", "How are you?"], answer: "I want one tea" },
    ],
  },
  {
    id: "greetings-review",
    level: 4,
    title: "Remember the basics",
    description: "Bring your first Tamil words together from memory.",
    icon: "🧠",
    cards: [
      { word: "வணக்கம்", roman: "vanakkam", meaning: "Hello" },
      { word: "நன்றி", roman: "nandri", meaning: "Thank you" },
      { word: "ஆம்", roman: "aam", meaning: "Yes" },
      { word: "இல்லை", roman: "illai", meaning: "No" },
    ],
    questions: [
      { prompt: "Someone says “நன்றி”. What did they say?", choices: ["Hello", "Thank you", "No"], answer: "Thank you" },
      { prompt: "Which Tamil word is a greeting?", choices: ["வணக்கம்", "இல்லை", "ஆம்"], answer: "வணக்கம்", script: true },
      { prompt: "Translate “ஆம், நன்றி”.", choices: ["Yes, thank you", "No, thank you", "Thank you, yes"], answer: "Yes, thank you" },
      { prompt: "Which phrase means “No, thank you”?", choices: ["இல்லை, நன்றி", "ஆம், நன்றி", "வணக்கம்"], answer: "இல்லை, நன்றி", script: true },
    ],
  },
  {
    id: "conversation-review",
    level: 5,
    title: "Keep the conversation going",
    description: "Read a short exchange and choose a fitting reply.",
    icon: "💭",
    cards: [
      { word: "எப்படி இருக்கிறீர்கள்?", roman: "eppadi irukkireergal?", meaning: "How are you?" },
      { word: "நான் நன்றாக இருக்கிறேன்", roman: "naan nandraaga irukkiren", meaning: "I'm well" },
      { word: "நல்லது", roman: "nalladhu", meaning: "Good" },
      { word: "மிகவும்", roman: "migavum", meaning: "Very" },
    ],
    questions: [
      { prompt: "You hear “எப்படி இருக்கிறீர்கள்?” What are they asking?", choices: ["How are you?", "Where are you?", "Would you like tea?"], answer: "How are you?" },
      { prompt: "Say “I'm well” aloud in Tamil.", answer: "நான் நன்றாக இருக்கிறேன்", roman: "naan nandraaga irukkiren", spoken: true },
      { prompt: "What does “மிகவும் நல்லது” mean?", choices: ["Very good", "I'm well", "How are you?"], answer: "Very good" },
      { prompt: "Choose the best exchange.", choices: ["எப்படி இருக்கிறீர்கள்? — நான் நன்றாக இருக்கிறேன்.", "நன்றி — இல்லை.", "தேநீர் — மிகவும்."], answer: "எப்படி இருக்கிறீர்கள்? — நான் நன்றாக இருக்கிறேன்.", script: true },
    ],
  },
  {
    id: "cafe-challenge",
    level: 6,
    title: "Order at the cafe",
    description: "Understand and build a simple cafe order.",
    icon: "🥤",
    cards: [
      { word: "தேநீர்", roman: "theneer", meaning: "Tea" },
      { word: "தண்ணீர்", roman: "thanneer", meaning: "Water" },
      { word: "ஒரு", roman: "oru", meaning: "One / a" },
      { word: "வேண்டும்", roman: "vendum", meaning: "Want / need" },
    ],
    questions: [
      { prompt: "Which Tamil phrase means “I want tea”?", choices: ["தேநீர் வேண்டும்", "தண்ணீர் வேண்டும்", "வணக்கம்"], answer: "தேநீர் வேண்டும்", script: true },
      { prompt: "What does “ஒரு தண்ணீர் வேண்டும்” mean?", choices: ["I want one water", "I want tea", "Thank you"], answer: "I want one water" },
      { prompt: "Say “I want one tea” aloud in Tamil.", answer: "எனக்கு ஒரு தேநீர் வேண்டும்", roman: "enakku oru theneer vendum", spoken: true },
      { prompt: "What does the speaker want?", audioText: "எனக்கு ஒரு தேநீர் வேண்டும்.", listening: true, choices: ["One tea", "Some water", "A greeting"], answer: "One tea" },
    ],
  },
  {
    id: "time-for-plans",
    level: 7,
    title: "Time for plans",
    description: "Talk about today, tomorrow, and the weekend.",
    icon: "🗓️",
    cards: [
      { word: "இன்று", roman: "indru", meaning: "Today" },
      { word: "நாளை", roman: "naalai", meaning: "Tomorrow" },
      { word: "இந்த வார இறுதியில்", roman: "indha vaar irudiyil", meaning: "This weekend" },
    ],
    questions: [
      { prompt: "Which Tamil word means “tomorrow”?", choices: ["இன்று", "நாளை", "வீட்டில்"], answer: "நாளை", script: true },
      { prompt: "What does “இந்த வார இறுதியில்” mean?", choices: ["Today", "Tomorrow", "This weekend"], answer: "This weekend" },
      { prompt: "Say “tomorrow” aloud in Tamil.", answer: "நாளை", roman: "naalai", spoken: true },
    ],
  },
  {
    id: "weekend-activities",
    level: 8,
    title: "Weekend activities",
    description: "Say where you might spend a quiet day.",
    icon: "🏡",
    cards: [
      { word: "வீட்டில்", roman: "veettil", meaning: "At home" },
      { word: "ஓய்வெடுக்க", roman: "oyvedukka", meaning: "To rest / relax" },
      { word: "நடக்க", roman: "nadakka", meaning: "To walk" },
    ],
    questions: [
      { prompt: "What does “வீட்டில்” mean?", choices: ["At home", "At a cafe", "Tomorrow"], answer: "At home" },
      { prompt: "Which Tamil word means “to walk”?", choices: ["நடக்க", "ஓய்வெடுக்க", "வீட்டில்"], answer: "நடக்க", script: true },
      { prompt: "Say “at home” aloud in Tamil.", answer: "வீட்டில்", roman: "veettil", spoken: true },
    ],
  },
  {
    id: "movie-plans",
    level: 9,
    title: "Make a movie plan",
    description: "Build a simple sentence about watching a movie.",
    icon: "🎬",
    cards: [
      { word: "திரைப்படம்", roman: "thiraippadam", meaning: "Movie / film" },
      { word: "பார்க்க", roman: "paarkka", meaning: "To see / watch" },
      { word: "போகிறேன்", roman: "pogiren", meaning: "I am going" },
      { word: "நான்", roman: "naan", meaning: "I" },
    ],
    questions: [
      { prompt: "What does “திரைப்படம்” mean?", choices: ["Dinner", "Movie", "Weekend"], answer: "Movie" },
      { prompt: "Which Tamil phrase means “I'm going to watch a movie”?", choices: ["நான் திரைப்படம் பார்க்கப் போகிறேன்.", "நான் தேநீர் வேண்டும்.", "நான் வீட்டில்."], answer: "நான் திரைப்படம் பார்க்கப் போகிறேன்.", script: true },
      { prompt: "Say “movie” aloud in Tamil.", answer: "திரைப்படம்", roman: "thiraippadam", spoken: true },
    ],
  },
  {
    id: "talk-about-likes",
    level: 10,
    title: "Talk about what you like",
    description: "Share the activities and movies you enjoy.",
    icon: "⭐",
    cards: [
      { word: "எனக்கு", roman: "enakku", meaning: "To me / I (in “I like…”) " },
      { word: "பிடிக்கும்", roman: "pidikkum", meaning: "Like" },
      { word: "திரைப்படங்கள்", roman: "thiraippadangal", meaning: "Movies" },
    ],
    questions: [
      { prompt: "Which Tamil sentence means “I like movies”?", choices: ["எனக்கு திரைப்படங்கள் பிடிக்கும்.", "நான் திரைப்படம் பார்க்கிறேன்.", "நன்றி."], answer: "எனக்கு திரைப்படங்கள் பிடிக்கும்.", script: true },
      { prompt: "What does “பிடிக்கும்” express?", choices: ["I am going", "Like", "Tomorrow"], answer: "Like" },
      { prompt: "Say “I like movies” aloud in Tamil.", answer: "எனக்கு திரைப்படங்கள் பிடிக்கும்", roman: "enakku thiraippadangal pidikkum", spoken: true },
    ],
  },
  {
    id: "dinner-time",
    level: 11,
    title: "Talk about dinner",
    description: "Ask what to make for dinner tonight.",
    icon: "🍽️",
    cards: [
      { word: "இன்று இரவு", roman: "indru iravu", meaning: "Tonight" },
      { word: "இரவு உணவு", roman: "iravu unavu", meaning: "Dinner" },
      { word: "சமைக்க", roman: "samaikka", meaning: "To cook" },
    ],
    questions: [
      { prompt: "What does “இன்று இரவு” mean?", choices: ["This weekend", "Tonight", "Tomorrow morning"], answer: "Tonight" },
      { prompt: "Choose the Tamil word for “dinner”.", choices: ["இரவு உணவு", "திரைப்படம்", "தேநீர்"], answer: "இரவு உணவு", script: true },
      { prompt: "What does “இன்று இரவு என்ன சமைப்போம்?” ask?", choices: ["What shall we cook tonight?", "Do you like movies?", "Are you going home tomorrow?"], answer: "What shall we cook tonight?" },
    ],
  },
  {
    id: "dinner-foods",
    level: 12,
    title: "Choose something to eat",
    description: "Recognize a few familiar dinner foods.",
    icon: "🥘",
    cards: [
      { word: "தோசை", roman: "dosai", meaning: "Dosa" },
      { word: "அரிசி", roman: "arisi", meaning: "Rice" },
      { word: "கறி", roman: "kari", meaning: "Curry" },
    ],
    questions: [
      { prompt: "Which Tamil word means “dosa”?", choices: ["கறி", "தோசை", "அரிசி"], answer: "தோசை", script: true },
      { prompt: "What does “அரிசி” mean?", choices: ["Rice", "Curry", "Tea"], answer: "Rice" },
      { prompt: "Choose “curry” in Tamil.", choices: ["தோசை", "அரிசி", "கறி"], answer: "கறி", script: true },
    ],
  },
  {
    id: "cook-together",
    level: 13,
    title: "Cook something together",
    description: "Invite someone to make and eat dinner with you.",
    icon: "👩‍🍳",
    cards: [
      { word: "நாம்", roman: "naam", meaning: "We / let's" },
      { word: "சமைப்போம்", roman: "samaippom", meaning: "Let's cook" },
      { word: "சாப்பிடுவோம்", roman: "saappiduvom", meaning: "Let's eat" },
    ],
    questions: [
      { prompt: "Which Tamil word means “let's cook”?", choices: ["நாம்", "சாப்பிடுவோம்", "சமைப்போம்"], answer: "சமைப்போம்", script: true },
      { prompt: "Say “Let's cook dosa” aloud in Tamil.", answer: "நாம் தோசை சமைப்போம்", roman: "naam dosai samaippom", spoken: true },
      { prompt: "What does the speaker suggest?", audioText: "நாம் தோசை சமைப்போம்.", listening: true, choices: ["Cook dosa together", "Watch a movie", "Drink tea"], answer: "Cook dosa together" },
    ],
  },
  {
    id: "offer-a-drink",
    level: 14,
    title: "Offer someone a drink",
    description: "Ask a friend if they would like tea or water.",
    icon: "🫖",
    cards: [
      { word: "உனக்கு", roman: "unakku", meaning: "To you (informal)" },
      { word: "வேண்டுமா", roman: "vendumaa", meaning: "Would you like? / Do you want?" },
      { word: "தேநீர்", roman: "theneer", meaning: "Tea" },
    ],
    questions: [
      { prompt: "What does “வேண்டுமா?” turn a request into?", choices: ["A question like “Would you like…?”", "A greeting", "A past-tense statement"], answer: "A question like “Would you like…?”" },
      { prompt: "Choose the Tamil question “Would you like tea?”", choices: ["உனக்கு தேநீர் வேண்டுமா?", "எனக்கு தேநீர் வேண்டும்.", "வணக்கம்."], answer: "உனக்கு தேநீர் வேண்டுமா?", script: true },
      { prompt: "Say “Would you like tea?” aloud in Tamil.", answer: "உனக்கு தேநீர் வேண்டுமா", roman: "unakku theneer vendumaa", spoken: true },
    ],
  },
  {
    id: "invite-to-a-movie",
    level: 15,
    title: "Invite a friend out",
    description: "Turn a movie plan into a friendly invitation.",
    icon: "🍿",
    cards: [
      { word: "சேர்ந்து", roman: "serndhu", meaning: "Together" },
      { word: "போகலாமா?", roman: "pogalama?", meaning: "Shall we go?" },
      { word: "நாளை", roman: "naalai", meaning: "Tomorrow" },
    ],
    questions: [
      { prompt: "What does “சேர்ந்து” add to an invitation?", choices: ["Together", "Tomorrow", "Dinner"], answer: "Together" },
      { prompt: "Choose the Tamil question meaning “Shall we go tomorrow?”", choices: ["நாளை போகிறேன்.", "நாளை போகலாமா?", "நாளை தேநீர்."], answer: "நாளை போகலாமா?", script: true },
      { prompt: "What does “நாளை திரைப்படம் பார்க்கப் போகலாமா?” mean?", choices: ["Shall we go watch a movie tomorrow?", "I watched a movie yesterday.", "What shall we cook tonight?"], answer: "Shall we go watch a movie tomorrow?" },
    ],
  },
  {
    id: "plan-dinner",
    level: 16,
    title: "Plan dinner together",
    description: "Combine questions, food, and invitations into a short exchange.",
    icon: "🍲",
    cards: [
      { word: "என்ன", roman: "enna", meaning: "What" },
      { word: "இன்று இரவு", roman: "indru iravu", meaning: "Tonight" },
      { word: "சமைப்போம்", roman: "samaippom", meaning: "Let's cook" },
    ],
    questions: [
      { prompt: "What does “என்ன” mean?", choices: ["When", "What", "Where"], answer: "What" },
      { prompt: "Choose the Tamil question “What shall we cook tonight?”", choices: ["இன்று இரவு என்ன சமைப்போம்?", "நாளை திரைப்படம் பார்க்கலாமா?", "உனக்கு தேநீர் வேண்டுமா?"], answer: "இன்று இரவு என்ன சமைப்போம்?", script: true },
      { prompt: "Your friend asks what to cook. Which answer suggests dosa?", choices: ["நாம் தோசை சமைப்போம்.", "திரைப்படம் பார்க்கப் போகிறேன்.", "வணக்கம்."], answer: "நாம் தோசை சமைப்போம்.", script: true },
    ],
  },
  {
    id: "small-talk-call",
    level: 17,
    title: "Talk with Nila",
    description: "Have a flexible voice chat about everyday topics.",
    icon: "📹",
    callSimulation: true,
    freeConversation: true,
    cards: [],
    questions: [],
  },
];

const tamilMatchingChallenges = [
  {
    id: "word-match-1",
    type: "matching",
    afterLessonLevel: 5,
    title: "Word match: conversation basics",
    description: "Match six familiar Tamil words with their meanings.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "நன்றி", meaning: "Thank you" },
      { malayalam: "எப்படி இருக்கிறீர்கள்?", meaning: "How are you?" },
      { malayalam: "நல்லது", meaning: "Good" },
      { malayalam: "தேநீர்", meaning: "Tea" },
      { malayalam: "தண்ணீர்", meaning: "Water" },
      { malayalam: "வேண்டும்", meaning: "Want / need" },
    ],
  },
  {
    id: "word-match-2",
    type: "matching",
    afterLessonLevel: 10,
    title: "Word match: days and plans",
    description: "Recall words for time, activities, and things you enjoy.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "இன்று", meaning: "Today" },
      { malayalam: "நாளை", meaning: "Tomorrow" },
      { malayalam: "வீட்டில்", meaning: "At home" },
      { malayalam: "நடக்க", meaning: "To walk" },
      { malayalam: "திரைப்படம்", meaning: "Movie" },
      { malayalam: "பிடிக்கும்", meaning: "Like" },
    ],
  },
  {
    id: "word-match-3",
    type: "matching",
    afterLessonLevel: 15,
    title: "Word match: dinner and invitations",
    description: "Match food, cooking, and invitation words.",
    icon: "🔗",
    matchingPairs: [
      { malayalam: "இரவு உணவு", meaning: "Dinner" },
      { malayalam: "அரிசி", meaning: "Rice" },
      { malayalam: "கறி", meaning: "Curry" },
      { malayalam: "தோசை", meaning: "Dosa" },
      { malayalam: "உனக்கு", meaning: "To you" },
      { malayalam: "போகலாமா?", meaning: "Shall we go?" },
    ],
  },
];

const tamilModifiers = [
  { sign: "", label: "a · inherent", roman: "a" },
  { sign: "ா", label: "aa", roman: "aa" },
  { sign: "ி", label: "i", roman: "i" },
  { sign: "ீ", label: "ii", roman: "ii" },
  { sign: "ு", label: "u", roman: "u" },
  { sign: "ூ", label: "uu", roman: "uu" },
  { sign: "ெ", label: "e", roman: "e" },
  { sign: "ே", label: "ee", roman: "ee" },
  { sign: "ை", label: "ai", roman: "ai" },
  { sign: "ொ", label: "o", roman: "o" },
  { sign: "ோ", label: "oo", roman: "oo" },
  { sign: "ௌ", label: "au", roman: "au" },
  { sign: "்", label: "no vowel", roman: " (no vowel)" },
];

const tamilScriptPracticeLessons = [
  {
    id: "consonant-grid-intro",
    type: "consonant-grid-practice",
    title: "Tamil consonant groups",
    description: "Explore the 18 core Tamil consonants.",
    icon: "🔠",
    practiceUnit: "letter",
    writeTargets: tamilFirstConsonants,
    activityCount: tamilFirstConsonants.length,
    activityLabel: "letters typed correctly",
    meta: "Alphabet concept · 5 letters · about 3 min",
    supportsStrokeGuides: false,
  },
  {
    id: "independent-vowels",
    type: "independent-vowel-practice",
    title: "Stand-alone vowels",
    description: "Learn vowels that can be written on their own.",
    icon: "🔤",
    practiceUnit: "vowel",
    writeTargets: tamilFirstVowels,
    activityCount: tamilFirstVowels.length,
    activityLabel: "vowels typed correctly",
    meta: "Alphabet concept · 5 vowels · about 3 min",
    supportsStrokeGuides: false,
  },
  {
    id: "vowel-modifiers",
    type: "vowel-modifier-practice",
    title: "Vowel signs on consonants",
    description: "See how a vowel sign changes a Tamil consonant.",
    icon: "🔡",
    practiceUnit: "consonant form",
    writeTargets: tamilModifierPracticeForms,
    activityCount: tamilModifierPracticeForms.length,
    activityLabel: "consonant forms typed correctly",
    meta: "Alphabet concept · 5 forms · about 3 min",
    supportsStrokeGuides: false,
  },
  {
    id: "double-consonants",
    type: "double-consonant-practice",
    title: "Double consonants",
    description: "Recognize and type common doubled consonants.",
    icon: "✍️",
    practiceUnit: "word",
    writeTargets: tamilDoubleConsonantExamples.map((example) => example.word),
    audioWords: tamilDoubleConsonantExamples.map((example) => example.word),
    activityCount: tamilDoubleConsonantExamples.length,
    activityLabel: "words typed correctly",
    meta: "Alphabet concept · 3 examples · about 2 min",
    supportsStrokeGuides: false,
  },
];

const tamilMayaConversationContent = {
  opening: {
    line: "வணக்கம்! நலமாக இருக்கிறீர்களா?",
    roman: "vanakkam! nalamaaga irukkireergalaa?",
    meaning: "Hello! How are you?",
  },
  intents: [
    {
      keywords: ["பிறகு பார்க்கலாம்", "விடைபெறுகிறேன்", "goodbye", "bye"],
      replies: [
        { line: "சரி, பிறகு பார்க்கலாம்!", roman: "sari, piraku paarkkalaam!", meaning: "Okay, see you later!" },
        { line: "உங்களுடன் பேசியது மகிழ்ச்சி. பிறகு சந்திப்போம்!", roman: "ungaludan pesiyathu magizhchi. piraku santhippom!", meaning: "It was nice talking. See you later!" },
      ],
    },
    {
      keywords: ["நன்றி", "thanks", "thank you"],
      replies: [
        { line: "மகிழ்ச்சி! இன்னும் பேசலாம்.", roman: "magizhchi! innum pesalaam.", meaning: "My pleasure! Let's keep talking." },
        { line: "பரவாயில்லை! இன்று பேசுவது நன்றாக இருக்கிறது.", roman: "paravaayillai! indru pesuvathu nandraga irukkirathu.", meaning: "You're welcome! It's nice talking today." },
      ],
    },
    {
      keywords: ["என் பெயர்", "என்னுடைய பெயர்", "my name is", "i am called"],
      replies: [
        { line: "உங்களைச் சந்தித்ததில் மகிழ்ச்சி! உங்கள் நாள் எப்படி இருக்கிறது?", roman: "ungalai santhithathil magizhchi! ungal naal eppadi irukkirathu?", meaning: "Nice to meet you! How is your day?" },
        { line: "அழகான பெயர்! இன்று என்ன செய்கிறீர்கள்?", roman: "azhagaana peyar! indru enna seykireergal?", meaning: "That's a nice name! What are you doing today?" },
      ],
    },
    {
      keywords: ["உங்கள் பெயர்", "உன் பெயர்", "பெயர் என்ன", "what is your name", "what's your name"],
      replies: [
        { line: "என் பெயர் நீலா. உங்கள் பெயர் என்ன?", roman: "en peyar neelaa. ungal peyar enna?", meaning: "My name is Nila. What's yours?" },
      ],
    },
    {
      keywords: ["நலமாக", "நலமா", "எப்படி இருக்கிறீர்கள்", "how are you", "i am fine", "i'm fine"],
      replies: [
        { line: "நான் நலமாக இருக்கிறேன், நன்றி! இன்று என்ன செய்கிறீர்கள்?", roman: "naan nalamaaga irukkiren, nandri! indru enna seykireergal?", meaning: "I'm well, thank you! What are you doing today?" },
        { line: "நன்றாக இருக்கிறேன்! உங்கள் நாள் எப்படி இருக்கிறது?", roman: "nandraaga irukkiren! ungal naal eppadi irukkirathu?", meaning: "I'm doing well! How is your day?" },
      ],
    },
    {
      keywords: ["வார இறுதி", "விடுமுறை", "weekend"],
      replies: [
        { line: "இந்த வார இறுதியில் ஓய்வெடுக்கப் போகிறேன். நீங்கள் என்ன செய்யப் போகிறீர்கள்?", roman: "intha vaara iruthiyil oivu edukkap pogiren. neengal enna seyyap pogireergal?", meaning: "I'm planning to relax this weekend. What are you going to do?" },
        { line: "ஒரு திரைப்படம் பார்க்கலாம் என்று நினைக்கிறேன். உங்களுக்கு திரைப்படங்கள் பிடிக்குமா?", roman: "oru thiraippadam paarkkalaam endru ninaikkiren. ungalukku thiraippadangal pidikkumaa?", meaning: "I might watch a movie. Do you like movies?" },
      ],
    },
    {
      keywords: ["திரைப்படம்", "சினிமா", "movie", "film"],
      negativeKeywords: ["பிடிக்காது", "பிடிக்கவில்லை", "வேண்டாம்", "not", "don't", "do not"],
      replies: [
        { line: "எனக்கும் திரைப்படங்கள் பிடிக்கும். உங்களுக்கு எந்த வகை பிடிக்கும்?", roman: "enakkum thiraippadangal pidikkum. ungalukku entha vagai pidikkum?", meaning: "I like movies too. What kind do you like?" },
        { line: "சமீபத்தில் ஒரு நல்ல திரைப்படம் பார்த்தேன். நீங்கள் என்ன பார்த்தீர்கள்?", roman: "sameebathil oru nalla thiraippadam paarthen. neengal enna paarththeergal?", meaning: "I saw a good movie recently. What have you seen?" },
      ],
      negativeReplies: [
        { line: "சரி! உங்களுக்கு வேறு என்ன பிடிக்கும்?", roman: "sari! ungalukku veru enna pidikkum?", meaning: "Okay! What else do you like?" },
      ],
    },
    {
      keywords: ["தேநீர்", "காபி", "தண்ணீர்", "tea", "coffee", "water"],
      replies: [
        { line: "ஒரு தேநீர் நன்றாக இருக்கும். உங்களுக்கு தேநீரா, காபியா பிடிக்கும்?", roman: "oru theneer nandraga irukkum. ungalukku theneeraa, kaapiyaa pidikkum?", meaning: "Tea sounds nice. Do you prefer tea or coffee?" },
        { line: "எனக்கு தேநீர் பிடிக்கும். உங்களுக்கு சூடான தேநீர் வேண்டுமா?", roman: "enakku theneer pidikkum. ungalukku soodaana theneer vendumaa?", meaning: "I like tea. Would you like some hot tea?" },
      ],
    },
    {
      keywords: ["உணவு", "சாப்பிட", "தோசை", "பசி", "food", "eat", "dosa", "dinner", "lunch"],
      negativeKeywords: ["பசிக்கவில்லை", "வேண்டாம்", "not", "don't", "do not"],
      replies: [
        { line: "எனக்கு தோசை பிடிக்கும். உங்களுக்கு என்ன சாப்பிடப் பிடிக்கும்?", roman: "enakku dosai pidikkum. ungalukku enna saappida pidikkum?", meaning: "I like dosa. What do you like to eat?" },
        { line: "சுவையான ஏதாவது சாப்பிடலாம். உங்களுக்கு தோசை பிடிக்குமா?", roman: "suva yaana ethaavathu saappidalaam. ungalukku dosai pidikkumaa?", meaning: "Let's have something tasty. Do you like dosa?" },
      ],
      negativeReplies: [
        { line: "சரி, பரவாயில்லை. தேநீர் அல்லது தண்ணீர் வேண்டுமா?", roman: "sari, paravaayillai. theneer allathu thanneer vendumaa?", meaning: "Okay, no problem. Would you like tea or water?" },
      ],
    },
    {
      keywords: ["எங்கே", "எங்கிருந்து", "where"],
      replies: [
        { line: "நான் கேரளாவில் இருக்கிறேன். நீங்கள் எங்கிருந்து வருகிறீர்கள்?", roman: "naan keralavil irukkiren. neengal engirunthu varugireergal?", meaning: "I'm in Kerala. Where are you from?" },
      ],
    },
    {
      keywords: ["ஆம்", "சரி", "yes", "okay", "ok"],
      replies: [
        { line: "நன்றாக இருக்கிறது! உணவு, திரைப்படம், அல்லது பயணம் பற்றிப் பேசலாம்.", roman: "nandraaga irukkirathu! unavu, thiraippadam, allathu payanam patri pesalaam.", meaning: "Great! We can talk about food, movies, or travel." },
      ],
    },
    {
      keywords: ["இல்லை", "வேண்டாம்", "no"],
      replies: [
        { line: "சரி, பரவாயில்லை. வேறு எதைப் பற்றிப் பேசலாம்?", roman: "sari, paravaayillai. veru ethai patri pesalaam?", meaning: "Okay, no problem. What else shall we talk about?" },
      ],
    },
    {
      keywords: ["வணக்கம்", "ஹலோ", "ஹாய்", "hello", "hi"],
      replies: [
        { line: "வணக்கம்! உங்கள் நாள் எப்படி இருக்கிறது?", roman: "vanakkam! ungal naal eppadi irukkirathu?", meaning: "Hello! How is your day?" },
        { line: "ஹாய்! இன்று என்ன செய்கிறீர்கள்?", roman: "haai! indru enna seykireergal?", meaning: "Hi! What are you doing today?" },
      ],
    },
    {
      keywords: ["என்ன", "எப்படி", "யார்", "எப்போது", "what", "how", "who", "when"],
      replies: [
        { line: "நல்ல கேள்வி! இன்னும் எளிமையாகக் கேட்க முடியுமா?", roman: "nalla kelvi! innum elimiyaaga ketka mudiyumaa?", meaning: "Good question! Could you ask that a little more simply?" },
      ],
    },
  ],
  fallback: [
    { line: "அது எனக்குப் புரியவில்லை. உணவு, திரைப்படம், பயணம், அல்லது உங்கள் நாளைப் பற்றிச் சொல்ல முடியுமா?", roman: "athu enakku puriyavillai. unavu, thiraippadam, payanam, allathu ungal naalaip patri solla mudiyumaa?", meaning: "I didn't catch that. Could you tell me about food, movies, travel, or your day?" },
    { line: "மன்னிக்கவும், புரியவில்லை. இன்னொரு முறை சொல்ல முடியுமா?", roman: "mannikkavum, puriyavillai. innoru murai solla mudiyumaa?", meaning: "Sorry, I didn't catch that. Could you say it again?" },
  ],
};

window.NILA_TAMIL_DATA = {
  lessons: tamilLessons,
  matchingChallenges: tamilMatchingChallenges,
  mayaConversationContent: tamilMayaConversationContent,
  malayalamVowels: tamilVowels,
  malayalamConsonants: tamilConsonants,
  consonantRows: tamilConsonantRows,
  firstConsonantRow: tamilFirstConsonants,
  firstIndependentVowels: tamilFirstVowels,
  vowelModifierPracticeForms: tamilModifierPracticeForms,
  doubleConsonantWords: tamilDoubleConsonantExamples.map((example) => example.word),
  doubleConsonantExamples: tamilDoubleConsonantExamples,
  scriptPracticeLessons: tamilScriptPracticeLessons,
  consonantGridColumns: [],
  vowelModifiers: tamilModifiers,
};
